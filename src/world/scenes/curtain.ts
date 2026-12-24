import * as THREE from 'three';
import { snoise } from '../glsl';
import { damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

/** Colour pairs hosts can choose in Eventic itself (its curated list). */
const PAIRS: Array<[string, string]> = [
  ['#AF390A', '#C8A044'],
  ['#0E6B47', '#C8A044'],
  ['#7D1D3B', '#D4A373'],
  ['#5B236E', '#C9A14A'],
  ['#0F6B72', '#D96B43'],
  ['#1D3557', '#E29578'],
];

const WAVE_SECONDS = 1.7;

/**
 * Eventic: the welcome curtain, woven in the two colours of the event. The
 * cursor parts it and light comes through. A click dresses it in the next pair
 * of colours, spreading from where you clicked, with a handful of confetti.
 */
export function createCurtain(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 10);

  const high = opts.quality === 'high';
  const geometry = new THREE.PlaneGeometry(26, 13, high ? 260 : 130, high ? 60 : 30);
  const uniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uMouse: { value: new THREE.Vector3(2, 0, 0) },
    uPart: { value: 0 },
    uSway: { value: 0 },
    uA0: { value: new THREE.Color(PAIRS[0][0]) },
    uB0: { value: new THREE.Color(PAIRS[0][1]) },
    uA1: { value: new THREE.Color(PAIRS[0][0]) },
    uB1: { value: new THREE.Color(PAIRS[0][1]) },
    uOrigin: { value: new THREE.Vector2() },
    uWave: { value: 40 },
  };

  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      uniform float uTime;
      uniform float uPart;
      uniform float uSway;
      uniform vec3 uMouse;
      varying vec2 vCloth;
      varying vec3 vN;
      varying vec3 vView;
      varying vec2 vWorld;
      varying float vGap;
      ${snoise}

      vec3 hang(vec2 p) {
        // Pinned at the rail, loose at the hem.
        float loose = smoothstep(6.5, -6.5, p.y);
        float drift = snoise(vec3(p.x * 0.16, p.y * 0.08, uTime * 0.09)) * 1.4;
        float fold = sin(p.x * 1.75 + drift + uSway * loose) * (0.34 + 0.2 * loose);
        fold += sin(p.x * 4.3 - drift * 1.7) * 0.1;
        float dx = p.x - uMouse.x;
        float dy = p.y - uMouse.y;
        float near = exp(-dx * dx * 0.3 - dy * dy * 0.035) * uPart;
        return vec3(
          p.x + dx * near * 1.5 + uSway * loose * 0.18,
          p.y,
          fold * (1.0 + near * 0.8) + near * 1.1
        );
      }

      void main() {
        vec2 p = position.xy;
        vec3 a = hang(p);
        vec3 b = hang(p + vec2(0.05, 0.0));
        vec3 c = hang(p + vec2(0.0, 0.05));
        vCloth = p;
        vWorld = a.xy;
        vN = normalize(normalMatrix * cross(b - a, c - a));
        // How far the weave is pulled open here.
        vGap = clamp((length(b - a) / 0.05 - 1.35) * 0.55, 0.0, 1.0) * uPart;
        vec4 mv = modelViewMatrix * vec4(a, 1.0);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uA0; uniform vec3 uB0;
      uniform vec3 uA1; uniform vec3 uB1;
      uniform vec2 uOrigin;
      uniform float uWave;
      uniform float uOpacity;
      uniform vec3 uMouse;
      varying vec2 vCloth;
      varying vec3 vN;
      varying vec3 vView;
      varying vec2 vWorld;
      varying float vGap;

      float band(float x, float lo, float hi) {
        float w = fwidth(x) + 0.004;
        return smoothstep(lo - w, lo + w, x) - smoothstep(hi - w, hi + w, x);
      }

      // Strip-woven cloth: a wide ground, a second-colour strip with diamonds, fine lines beside it.
      vec3 weave(vec3 a, vec3 b) {
        float x = fract(vCloth.x / 2.6);
        float strip = band(x, 0.62, 0.9);
        float lines = band(x, 0.555, 0.57) + band(x, 0.585, 0.6) + band(x, 0.92, 0.935) + band(x, 0.95, 0.965);
        vec2 d = vec2((x - 0.76) / 0.1, abs(fract(vCloth.y * 0.62) - 0.5) * 3.1);
        float r = abs(d.x) + d.y;
        float fw = fwidth(r) + 0.01;
        float diamond = (1.0 - smoothstep(1.0 - fw, 1.0 + fw, r)) - (1.0 - smoothstep(0.55 - fw, 0.55 + fw, r));
        vec3 col = a;
        col = mix(col, b, clamp(strip + lines, 0.0, 1.0));
        col = mix(col, a * 0.8, clamp(diamond * strip, 0.0, 1.0));
        return col;
      }

      void main() {
        float d = distance(vWorld, uOrigin);
        float edge = smoothstep(uWave, uWave - 1.1, d);
        vec3 col = mix(weave(uA0, uB0), weave(uA1, uB1), edge);
        float rim = exp(-pow((d - uWave + 0.5) * 1.5, 2.0));

        vec3 n = normalize(vN);
        if (n.z < 0.0) n = -n;
        vec3 v = normalize(vView);
        vec3 l = normalize(vec3(0.55, 0.5, 0.75));
        float diffuse = max(dot(n, l), 0.0);
        float sheen = pow(max(dot(n, normalize(l + v)), 0.0), 26.0);
        float lamp = exp(-dot(vWorld - uMouse.xy, vWorld - uMouse.xy) * 0.07);

        vec3 lit = col * (0.06 + diffuse * diffuse * 0.68 + lamp * 0.34);
        lit += mix(uB0, uB1, edge) * (sheen * 0.32 + rim * 0.55);
        lit += vec3(1.0, 0.86, 0.62) * vGap * 0.5;
        lit *= smoothstep(7.2, 1.5, abs(vCloth.y)) * 0.75 + 0.25;
        gl_FragColor = vec4(lit, uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const cloth = new THREE.Mesh(geometry, material);
  cloth.frustumCulled = false;
  scene.add(cloth);

  // Confetti, thrown on a click and gone within a few seconds.
  const count = high ? 150 : 70;
  const rng = mulberry32(21);
  const flakeMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, side: THREE.DoubleSide });
  const flakes = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.1, 0.17), flakeMat, count);
  flakes.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  flakes.frustumCulled = false;
  scene.add(flakes);
  const parts = Array.from({ length: count }, () => ({
    p: new THREE.Vector3(0, -50, 0),
    v: new THREE.Vector3(),
    spin: new THREE.Vector3(rng() * 6, rng() * 6, rng() * 6),
    life: 0,
  }));
  const dummy = new THREE.Object3D();
  const flakeColor = new THREE.Color();
  for (let i = 0; i < count; i++) flakes.setColorAt(i, flakeColor.set('#ffffff'));

  let pair = 0;
  let wave = 1;
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  let lastX = 0;

  const dress = () => {
    uniforms.uA0.value.copy(uniforms.uA1.value);
    uniforms.uB0.value.copy(uniforms.uB1.value);
    pair = (pair + 1) % PAIRS.length;
    uniforms.uA1.value.set(PAIRS[pair][0]);
    uniforms.uB1.value.set(PAIRS[pair][1]);
    uniforms.uOrigin.value.set(hit.x, hit.y);
    wave = 0;
    const palette = [PAIRS[pair][0], PAIRS[pair][1], '#F3E6CC'];
    parts.forEach((f, i) => {
      const angle = Math.random() * Math.PI * 2;
      const force = 2 + Math.random() * 6;
      f.p.set(hit.x, hit.y, 2);
      f.v.set(Math.cos(angle) * force, Math.sin(angle) * force + 4, (Math.random() - 0.3) * 3);
      f.life = 2.6 + Math.random() * 1.8;
      flakes.setColorAt(i, flakeColor.set(palette[i % palette.length]).multiplyScalar(1.15));
    });
    if (flakes.instanceColor) flakes.instanceColor.needsUpdate = true;
  };

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      uniforms.uTime.value = ctx.time;
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) uniforms.uMouse.value.lerp(hit, damp(7, ctx.dt));
      const m = uniforms.uMouse.value;
      const push = ctx.dt > 0 ? THREE.MathUtils.clamp(((m.x - lastX) / Math.max(ctx.dt, 0.004)) * 0.09, -1.6, 1.6) : 0;
      lastX = m.x;
      uniforms.uSway.value += (push - uniforms.uSway.value) * damp(2.4, ctx.dt);
      const open = 0.3 + ctx.pointer.activity * 0.55;
      uniforms.uPart.value += (open - uniforms.uPart.value) * damp(3, ctx.dt);

      if (wave < 1) wave = Math.min(1, wave + ctx.dt / WAVE_SECONDS);
      uniforms.uWave.value = 32 * (1 - Math.pow(1 - wave, 1.6));

      const dt = Math.min(ctx.dt, 1 / 30);
      for (let i = 0; i < count; i++) {
        const f = parts[i];
        if (f.life > 0) {
          f.life -= dt;
          f.v.y -= 6.5 * dt;
          f.v.multiplyScalar(Math.exp(-dt * 1.5));
          f.p.addScaledVector(f.v, dt);
          f.p.x += Math.sin(f.life * 5 + i) * dt * 0.7;
        }
        dummy.position.copy(f.p);
        dummy.rotation.set(f.spin.x + f.life * 5, f.spin.y + f.life * 3.4, f.spin.z);
        dummy.scale.setScalar(f.life > 0 ? Math.min(1, f.life * 2) : 0);
        dummy.updateMatrix();
        flakes.setMatrixAt(i, dummy.matrix);
      }
      flakes.instanceMatrix.needsUpdate = true;
    },
    setOpacity(o) {
      uniforms.uOpacity.value = o;
      flakeMat.opacity = o;
    },
    resize(w, h) {
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    pointerDown() {
      dress();
      return false;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
