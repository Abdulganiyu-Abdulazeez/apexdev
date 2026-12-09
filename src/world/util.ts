import * as THREE from 'three';

const raycaster = new THREE.Raycaster();

/** Project the pointer onto a world-space plane. Returns false when the ray misses. */
export function pointerOnPlane(
  camera: THREE.Camera,
  ndc: THREE.Vector2,
  plane: THREE.Plane,
  out: THREE.Vector3,
): boolean {
  raycaster.setFromCamera(ndc, camera);
  return raycaster.ray.intersectPlane(plane, out) !== null;
}

export function raycast(camera: THREE.Camera, ndc: THREE.Vector2, object: THREE.Object3D) {
  raycaster.setFromCamera(ndc, camera);
  return raycaster.intersectObject(object, false);
}

/** Frame-rate independent smoothing factor. */
export function damp(rate: number, dt: number) {
  return 1 - Math.exp(-rate * dt);
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((obj: THREE.Object3D) => {
    const o = obj as THREE.Mesh;
    o.geometry?.dispose?.();
    const mat = o.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
    else mat?.dispose?.();
  });
}

/** Small deterministic RNG so layouts are identical on every visit. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const BASE = new THREE.Color('#86a09b');
export const INK = new THREE.Color('#0D1719');
