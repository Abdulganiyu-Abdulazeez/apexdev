import * as THREE from 'three';
import { damp, disposeScene, mulberry32, pointerOnPlane, raycast } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

interface Body {
  p: THREE.Vector3;
  v: THREE.Vector3;
  home: THREE.Vector3;
  q: THREE.Quaternion;
  w: THREE.Vector3;
  s: number;
}

/**
 * Trendora: products floating in a shop with no shelves. Grab one with the
 * mouse and throw it; the rest make room and everything drifts home.
 * On touch screens a tap knocks a box away.
 */
export function createBoxes(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 14);

  const count = opts.quality === 'high' ? 26 : 16;
  const rng = mulberry32(3);
  const accent = new THREE.Color(opts.accent);
  const palette = [accent, new THREE.Color('#ECE8DF'), new THREE.Color('#c9b99d'), new THREE.Color('#33403f')];

  const material = new THREE.MeshStandardMaterial({
    roughness: 0.5,
    metalness: 0.05,
    transparent: true,
    opacity: 0,
  });
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, count);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);

  const bodies: Body[] = [];
  for (let i = 0; i < count; i++) {
    const home = new THREE.Vector3((rng() - 0.5) * 20, (rng() - 0.5) * 10, (rng() - 0.5) * 3);
    bodies.push({
      p: home.clone(),
      v: new THREE.Vector3(),
      home,
      q: new THREE.Quaternion().setFromEuler(new THREE.Euler(rng() * 3, rng() * 3, rng() * 3)),
      w: new THREE.Vector3((rng() - 0.5) * 0.4, (rng() - 0.5) * 0.4, 0),
      s: 0.5 + rng() * 0.6,
    });
    mesh.setColorAt(i, palette[i % palette.length]);
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  scene.add(new THREE.HemisphereLight(0xf4efe6, 0x0d1719, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.4);
  sun.position.set(4, 6, 8);
  scene.add(sun);
  const lamp = new THREE.PointLight(accent, 30, 10, 1.6);
  scene.add(lamp);

  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const mouse = new THREE.Vector3();
  const prevMouse = new THREE.Vector3();
  const mouseVel = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  const dummy = new THREE.Object3D();
  const dq = new THREE.Quaternion();
  const axis = new THREE.Vector3();
  let dragging = -1;
  let hover = false;
  let lastHoverCheck = { x: -1, y: -1 };

  const pick = (ctx: FrameContext) => {
    mesh.computeBoundingSphere();
    const hits = raycast(camera, ctx.pointer.ndc, mesh);
    return hits.length && hits[0].instanceId !== undefined ? hits[0].instanceId : -1;
  };

  const step = (dt: number, activity: number) => {
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (i === dragging) {
        tmp.set(mouse.x, mouse.y, b.p.z);
        b.p.lerp(tmp, Math.min(1, dt * 18));
        b.v.copy(mouseVel);
      } else {
        // Drift home.
        b.v.addScaledVector(tmp.copy(b.home).sub(b.p), 0.6 * dt);
        // Make room for the cursor.
        tmp.copy(b.p).sub(mouse);
        tmp.z = 0;
        const d = tmp.length();
        if (d < 2.4 && d > 0.0001 && dragging < 0) b.v.addScaledVector(tmp.normalize(), (2.4 - d) * 7 * activity * dt);
      }
      // Keep boxes from passing through each other.
      for (let j = i + 1; j < bodies.length; j++) {
        const o = bodies[j];
        tmp.copy(b.p).sub(o.p);
        const min = (b.s + o.s) * 0.75;
        const d = tmp.length();
        if (d < min && d > 0.0001) {
          tmp.multiplyScalar(((min - d) / d) * 4 * dt);
          if (i !== dragging) b.v.add(tmp);
          if (j !== dragging) o.v.sub(tmp);
        }
      }
    }
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (i !== dragging) {
        b.v.multiplyScalar(Math.exp(-dt * 1.4));
        b.p.addScaledVector(b.v, dt);
        if (Math.abs(b.p.x) > 12) b.v.x *= -0.6;
        if (Math.abs(b.p.y) > 7) b.v.y *= -0.6;
        b.p.x = THREE.MathUtils.clamp(b.p.x, -12, 12);
        b.p.y = THREE.MathUtils.clamp(b.p.y, -7, 7);
      }
      // Spin follows motion, then relaxes to a slow idle tumble.
      b.w.lerp(tmp.set(b.v.y * 0.5, -b.v.x * 0.5, 0.05), damp(2, dt));
      const speed = b.w.length();
      if (speed > 0.0001) {
        axis.copy(b.w).divideScalar(speed);
        dq.setFromAxisAngle(axis, speed * dt);
        b.q.premultiply(dq);
      }
      dummy.position.copy(b.p);
      dummy.quaternion.copy(b.q);
      dummy.scale.setScalar(b.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      if (pointerOnPlane(camera, ctx.pointer.ndc, plane, mouse)) {
        const dt = Math.max(ctx.dt, 1 / 240);
        tmp.copy(mouse).sub(prevMouse).divideScalar(dt);
        mouseVel.lerp(tmp, damp(12, ctx.dt));
        prevMouse.copy(mouse);
      }
      lamp.position.set(mouse.x, mouse.y, 3);

      const dt = Math.min(ctx.dt, 1 / 30);
      step(dt / 2, ctx.pointer.activity);
      step(dt / 2, ctx.pointer.activity);

      if (ctx.pointer.type === 'mouse' && (ctx.pointer.x !== lastHoverCheck.x || ctx.pointer.y !== lastHoverCheck.y)) {
        lastHoverCheck = { x: ctx.pointer.x, y: ctx.pointer.y };
        hover = dragging < 0 && pick(ctx) >= 0;
      }
    },
    setOpacity(o) {
      material.opacity = o;
      material.visible = o > 0.001;
    },
    resize(w, h) {
      camera.aspect = w / h;
      camera.position.z = camera.aspect < 1 ? 20 : 14;
      camera.updateProjectionMatrix();
    },
    pointerDown(ctx) {
      const id = pick(ctx);
      if (id < 0) return false;
      if (ctx.pointer.type === 'mouse') {
        dragging = id;
        return true;
      }
      const b = bodies[id];
      b.v.add(tmp.set((Math.random() - 0.5) * 10, 6 + Math.random() * 4, 0));
      return false;
    },
    pointerUp() {
      if (dragging >= 0) {
        // Throw with the hand's velocity, capped so boxes stay on screen.
        bodies[dragging].v.copy(mouseVel).clampLength(0, 22);
        dragging = -1;
      }
    },
    hint() {
      if (dragging >= 0) return 'Throw';
      return hover ? 'Grab' : null;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
