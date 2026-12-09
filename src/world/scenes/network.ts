import * as THREE from 'three';
import { roundPoint } from '../glsl';
import { BASE, damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

/**
 * Plugr: a city of artisans. The cursor is a customer. Moving sends booking
 * requests rippling out through the network, and the nearest artisans light up
 * with live routes back to you. Clicking sends a stronger request.
 */
export function createNetwork(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, -1.5, 13);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  scene.add(group);

  const rng = mulberry32(7);
  const gx = opts.quality === 'high' ? 15 : 11;
  const gy = opts.quality === 'high' ? 10 : 8;
  const nodes: THREE.Vector3[] = [];
  for (let y = 0; y < gy; y++) {
    for (let x = 0; x < gx; x++) {
      if (rng() < 0.12) continue; // empty plots make it read as a city, not a lattice
      nodes.push(
        new THREE.Vector3(
          ((x + 0.5) / gx - 0.5) * 22 + (rng() - 0.5) * 1.1,
          ((y + 0.5) / gy - 0.5) * 12 + (rng() - 0.5) * 0.9,
          (rng() - 0.5) * 2,
        ),
      );
    }
  }

  // Connect each node to its three nearest neighbours.
  const edgeKeys = new Set<string>();
  const edgePositions: number[] = [];
  nodes.forEach((a, i) => {
    const nearest = nodes
      .map((b, j) => ({ j, d: j === i ? Infinity : a.distanceToSquared(b) }))
      .sort((p, q) => p.d - q.d)
      .slice(0, 3);
    for (const { j } of nearest) {
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      if (edgeKeys.has(key)) continue;
      edgeKeys.add(key);
      const b = nodes[j];
      edgePositions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  });

  const pulses = Array.from({ length: 4 }, () => new THREE.Vector4(0, 0, -100, 0));
  const accent = new THREE.Color(opts.accent);
  const shared = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3() },
    uMouseStrength: { value: 0 },
    uPulses: { value: pulses },
    uOpacity: { value: 0 },
    uAccent: { value: accent },
    uBase: { value: BASE.clone() },
    uPixelRatio: { value: opts.pixelRatio },
  };

  const field = /* glsl */ `
    uniform float uTime;
    uniform vec3 uMouse;
    uniform float uMouseStrength;
    uniform vec4 uPulses[4];
    float pulseField(vec2 p) {
      float g = 0.0;
      for (int i = 0; i < 4; i++) {
        vec4 q = uPulses[i];
        float age = uTime - q.z;
        if (age < 0.0 || q.w <= 0.0) continue;
        float r = age * 4.2;
        float d = distance(p, q.xy);
        g += exp(-pow((d - r) * 1.6, 2.0)) * exp(-age * 0.9) * q.w;
      }
      return g;
    }
    float glowAt(vec3 world) {
      float d = distance(world.xy, uMouse.xy);
      return pulseField(world.xy) + exp(-d * d * 0.08) * uMouseStrength * 0.6;
    }
  `;

  const edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePositions, 3));
  const edgeMat = new THREE.ShaderMaterial({
    uniforms: shared,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      ${field}
      varying float vG;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vG = glowAt(w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform vec3 uBase;
      uniform float uOpacity;
      varying float vG;
      void main() {
        float g = clamp(vG, 0.0, 1.0);
        gl_FragColor = vec4(mix(uBase, uAccent, 0.2 + g * 0.8), (0.5 + g * 0.5) * uOpacity);
      }
    `,
  });
  group.add(new THREE.LineSegments(edgeGeo, edgeMat));

  const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes);
  const nodeMat = new THREE.ShaderMaterial({
    uniforms: shared,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      ${field}
      uniform float uPixelRatio;
      varying float vG;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vG = glowAt(w.xyz);
        vec4 mv = viewMatrix * w;
        gl_PointSize = (190.0 + vG * 260.0) * uPixelRatio / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform vec3 uBase;
      uniform float uOpacity;
      varying float vG;
      ${roundPoint}
      void main() {
        float s = roundPoint();
        float g = clamp(vG, 0.0, 1.0);
        gl_FragColor = vec4(mix(uBase, uAccent, 0.35 + g * 0.65), s * (0.7 + g * 0.3) * uOpacity);
      }
    `,
  });
  const nodePoints = new THREE.Points(nodeGeo, nodeMat);
  nodePoints.frustumCulled = false;
  group.add(nodePoints);

  // Live routes from the cursor to the three closest artisans.
  const routePositions = new Float32Array(3 * 2 * 3);
  const routeGeo = new THREE.BufferGeometry();
  routeGeo.setAttribute('position', new THREE.BufferAttribute(routePositions, 3));
  const routeMat = new THREE.LineBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const routes = new THREE.LineSegments(routeGeo, routeMat);
  routes.frustumCulled = false;
  group.add(routes);

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const mouse = shared.uMouse.value;
  let pulseIndex = 0;
  let lastSpawn = -10;
  let opacity = 0;

  const spawn = (time: number, strength: number) => {
    pulses[pulseIndex].set(mouse.x, mouse.y, time, strength);
    pulseIndex = (pulseIndex + 1) % pulses.length;
    lastSpawn = time;
  };

  // Ambient requests so the network is alive before anyone touches it.
  let ambientAt = 1.2;

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      const t = ctx.time;
      shared.uTime.value = t;
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) mouse.lerp(hit, damp(10, ctx.dt));
      shared.uMouseStrength.value += (ctx.pointer.activity - shared.uMouseStrength.value) * damp(3, ctx.dt);

      if (ctx.pointer.activity > 0.35 && t - lastSpawn > 0.85) spawn(t, 1);
      if (ctx.pointer.activity < 0.05 && t > ambientAt) {
        const n = nodes[Math.floor(Math.random() * nodes.length)];
        pulses[pulseIndex].set(n.x, n.y, t, 0.7);
        pulseIndex = (pulseIndex + 1) % pulses.length;
        ambientAt = t + 2.4;
      }

      const nearest = nodes
        .map((n) => ({ n, d: (n.x - mouse.x) ** 2 + (n.y - mouse.y) ** 2 }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      nearest.forEach(({ n }, k) => {
        routePositions.set([mouse.x, mouse.y, 0, n.x, n.y, n.z], k * 6);
      });
      routeGeo.attributes.position.needsUpdate = true;
      routeMat.opacity = 0.65 * opacity * shared.uMouseStrength.value;

      group.rotation.y += (ctx.pointer.ndc.x * 0.08 - group.rotation.y) * damp(2, ctx.dt);
      group.rotation.x += (-ctx.pointer.ndc.y * 0.05 - group.rotation.x) * damp(2, ctx.dt);
    },
    setOpacity(o) {
      opacity = o;
      shared.uOpacity.value = o;
    },
    resize(w, h, pr) {
      camera.aspect = w / h;
      camera.fov = camera.aspect < 1 ? 70 : 45;
      camera.updateProjectionMatrix();
      shared.uPixelRatio.value = pr;
    },
    pointerDown(ctx) {
      spawn(ctx.time, 1.6);
      return false;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
