import * as THREE from 'three';
import { snoise } from '../glsl';
import { damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

/** One blade: a tapered strip, y from 0 (root) to 1 (tip). */
function bladeGeometry() {
  const segments = 4;
  const pos: number[] = [];
  const idx: number[] = [];
  for (let s = 0; s < segments; s++) {
    const y = s / segments;
    const half = 0.5 * (1 - y * 0.85);
    pos.push(-half, y, 0, half, y, 0);
  }
  pos.push(0, 1, 0);
  for (let s = 0; s < segments - 1; s++) {
    const a = s * 2;
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
  }
  const last = (segments - 1) * 2;
  idx.push(last, last + 1, segments * 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

/**
 * PEDA: a crop field. Wind moves through it on its own; the cursor is a second
 * wind that parts the field around it.
 */
export function createField(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
  camera.position.set(0, 0.9, 6);
  camera.lookAt(0, -0.6, -3);

  const count = opts.quality === 'high' ? 9000 : 3500;
  const rng = mulberry32(11);
  const offsets = new Float32Array(count * 3);
  const shape = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    offsets[i * 3] = (rng() - 0.5) * 24;
    offsets[i * 3 + 1] = -1.2;
    offsets[i * 3 + 2] = 3 - rng() * 16;
    shape[i * 3] = 0.05 + rng() * 0.05;
    shape[i * 3 + 1] = 0.5 + rng() * 0.85;
    shape[i * 3 + 2] = rng() * Math.PI;
    rand[i] = rng();
  }

  const base = bladeGeometry();
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = base.index;
  geometry.setAttribute('position', base.getAttribute('position'));
  geometry.setAttribute('aOffset', new THREE.InstancedBufferAttribute(offsets, 3));
  geometry.setAttribute('aShape', new THREE.InstancedBufferAttribute(shape, 3));
  geometry.setAttribute('aRand', new THREE.InstancedBufferAttribute(rand, 1));
  geometry.instanceCount = count;

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(0, -1.2, -1) },
    uMouseStrength: { value: 0 },
    uOpacity: { value: 0 },
    uAccent: { value: new THREE.Color(opts.accent) },
    uBase: { value: new THREE.Color('#16240f') },
    uTip: { value: new THREE.Color('#d9c47c') },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute vec3 aOffset;
      attribute vec3 aShape;
      attribute float aRand;
      uniform float uTime;
      uniform vec3 uMouse;
      uniform float uMouseStrength;
      varying float vH;
      varying float vFade;
      varying float vRand;
      ${snoise}
      void main() {
        vec3 p = position;
        float h = p.y;
        p.x *= aShape.x;
        p.y *= aShape.y;
        float ca = cos(aShape.z);
        float sa = sin(aShape.z);
        p.xz = mat2(ca, -sa, sa, ca) * p.xz;
        vec3 w = aOffset + p;

        float wind = snoise(vec3(aOffset.xz * 0.12 + vec2(-uTime * 0.35, 0.0), uTime * 0.08));
        vec2 bend = vec2(0.55 + wind * 0.9, wind * 0.35) * 0.35;

        vec2 dir = aOffset.xz - uMouse.xz;
        float d = length(dir);
        float push = exp(-d * d * 0.35) * uMouseStrength * 1.3;
        bend += (dir / max(d, 0.001)) * push;

        float k = h * h;
        w.xz += bend * k * aShape.y;
        w.y -= length(bend) * k * aShape.y * 0.35;

        vH = h;
        vRand = aRand;
        vec4 mv = modelViewMatrix * vec4(w, 1.0);
        vFade = smoothstep(-22.0, -5.0, mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform vec3 uBase;
      uniform vec3 uTip;
      uniform float uOpacity;
      varying float vH;
      varying float vFade;
      varying float vRand;
      void main() {
        vec3 col = mix(uBase, uAccent, smoothstep(0.0, 0.9, vH));
        col = mix(col, uTip, smoothstep(0.7, 1.0, vH) * vRand);
        gl_FragColor = vec4(col, uOpacity * vFade * (0.35 + 0.65 * vH));
      }
    `,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);

  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.2);
  const hit = new THREE.Vector3();
  const baseCam = camera.position.clone();

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      uniforms.uTime.value = ctx.time;
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) {
        uniforms.uMouse.value.lerp(hit, damp(9, ctx.dt));
      }
      uniforms.uMouseStrength.value +=
        (ctx.pointer.activity - uniforms.uMouseStrength.value) * damp(2.5, ctx.dt);
      camera.position.x += (baseCam.x + ctx.pointer.ndc.x * 0.4 - camera.position.x) * damp(2, ctx.dt);
      camera.lookAt(0, -0.6, -3);
    },
    setOpacity(o) {
      uniforms.uOpacity.value = o;
    },
    resize(w, h) {
      camera.aspect = w / h;
      camera.fov = camera.aspect < 1 ? 70 : 48;
      camera.updateProjectionMatrix();
    },
    dispose() {
      disposeScene(scene);
      base.dispose();
    },
  };
}
