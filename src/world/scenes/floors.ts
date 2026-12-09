import * as THREE from 'three';
import { roundPoint } from '../glsl';
import { damp, disposeScene, mulberry32, pointerOnPlane } from '../util';
import type { FrameContext, LayerOptions, WorldLayer } from '../types';

const COLS = 14;
const ROWS = 10;
const CELL = 0.5;
const FLOORS = 4;
const FLOOR_GAP = 1.35;
const BOTTOM = -2.1;
const WALL_H = 0.22;
const MAX_PATH_POINTS = 4000;

interface Floor {
  /** vwall[r][c]: wall between (c, r) and (c + 1, r) */
  vwall: boolean[][];
  /** hwall[r][c]: wall between (c, r) and (c, r + 1) */
  hwall: boolean[][];
}

/** Rooms made of full-length cuts with one door in every segment, so every room is reachable. */
function makeFloor(seed: number): Floor {
  const rng = mulberry32(seed);
  const vwall = Array.from({ length: ROWS }, () => Array(COLS - 1).fill(false));
  const hwall = Array.from({ length: ROWS - 1 }, () => Array(COLS).fill(false));
  const pick = (options: number[], n: number) =>
    options
      .map((o) => ({ o, k: rng() }))
      .sort((a, b) => a.k - b.k)
      .slice(0, n)
      .map((x) => x.o)
      .sort((a, b) => a - b);
  const vCuts = pick([2, 4, 6, 8, 10], 2 + Math.floor(rng() * 2));
  const hCuts = pick([2, 4, 6], 1 + Math.floor(rng() * 2));

  const bands = (cuts: number[], size: number) => {
    const edges = [-1, ...cuts, size - 1];
    return edges.slice(0, -1).map((e, i) => [e + 1, edges[i + 1]] as const);
  };
  for (const c of vCuts) {
    for (let r = 0; r < ROWS; r++) vwall[r][c] = true;
    for (const [a, b] of bands(hCuts, ROWS)) vwall[a + Math.floor(rng() * (b - a + 1))][c] = false;
  }
  for (const r of hCuts) {
    for (let c = 0; c < COLS; c++) hwall[r][c] = true;
    for (const [a, b] of bands(vCuts, COLS)) hwall[r][a + Math.floor(rng() * (b - a + 1))] = false;
  }
  return { vwall, hwall };
}

const floorY = (f: number) => BOTTOM + f * FLOOR_GAP;
const cellX = (c: number) => (c + 0.5) * CELL - (COLS * CELL) / 2;
const cellZ = (r: number) => (r + 0.5) * CELL - (ROWS * CELL) / 2;
const edgeX = (c: number) => c * CELL - (COLS * CELL) / 2;
const edgeZ = (r: number) => r * CELL - (ROWS * CELL) / 2;

/**
 * Orbit: an exploded building. A route is found from the entrance on the
 * ground floor, up the stairs, to whichever room the cursor points at on the
 * top floor, recomputed live with a breadth-first search.
 */
export function createFloors(opts: LayerOptions): WorldLayer {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0, 5.2, 11.5);
  camera.lookAt(0, -0.2, 0);

  const group = new THREE.Group();
  scene.add(group);
  const accent = new THREE.Color(opts.accent);
  const fades: Array<[THREE.Material, number]> = [];

  const floors = Array.from({ length: FLOORS }, (_, f) => makeFloor(101 + f * 17));
  const stairs = [
    { c: 12, r: 1 },
    { c: 1, r: 8 },
    { c: 12, r: 8 },
  ];
  const start = { f: 0, c: 0, r: 5 };

  // Walls: bottom and top edge of every wall segment, plus the outline of each floor.
  const wallPos: number[] = [];
  const seg = (x1: number, z1: number, x2: number, z2: number, y: number) => {
    wallPos.push(x1, y, z1, x2, y, z2, x1, y + WALL_H, z1, x2, y + WALL_H, z2);
  };
  floors.forEach((fl, f) => {
    const y = floorY(f);
    const W = COLS * CELL;
    const H = ROWS * CELL;
    seg(-W / 2, -H / 2, W / 2, -H / 2, y);
    seg(-W / 2, H / 2, W / 2, H / 2, y);
    seg(-W / 2, -H / 2, -W / 2, H / 2, y);
    seg(W / 2, -H / 2, W / 2, H / 2, y);
    fl.vwall.forEach((row, r) =>
      row.forEach((wall, c) => wall && seg(edgeX(c + 1), edgeZ(r), edgeX(c + 1), edgeZ(r + 1), y)),
    );
    fl.hwall.forEach((row, r) =>
      row.forEach((wall, c) => wall && seg(edgeX(c), edgeZ(r + 1), edgeX(c + 1), edgeZ(r + 1), y)),
    );
  });
  const wallGeo = new THREE.BufferGeometry();
  wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
  const wallMat = new THREE.LineBasicMaterial({ color: '#c9d2cf', transparent: true, opacity: 0, depthWrite: false });
  fades.push([wallMat, 0.55]);
  group.add(new THREE.LineSegments(wallGeo, wallMat));

  const slabMat = new THREE.MeshBasicMaterial({
    color: accent,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  fades.push([slabMat, 0.07]);
  const slabGeo = new THREE.PlaneGeometry(COLS * CELL, ROWS * CELL);
  slabGeo.rotateX(-Math.PI / 2);
  for (let f = 0; f < FLOORS; f++) {
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.position.y = floorY(f) - 0.01;
    group.add(slab);
  }

  // The route, drawn as a dense trail of points that flows towards the goal.
  const pathPos = new Float32Array(MAX_PATH_POINTS * 3);
  const pathDist = new Float32Array(MAX_PATH_POINTS);
  const pathGeo = new THREE.BufferGeometry();
  pathGeo.setAttribute('position', new THREE.BufferAttribute(pathPos, 3));
  pathGeo.setAttribute('aDist', new THREE.BufferAttribute(pathDist, 1));
  pathGeo.setDrawRange(0, 0);
  const pathUniforms = {
    uTime: { value: 0 },
    uOpacity: { value: 0 },
    uLength: { value: 1 },
    uAccent: { value: accent },
    uPixelRatio: { value: opts.pixelRatio },
  };
  const pathMat = new THREE.ShaderMaterial({
    uniforms: pathUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute float aDist;
      uniform float uTime;
      uniform float uLength;
      uniform float uPixelRatio;
      varying float vA;
      void main() {
        float head = pow(fract(aDist * 0.35 - uTime * 0.6), 6.0);
        float end = smoothstep(uLength - 0.6, uLength, aDist);
        vA = 0.3 + head * 0.7 + end * 0.6;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = (70.0 + head * 90.0 + end * 110.0) * uPixelRatio / -mv.z;
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uAccent;
      uniform float uOpacity;
      varying float vA;
      ${roundPoint}
      void main() {
        gl_FragColor = vec4(uAccent, roundPoint() * vA * uOpacity);
      }
    `,
  });
  const path = new THREE.Points(pathGeo, pathMat);
  path.frustumCulled = false;
  group.add(path);

  // Breadth-first search over (floor, row, col), with stairs linking floors.
  const id = (f: number, r: number, c: number) => (f * ROWS + r) * COLS + c;
  const total = FLOORS * ROWS * COLS;
  const prev = new Int32Array(total);
  const queue = new Int32Array(total);
  const route = (goalR: number, goalC: number) => {
    prev.fill(-2);
    let head = 0;
    let tail = 0;
    const s = id(start.f, start.r, start.c);
    prev[s] = -1;
    queue[tail++] = s;
    const goal = id(FLOORS - 1, goalR, goalC);
    while (head < tail) {
      const cur = queue[head++];
      if (cur === goal) break;
      const f = Math.floor(cur / (ROWS * COLS));
      const r = Math.floor((cur % (ROWS * COLS)) / COLS);
      const c = cur % COLS;
      const fl = floors[f];
      const next: number[] = [];
      if (c < COLS - 1 && !fl.vwall[r][c]) next.push(id(f, r, c + 1));
      if (c > 0 && !fl.vwall[r][c - 1]) next.push(id(f, r, c - 1));
      if (r < ROWS - 1 && !fl.hwall[r][c]) next.push(id(f, r + 1, c));
      if (r > 0 && !fl.hwall[r - 1][c]) next.push(id(f, r - 1, c));
      if (f < FLOORS - 1 && stairs[f].r === r && stairs[f].c === c) next.push(id(f + 1, r, c));
      if (f > 0 && stairs[f - 1].r === r && stairs[f - 1].c === c) next.push(id(f - 1, r, c));
      for (const n of next) {
        if (prev[n] !== -2) continue;
        prev[n] = cur;
        queue[tail++] = n;
      }
    }
    const cells: THREE.Vector3[] = [];
    for (let cur = goal; cur >= 0; cur = prev[cur]) {
      if (prev[cur] === -2) return;
      const f = Math.floor(cur / (ROWS * COLS));
      const r = Math.floor((cur % (ROWS * COLS)) / COLS);
      const c = cur % COLS;
      cells.push(new THREE.Vector3(cellX(c), floorY(f) + 0.06, cellZ(r)));
    }
    cells.reverse();

    // Resample the polyline into evenly spaced points.
    let n = 0;
    let dist = 0;
    const a = new THREE.Vector3();
    for (let i = 0; i < cells.length - 1 && n < MAX_PATH_POINTS; i++) {
      const len = cells[i].distanceTo(cells[i + 1]);
      const steps = Math.max(1, Math.ceil(len / 0.06));
      for (let k = 0; k < steps && n < MAX_PATH_POINTS; k++) {
        a.lerpVectors(cells[i], cells[i + 1], k / steps);
        pathPos.set([a.x, a.y, a.z], n * 3);
        pathDist[n] = dist + (len * k) / steps;
        n++;
      }
      dist += len;
    }
    pathUniforms.uLength.value = Math.max(dist, 0.001);
    pathGeo.setDrawRange(0, n);
    pathGeo.attributes.position.needsUpdate = true;
    pathGeo.attributes.aDist.needsUpdate = true;
  };

  const goalRing = new THREE.Mesh(
    new THREE.RingGeometry(0.12, 0.17, 32),
    new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  goalRing.rotation.x = -Math.PI / 2;
  fades.push([goalRing.material as THREE.Material, 0.9]);
  group.add(goalRing);

  const topPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -floorY(FLOORS - 1));
  const hit = new THREE.Vector3();
  let goal = { r: 1, c: COLS - 2 };
  let routed = '';
  const baseRotation = -0.55;
  group.rotation.y = baseRotation;

  const setGoal = (r: number, c: number) => {
    goal = { r, c };
    const key = `${r}:${c}`;
    if (key === routed) return;
    routed = key;
    route(r, c);
    goalRing.position.set(cellX(c), floorY(FLOORS - 1) + 0.07, cellZ(r));
  };
  setGoal(goal.r, goal.c);

  return {
    scene,
    camera,
    update(ctx: FrameContext) {
      pathUniforms.uTime.value = ctx.time;
      group.rotation.y += (baseRotation + ctx.pointer.ndc.x * 0.12 - group.rotation.y) * damp(2, ctx.dt);
      group.updateMatrixWorld();
      if (ctx.pointer.activity > 0.02 && pointerOnPlane(camera, ctx.pointer.ndc, topPlane, hit)) {
        group.worldToLocal(hit);
        const c = THREE.MathUtils.clamp(Math.floor((hit.x + (COLS * CELL) / 2) / CELL), 0, COLS - 1);
        const r = THREE.MathUtils.clamp(Math.floor((hit.z + (ROWS * CELL) / 2) / CELL), 0, ROWS - 1);
        if (r !== goal.r || c !== goal.c) setGoal(r, c);
      }
      goalRing.scale.setScalar(1 + Math.sin(ctx.time * 3) * 0.15);
    },
    setOpacity(o) {
      pathUniforms.uOpacity.value = o;
      for (const [m, base] of fades) m.opacity = base * o;
    },
    resize(w, h, pr) {
      camera.aspect = w / h;
      camera.position.set(0, camera.aspect < 1 ? 8 : 6, camera.aspect < 1 ? 17 : 13);
      // Keep the building clear of the text column on wide screens.
      group.position.x = camera.aspect < 1 ? 0 : 3;
      camera.lookAt(0, -0.3, 0);
      camera.updateProjectionMatrix();
      pathUniforms.uPixelRatio.value = pr;
    },
    dispose() {
      disposeScene(scene);
    },
  };
}
