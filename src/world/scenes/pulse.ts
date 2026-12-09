import * as THREE from 'three';
import { snoise } from '../glsl';
import { BASE, damp, disposeScene, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

const gauss = (x: number, mu: number, s: number) => Math.exp(-((x - mu) ** 2) / (2 * s * s));

/**
 * Recova: a living membrane with a heartbeat and a trace underneath.
 * Fast, restless cursor movement agitates it and raises the rate; staying
 * still lets it settle back to a resting pulse.
 */
export function createPulse(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 8);

  const detail = opts.quality === 'high' ? 28 : 14;
  const geometry = new THREE.IcosahedronGeometry(1.6, detail);
  const accent = new THREE.Color(opts.accent);

  const uniforms = {
    uTime: { value: 0 },
    uBeat: { value: 0 },
    uAgitate: { value: 0 },
    uMouseDir: { value: new THREE.Vector3(0, 0, 1) },
    uOpacity: { value: 0 },
    uAccent: { value: accent },
    uBase: { value: BASE.clone() },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uBeat;
      uniform float uAgitate;
      uniform vec3 uMouseDir;
      varying vec3 vN;
      varying vec3 vView;
      varying float vDisp;
      ${snoise}
      void main() {
        vec3 n = normalize(normal);
        float freq = 1.1 + uAgitate * 1.1;
        float nse = snoise(n * freq + vec3(0.0, uTime * (0.18 + uAgitate * 0.6), 0.0));
        float disp = nse * (0.1 + uAgitate * 0.14)
                   + uBeat * 0.22
                   + max(dot(n, uMouseDir), 0.0) * 0.14 * (0.3 + uAgitate);
        vec3 p = position + n * disp;
        vDisp = disp;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * n);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform vec3 uBase;
      uniform float uBeat;
      uniform float uOpacity;
      varying vec3 vN;
      varying vec3 vView;
      varying float vDisp;
      void main() {
        float fres = pow(1.0 - max(dot(normalize(vN), normalize(vView)), 0.0), 2.2);
        vec3 col = mix(uBase, uAccent, clamp(0.3 + fres * 1.2 + vDisp * 1.5, 0.0, 1.0));
        float a = (0.14 + fres * 1.1 + uBeat * 0.2) * uOpacity;
        gl_FragColor = vec4(col * (1.0 + uBeat * 0.6), a);
      }
    `,
  });
  const membrane = new THREE.Mesh(geometry, material);
  scene.add(membrane);

  // Heart trace: a scrolling history of the beat.
  const samples = 360;
  const tracePositions = new Float32Array(samples * 3);
  for (let i = 0; i < samples; i++) {
    tracePositions[i * 3] = (i / (samples - 1) - 0.5) * 24;
    tracePositions[i * 3 + 1] = 0;
  }
  const traceGeo = new THREE.BufferGeometry();
  traceGeo.setAttribute('position', new THREE.BufferAttribute(tracePositions, 3));
  const traceMat = new THREE.LineBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const trace = new THREE.Line(traceGeo, traceMat);
  trace.frustumCulled = false;
  trace.position.y = -2.55;
  scene.add(trace);

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const dir = new THREE.Vector3();
  let phase = 0;
  let agitate = 0;
  let opacity = 0;
  let sampleClock = 0;

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      uniforms.uTime.value = ctx.time;

      const target = Math.min(1, ctx.pointer.speed / 2500);
      // Agitation rises quickly and calms slowly, like a real pulse.
      agitate += (target - agitate) * damp(target > agitate ? 4 : 0.6, ctx.dt);
      uniforms.uAgitate.value = agitate;

      const bpm = 58 + agitate * 70;
      if (!ctx.reducedMotion) phase = (phase + (ctx.dt * bpm) / 60) % 1;
      const beat = gauss(phase, 0.06, 0.035) + 0.55 * gauss(phase, 0.24, 0.04);
      uniforms.uBeat.value = beat;

      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) {
        dir.copy(hit).sub(membrane.position).normalize();
        uniforms.uMouseDir.value.lerp(dir, damp(6, ctx.dt)).normalize();
      }

      // Shift the trace at a steady 60 samples per second, independent of frame rate.
      sampleClock += ctx.dt;
      while (sampleClock > 1 / 60) {
        sampleClock -= 1 / 60;
        for (let i = 0; i < samples - 1; i++) tracePositions[i * 3 + 1] = tracePositions[(i + 1) * 3 + 1];
        tracePositions[(samples - 1) * 3 + 1] = beat * 1.3 - gauss(phase, 0.15, 0.02) * 0.35;
      }
      traceGeo.attributes.position.needsUpdate = true;
      traceMat.opacity = 0.75 * opacity;
    },
    setOpacity(o) {
      opacity = o;
      uniforms.uOpacity.value = o;
    },
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const narrow = camera.aspect < 1;
      membrane.position.set(narrow ? 0 : 1.2, narrow ? 1.2 : 0.5, 0);
      membrane.scale.setScalar(narrow ? 0.75 : 1);
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
