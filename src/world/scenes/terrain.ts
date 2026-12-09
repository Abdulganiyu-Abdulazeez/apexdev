import * as THREE from 'three';
import { snoise, roundPoint } from '../glsl';
import { BASE, damp, disposeScene, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

/**
 * Home / default world: a field of points that breathes on its own and lifts
 * into a ripple wherever the cursor passes, leaving a fading afterglow.
 */
export function createTerrain(opts: LayerOptions & { intensity: number }): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.set(0, 2.6, 8.5);
  camera.lookAt(0, -0.6, -2);

  const cols = opts.quality === 'high' ? 240 : 130;
  const rows = opts.quality === 'high' ? 150 : 85;
  const W = 30;
  const D = 22;
  const count = cols * rows;
  const positions = new Float32Array(count * 3);
  const rand = new Float32Array(count);
  let i = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      positions[i * 3] = (c / (cols - 1) - 0.5) * W;
      positions[i * 3 + 1] = 0;
      positions[i * 3 + 2] = 4 - (r / (rows - 1)) * D;
      rand[i] = Math.random();
      i++;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector3(0, -1.4, 0) },
    uMouseStrength: { value: 0 },
    uOpacity: { value: 0 },
    uPixelRatio: { value: opts.pixelRatio },
    uSize: { value: 85 },
    uIntensity: { value: opts.intensity },
    uAccent: { value: new THREE.Color(opts.accent) },
    uBase: { value: BASE.clone() },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uMouseStrength;
      uniform float uPixelRatio;
      uniform float uIntensity;
      uniform float uSize;
      uniform vec3 uMouse;
      attribute float aRand;
      varying float vGlow;
      varying float vFade;
      varying float vHeight;
      ${snoise}
      void main() {
        vec3 p = position;
        float t = uTime;
        float e = snoise(vec3(p.x * 0.16, p.z * 0.16 - t * 0.05, t * 0.06)) * 0.9
                + snoise(vec3(p.x * 0.45 + 3.0, p.z * 0.45, t * 0.12)) * 0.22;
        e *= uIntensity;
        float d = distance(p.xz, uMouse.xz);
        float lift = exp(-d * d * 0.28) * 1.2;
        float ring = sin(d * 2.6 - t * 3.2) * exp(-d * 0.45) * 0.22;
        p.y = -1.4 + e + (lift + ring) * uMouseStrength;
        vHeight = e;
        vGlow = clamp(exp(-d * d * 0.18) * uMouseStrength + max(e, 0.0) * 0.35, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vFade = smoothstep(-26.0, -6.0, mv.z) * smoothstep(0.5, 3.0, -mv.z);
        gl_PointSize = uSize * uPixelRatio * (0.6 + aRand * 0.8 + vGlow * 1.4) / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform vec3 uBase;
      uniform float uOpacity;
      uniform float uIntensity;
      varying float vGlow;
      varying float vFade;
      varying float vHeight;
      ${roundPoint}
      void main() {
        float soft = roundPoint();
        vec3 col = mix(uBase, uAccent, clamp(0.25 + vGlow * 1.1 + vHeight * 0.35, 0.0, 1.0));
        float a = soft * vFade * (0.45 + vGlow * 0.55) * uOpacity * (0.45 + 0.55 * uIntensity);
        gl_FragColor = vec4(col, a);
      }
    `,
  });

  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 1.4);
  const hit = new THREE.Vector3();
  const target = new THREE.Vector3(0, -1.4, 0);
  const baseCam = camera.position.clone();

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      uniforms.uTime.value = ctx.time;
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) target.copy(hit);
      uniforms.uMouse.value.lerp(target, damp(8, ctx.dt));
      uniforms.uMouseStrength.value +=
        (ctx.pointer.activity - uniforms.uMouseStrength.value) * damp(3, ctx.dt);
      // A little parallax so the ground feels like a place, not a texture.
      camera.position.x += (baseCam.x + ctx.pointer.ndc.x * 0.6 - camera.position.x) * damp(2, ctx.dt);
      camera.position.y += (baseCam.y + ctx.pointer.ndc.y * 0.3 - camera.position.y) * damp(2, ctx.dt);
      camera.lookAt(0, -0.6, -2);
    },
    setOpacity(o) {
      uniforms.uOpacity.value = o;
    },
    resize(w, h, pr) {
      camera.aspect = w / h;
      camera.fov = camera.aspect < 1 ? 66 : 50;
      camera.updateProjectionMatrix();
      uniforms.uPixelRatio.value = pr;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
