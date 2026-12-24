import * as THREE from 'three';
import { damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

const CARD_W = 1.5;
const CARD_H = 1.02;
const GAP = 0.2;
const HOLD = 1.1;

/**
 * AEHub: a wall of quiz cards. Questions face you; the ones near the cursor
 * turn over to show they are answered, then turn back. A click turns the whole
 * deck, rippling out from where you pressed.
 */
export function createDeck(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 12);
  const group = new THREE.Group();
  scene.add(group);

  const cols = opts.quality === 'high' ? 15 : 11;
  const rows = 9;
  const count = cols * rows;
  const rng = mulberry32(12);

  const geometry = new THREE.PlaneGeometry(CARD_W, CARD_H);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) seeds[i] = rng();
  geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));

  const uniforms = {
    uOpacity: { value: 0 },
    uAccent: { value: new THREE.Color(opts.accent) },
    uMouse: { value: new THREE.Vector3() },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    side: THREE.DoubleSide,
    vertexShader: /* glsl */ `
      attribute float aSeed;
      varying float vSeed;
      varying vec2 vP;
      varying vec3 vWorld;
      varying vec3 vN;
      void main() {
        vSeed = aSeed;
        vP = position.xy;
        vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vN = normalize(mat3(modelMatrix * instanceMatrix) * vec3(0.0, 0.0, 1.0));
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      uniform vec3 uAccent;
      uniform vec3 uMouse;
      varying float vSeed;
      varying vec2 vP;
      varying vec3 vWorld;
      varying vec3 vN;

      float box(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
      }
      float seg(vec2 p, vec2 a, vec2 b) {
        vec2 pa = p - a, ba = b - a;
        return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0));
      }
      float fill(float d) {
        float w = fwidth(d) + 0.0005;
        return 1.0 - smoothstep(-w, w, d);
      }

      void main() {
        float edge = box(vP, vec2(${(CARD_W / 2).toFixed(3)}, ${(CARD_H / 2).toFixed(3)}), 0.11);
        float shape = fill(edge);
        if (shape < 0.01) discard;
        float line = fill(abs(edge + 0.012) - 0.007);
        float near = exp(-dot(vWorld.xy - uMouse.xy, vWorld.xy - uMouse.xy) * 0.09);
        vec3 paper = vec3(0.84, 0.81, 0.74);
        vec3 col;

        if (gl_FrontFacing) {
          // A question, and four answers with one picked.
          float marks = fill(box(vP - vec2(-0.12, 0.3), vec2(0.42, 0.034), 0.034));
          marks = max(marks, fill(box(vP - vec2(-0.28 , 0.18), vec2(0.26, 0.034), 0.034)) * 0.7);
          float picked = floor(vSeed * 4.0);
          float chosen = 0.0;
          for (int i = 0; i < 4; i++) {
            float k = float(i);
            vec2 at = vec2(mod(k, 2.0) < 0.5 ? -0.48 : 0.12, k < 1.5 ? -0.08 : -0.28);
            float dotD = length(vP - at) - 0.05;
            float isPicked = 1.0 - step(0.5, abs(k - picked));
            marks = max(marks, fill(abs(dotD) - 0.008) * 0.8);
            chosen = max(chosen, fill(dotD + 0.018) * isPicked);
            float len = 0.1 + 0.07 * fract(vSeed * 7.3 + k * 0.37);
            marks = max(marks, fill(box(vP - at - vec2(0.12 + len, 0.0), vec2(len, 0.024), 0.024)) * 0.45);
          }
          col = mix(vec3(0.026, 0.05, 0.052), vec3(0.05, 0.085, 0.09), near);
          col = mix(col, paper, marks * (0.2 + near * 0.55));
          col = mix(col, uAccent, chosen * (0.45 + near * 0.55));
          col = mix(col, paper, line * (0.14 + near * 0.35));
        } else {
          // Answered.
          vec2 p = vec2(-vP.x, vP.y);
          float tick = min(seg(p, vec2(-0.2, 0.0), vec2(-0.05, -0.15)), seg(p, vec2(-0.05, -0.15), vec2(0.23, 0.17)));
          col = uAccent * (0.42 + near * 0.5);
          col = mix(col, vec3(0.95, 0.93, 0.88), fill(tick - 0.036));
          col = mix(col, uAccent * 1.5, line * 0.6);
        }
        // Light catches a card as it turns.
        float turn = 1.0 - abs(vN.z);
        col += paper * turn * 0.22;
        gl_FragColor = vec4(col, shape * uOpacity);
        #include <colorspace_fragment>
      }
    `,
  });
  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.frustumCulled = false;
  group.add(mesh);

  const cards = Array.from({ length: count }, (_, i) => ({
    x: ((i % cols) - (cols - 1) / 2) * (CARD_W + GAP),
    y: (Math.floor(i / cols) - (rows - 1) / 2) * (CARD_H + GAP),
    /** Half turns made so far, and wanted. */
    turn: 0,
    speed: 0,
    base: 0,
    hold: 0,
    wait: -1,
  }));

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const local = new THREE.Vector3();
  const dummy = new THREE.Object3D();
  let ambientAt = 1;

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      const dt = Math.min(ctx.dt, 1 / 30);
      group.rotation.y += (-0.3 + ctx.pointer.ndc.x * 0.09 - group.rotation.y) * damp(2, ctx.dt);
      group.rotation.x += (0.12 - ctx.pointer.ndc.y * 0.06 - group.rotation.x) * damp(2, ctx.dt);
      group.updateMatrixWorld();
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, hit)) uniforms.uMouse.value.lerp(hit, damp(9, ctx.dt));
      group.worldToLocal(local.copy(uniforms.uMouse.value));

      const active = ctx.pointer.activity > 0.12;
      if (!active && ctx.time > ambientAt) {
        cards[Math.floor(Math.random() * count)].hold = 1.8;
        ambientAt = ctx.time + 0.45;
      }

      for (let i = 0; i < count; i++) {
        const c = cards[i];
        if (active && Math.hypot(c.x - local.x, c.y - local.y) < 1.35) c.hold = HOLD;
        c.hold = Math.max(0, c.hold - dt);
        if (c.wait >= 0) {
          c.wait -= dt;
          if (c.wait < 0) c.base += 1;
        }
        const goal = c.base + (c.hold > 0 ? 1 : 0);
        c.speed += ((goal - c.turn) * 62 - c.speed * 10.5) * dt;
        c.turn += c.speed * dt;
        const lift = Math.abs(Math.sin(c.turn * Math.PI));
        dummy.position.set(c.x, c.y, lift * 0.75);
        dummy.rotation.set(lift * 0.16, c.turn * Math.PI, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
    setOpacity(o) {
      uniforms.uOpacity.value = o;
    },
    resize(w, h) {
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 1 ? 13 : 11;
      camera.updateProjectionMatrix();
    },
    pointerDown() {
      group.worldToLocal(local.copy(uniforms.uMouse.value));
      for (const c of cards) c.wait = Math.hypot(c.x - local.x, c.y - local.y) * 0.07;
      return false;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
