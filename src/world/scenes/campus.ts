import * as THREE from 'three';
import { roundPoint } from '../glsl';
import { BASE, damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

const COLS = 10;
const ROWS = 7;
const CELL = 1.35;
const MAX_POINTS = 2400;
const FRIENDS = 5;

/**
 * Orbit: a campus by a lagoon. Point anywhere and a walking route is found
 * from you to the nearest corner, while your friends set off for the same spot
 * from wherever they are.
 */
export function createCampus(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);
  const accent = new THREE.Color(opts.accent);
  const fades: Array<[THREE.Material, number]> = [];
  const rng = mulberry32(44);

  // Path network: a loosened grid, so it reads as walked rather than planned.
  const id = (c: number, r: number) => r * COLS + c;
  const nodes: THREE.Vector3[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      nodes.push(
        new THREE.Vector3(
          (c - (COLS - 1) / 2) * CELL + (rng() - 0.5) * 0.55,
          0,
          (r - (ROWS - 1) / 2) * CELL + (rng() - 0.5) * 0.55,
        ),
      );
    }
  }
  const links: number[][] = nodes.map(() => []);
  const edges: Array<[number, number]> = [];
  const join = (a: number, b: number) => {
    links[a].push(b);
    links[b].push(a);
    edges.push([a, b]);
  };
  const skipped: Array<[number, number]> = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1) (rng() < 0.2 ? skipped.push([id(c, r), id(c + 1, r)]) : join(id(c, r), id(c + 1, r)));
      if (r < ROWS - 1) (rng() < 0.2 ? skipped.push([id(c, r), id(c, r + 1)]) : join(id(c, r), id(c, r + 1)));
      // A few shortcuts across the grass.
      if (c < COLS - 1 && r < ROWS - 1 && rng() < 0.1) join(id(c, r), id(c + 1, r + 1));
    }
  }
  const reach = () => {
    const seen = new Set([0]);
    const queue = [0];
    while (queue.length) for (const n of links[queue.pop()!]) if (!seen.has(n)) (seen.add(n), queue.push(n));
    return seen;
  };
  // Put back any skipped path that would cut a corner off from the rest.
  for (let seen = reach(); seen.size < nodes.length; seen = reach()) {
    const bridge = skipped.findIndex(([a, b]) => seen.has(a) !== seen.has(b));
    if (bridge < 0) break;
    const [a, b] = skipped.splice(bridge, 1)[0];
    join(a, b);
  }

  const pathLines: number[] = [];
  for (const [a, b] of edges) pathLines.push(...nodes[a].toArray(), ...nodes[b].toArray());
  const lineMaterial = (color: THREE.ColorRepresentation, base: number) => {
    const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0, depthWrite: false });
    fades.push([m, base]);
    return m;
  };
  const pathGeo = new THREE.BufferGeometry();
  pathGeo.setAttribute('position', new THREE.Float32BufferAttribute(pathLines, 3));
  group.add(new THREE.LineSegments(pathGeo, lineMaterial(BASE.clone(), 0.45)));

  // Buildings: solid enough to hide what is behind them, drawn by their edges.
  const box = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const boxEdges = new THREE.EdgesGeometry(box);
  const edgePos = boxEdges.attributes.position;
  const outline: number[] = [];
  const blocks: THREE.Matrix4[] = [];
  const dummy = new THREE.Object3D();
  const v = new THREE.Vector3();
  for (let r = 0; r < ROWS - 1; r++) {
    for (let c = 0; c < COLS - 1; c++) {
      if (rng() < 0.16) continue; // lawns
      const mid = new THREE.Vector3()
        .add(nodes[id(c, r)])
        .add(nodes[id(c + 1, r)])
        .add(nodes[id(c, r + 1)])
        .add(nodes[id(c + 1, r + 1)])
        .multiplyScalar(0.25);
      const split = rng() < 0.4;
      for (const side of split ? [-1, 1] : [0]) {
        dummy.position.set(mid.x + side * 0.2, 0, mid.z + side * 0.05);
        dummy.rotation.set(0, (rng() - 0.5) * 0.3, 0);
        dummy.scale.set(split ? 0.27 : 0.4 + rng() * 0.25, 0.14 + Math.pow(rng(), 2.6) * 0.72, 0.34 + rng() * 0.3);
        dummy.updateMatrix();
        blocks.push(dummy.matrix.clone());
        for (let i = 0; i < edgePos.count; i++) outline.push(...v.fromBufferAttribute(edgePos, i).applyMatrix4(dummy.matrix).toArray());
      }
    }
  }
  const solidMat = new THREE.MeshBasicMaterial({
    color: '#12262c',
    transparent: true,
    opacity: 0,
    polygonOffset: true,
    polygonOffsetFactor: 1,
    polygonOffsetUnits: 1,
  });
  fades.push([solidMat, 0.92]);
  const solids = new THREE.InstancedMesh(box, solidMat, blocks.length);
  blocks.forEach((m, i) => solids.setMatrixAt(i, m));
  group.add(solids);
  const outlineGeo = new THREE.BufferGeometry();
  outlineGeo.setAttribute('position', new THREE.Float32BufferAttribute(outline, 3));
  group.add(new THREE.LineSegments(outlineGeo, lineMaterial('#c9d2cf', 0.5)));
  boxEdges.dispose();

  // The lagoon along the far edge.
  const shoreZ = (-(ROWS - 1) / 2) * CELL - 0.9;
  const water: number[] = [];
  for (let k = 0; k < 9; k++) {
    for (let i = 0; i < 90; i++) {
      const x = (i / 90 - 0.5) * 22;
      const step = 22 / 90;
      water.push(x, k, 0, x + step, k, 0);
    }
  }
  const waterGeo = new THREE.BufferGeometry();
  waterGeo.setAttribute('position', new THREE.Float32BufferAttribute(water, 3));
  const waterUniforms = { uTime: { value: 0 }, uOpacity: { value: 0 }, uAccent: { value: accent } };
  const waterMat = new THREE.ShaderMaterial({
    uniforms: waterUniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uTime;
      varying float vFade;
      void main() {
        float k = position.y;
        vec3 p = vec3(position.x, 0.0, ${shoreZ.toFixed(2)} - k * 0.34);
        p.z += sin(p.x * 0.7 + k * 0.5) * 0.22;
        p.y = sin(p.x * 1.4 + uTime * 0.9 + k * 1.7) * 0.05 - 0.06;
        vFade = (1.0 - k / 9.0) * smoothstep(11.0, 5.0, abs(p.x));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform float uOpacity;
      varying float vFade;
      void main() { gl_FragColor = vec4(uAccent, vFade * 0.5 * uOpacity); }
    `,
  });
  const lagoon = new THREE.LineSegments(waterGeo, waterMat);
  lagoon.frustumCulled = false;
  group.add(lagoon);

  // Your route: a dense trail of points that flows towards the goal.
  const trailPos = new Float32Array(MAX_POINTS * 3);
  const trailDist = new Float32Array(MAX_POINTS);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  trailGeo.setAttribute('aDist', new THREE.BufferAttribute(trailDist, 1));
  trailGeo.setDrawRange(0, 0);
  const trailUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uDrawn: { value: 0 },
    uAccent: { value: accent },
    uPixelRatio: { value: opts.pixelRatio },
  };
  const trailMat = new THREE.ShaderMaterial({
    uniforms: trailUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aDist;
      uniform float uTime;
      uniform float uDrawn;
      uniform float uPixelRatio;
      varying float vA;
      void main() {
        float head = pow(fract(aDist * 0.3 - uTime * 0.55), 6.0);
        vA = step(aDist, uDrawn) * (0.38 + head * 0.62);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (95.0 + head * 90.0) * uPixelRatio / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform float uOpacity;
      varying float vA;
      ${roundPoint}
      void main() { gl_FragColor = vec4(uAccent, roundPoint() * vA * uOpacity); }
    `,
  });
  const trail = new THREE.Points(trailGeo, trailMat);
  trail.frustumCulled = false;
  trail.renderOrder = 2;
  group.add(trail);

  // People: you in paper, friends in warmer colours, each with a ground ring.
  const pin = (color: string, size: number) => {
    const holder = new THREE.Group();
    const dotMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, depthTest: false });
    const ringMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0,
      depthTest: false,
      side: THREE.DoubleSide,
    });
    const dot = new THREE.Mesh(new THREE.SphereGeometry(size, 16, 12), dotMat);
    dot.position.y = size;
    const ring = new THREE.Mesh(new THREE.RingGeometry(size * 1.9, size * 2.3, 32).rotateX(-Math.PI / 2), ringMat);
    dot.renderOrder = ring.renderOrder = 3;
    fades.push([dotMat, 1], [ringMat, 0.6]);
    holder.add(dot, ring);
    group.add(holder);
    return { holder, ring };
  };
  const you = id(2, ROWS - 2);
  const youPin = pin('#ECE8DF', 0.1);
  youPin.holder.position.copy(nodes[you]);
  const palette = ['#f6b26b', '#ff8f8f', '#b7e28a', '#d9a7ff', '#ffe08a'];
  const starts = [id(COLS - 1, 1), id(4, 0), id(COLS - 2, ROWS - 1), id(5, 4), id(2, 1)];
  const friends = Array.from({ length: FRIENDS }, (_, i) => ({
    ...pin(palette[i], 0.075),
    from: starts[i],
    to: starts[i],
    t: 1,
    speed: 0.85 + rng() * 0.5,
    offset: new THREE.Vector3(Math.cos(i * 1.257) * 0.2, 0, Math.sin(i * 1.257) * 0.2),
  }));
  const goalPin = pin(opts.accent, 0.13);

  // One search from the goal gives the next step home for everyone on campus.
  const next = new Int32Array(nodes.length);
  const cost = new Float32Array(nodes.length);
  let goal = -1;
  let trailLength = 0;
  const setGoal = (g: number) => {
    if (g === goal) return;
    goal = g;
    cost.fill(Infinity);
    next.fill(-1);
    cost[g] = 0;
    const open = new Set([g]);
    while (open.size) {
      let cur = -1;
      for (const n of open) if (cur < 0 || cost[n] < cost[cur]) cur = n;
      open.delete(cur);
      for (const n of links[cur]) {
        const d = cost[cur] + nodes[cur].distanceTo(nodes[n]);
        if (d < cost[n]) {
          cost[n] = d;
          next[n] = cur;
          open.add(n);
        }
      }
    }
    let count = 0;
    let dist = 0;
    for (let a = you; next[a] >= 0 && count < MAX_POINTS; a = next[a]) {
      const b = next[a];
      const len = nodes[a].distanceTo(nodes[b]);
      const steps = Math.ceil(len / 0.045);
      for (let k = 0; k < steps && count < MAX_POINTS; k++) {
        v.lerpVectors(nodes[a], nodes[b], k / steps);
        trailPos.set([v.x, 0.03, v.z], count * 3);
        trailDist[count++] = dist + (len * k) / steps;
      }
      dist += len;
    }
    trailLength = dist;
    trailUniforms.uDrawn.value = Math.min(trailUniforms.uDrawn.value, dist) * 0.35;
    trailGeo.setDrawRange(0, count);
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.attributes.aDist.needsUpdate = true;
  };
  setGoal(id(7, 2));
  goalPin.holder.position.copy(nodes[goal]);

  const ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  let wanderAt = 5;
  const baseRotation = -0.42;
  group.rotation.y = baseRotation;

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      trailUniforms.uTime.value = ctx.time;
      waterUniforms.uTime.value = ctx.time;
      group.rotation.y += (baseRotation + ctx.pointer.ndc.x * 0.1 - group.rotation.y) * damp(2, ctx.dt);
      group.updateMatrixWorld();

      if (ctx.pointer.activity > 0.05) {
        if (pointerOnPlane(camera, ctx.pointer.ndc, ground, hit)) {
          group.worldToLocal(hit);
          let best = goal;
          let bestD = Infinity;
          nodes.forEach((n, i) => {
            const d = (n.x - hit.x) ** 2 + (n.z - hit.z) ** 2;
            if (d < bestD && i !== you) (best = i), (bestD = d);
          });
          setGoal(best);
        }
        wanderAt = ctx.time + 5;
      } else if (ctx.time > wanderAt) {
        // Left alone, the campus keeps meeting up somewhere new.
        let g = Math.floor(Math.random() * nodes.length);
        if (g === you) g = goal;
        setGoal(g);
        wanderAt = ctx.time + 6;
      }

      const drawn = trailUniforms.uDrawn;
      drawn.value += (trailLength + 0.1 - drawn.value) * damp(4, ctx.dt);
      goalPin.holder.position.lerp(nodes[goal], damp(9, ctx.dt));

      for (const f of friends) {
        f.t += (ctx.dt * f.speed) / Math.max(0.2, nodes[f.from].distanceTo(nodes[f.to]));
        while (f.t >= 1) {
          f.from = f.to;
          if (next[f.from] < 0) {
            f.t = 0;
            break;
          }
          f.to = next[f.from];
          f.t -= 1;
        }
        v.lerpVectors(nodes[f.from], nodes[f.to], Math.min(1, f.t));
        if (f.from === f.to) v.add(f.offset);
        f.holder.position.lerp(v, damp(8, ctx.dt));
      }
      const beat = 1 + Math.sin(ctx.time * 3) * 0.14;
      goalPin.ring.scale.setScalar(beat * 1.15);
      youPin.ring.scale.setScalar(beat);
    },
    setOpacity(o) {
      trailUniforms.uOpacity.value = o;
      waterUniforms.uOpacity.value = o;
      for (const [m, base] of fades) m.opacity = base * o;
    },
    resize(w, h, pr) {
      camera.aspect = w / h;
      const narrow = camera.aspect < 1;
      camera.position.set(0, narrow ? 11 : 8, narrow ? 17 : 11.5);
      group.position.x = narrow ? 0 : 4.1;
      camera.lookAt(0, narrow ? -2.4 : -0.6, 0);
      camera.updateProjectionMatrix();
      trailUniforms.uPixelRatio.value = pr;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
