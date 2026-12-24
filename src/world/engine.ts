import * as THREE from 'three';
import { worldStore } from './store';
import { createTerrain } from './scenes/terrain';
import { createNetwork } from './scenes/network';
import { createField } from './scenes/field';
import { createPulse } from './scenes/pulse';
import { createBoxes } from './scenes/boxes';
import { createFloors } from './scenes/floors';
import { createCurtain } from './scenes/curtain';
import { createCampus } from './scenes/campus';
import { createDeck } from './scenes/deck';
import type { FrameContext, LayerOptions, PointerState, SceneKey, WorldLayer } from './types';

const factories: Record<SceneKey, (o: LayerOptions) => WorldLayer> = {
  home: (o) => createTerrain({ ...o, intensity: 1 }),
  quiet: (o) => createTerrain({ ...o, intensity: 0.4 }),
  drift: (o) => createTerrain({ ...o, intensity: 0.8 }),
  network: createNetwork,
  field: createField,
  pulse: createPulse,
  boxes: createBoxes,
  floors: createFloors,
  curtain: createCurtain,
  campus: createCampus,
  deck: createDeck,
};

interface Slot {
  id: string;
  layer: WorldLayer;
  opacity: number;
  target: number;
  /** Camera zoom: worlds arrive from a distance and leave past the viewer. */
  zoom: number;
}

const INTERACTIVE = 'a, button, input, textarea, select, label, summary, [role="button"], [data-no-world]';

const ARRIVE = 0.8;
const LEAVE = 1.5;

/**
 * One WebGL context for the whole site. It lives in the root layout, so it
 * survives route changes, and crossfades between worlds when a page or a
 * scroll position asks for a different one. The camera flies through the change,
 * and the world leans a little against the scroll so it feels like it has weight.
 */
export function createWorld(container: HTMLElement) {
  let renderer: THREE.WebGLRenderer;
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 820;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const quality: 'high' | 'low' =
    (coarse && small) || (nav.deviceMemory ?? 8) <= 4 || (navigator.hardwareConcurrency ?? 8) <= 4 ? 'low' : 'high';

  try {
    renderer = new THREE.WebGLRenderer({
      antialias: quality === 'high',
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    // No WebGL: the page still works on its plain background.
    return { dispose() {} };
  }

  let pixelRatio = Math.min(window.devicePixelRatio || 1, quality === 'high' ? 1.75 : 1.25);
  let width = window.innerWidth;
  let height = window.innerHeight;
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height, false);
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  container.appendChild(renderer.domElement);

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  const onMotionChange = () => {
    reducedMotion = motionQuery.matches;
    lastInteraction = performance.now();
  };
  motionQuery.addEventListener('change', onMotionChange);

  const pointer: PointerState = {
    ndc: new THREE.Vector2(0, 0),
    x: width / 2,
    y: height / 2,
    speed: 0,
    activity: 0,
    down: false,
    type: 'mouse',
  };
  const ctx: FrameContext = { time: 0, dt: 0, pointer, reducedMotion, width, height };

  const slots: Slot[] = [];
  let lastInteraction = performance.now();
  let rawSpeed = 0;
  let lastMove = performance.now();
  let capturing = false;

  const sync = () => {
    const { key, accent } = worldStore.get();
    const id = `${key}|${accent}`;
    const top = slots[slots.length - 1];
    if (top && top.id === id) {
      top.target = 1;
      return;
    }
    for (const s of slots) s.target = 0;
    const existing = slots.find((s) => s.id === id);
    if (existing) {
      slots.splice(slots.indexOf(existing), 1);
      existing.target = 1;
      slots.push(existing);
    } else {
      const layer = factories[key]({ accent, quality, pixelRatio });
      layer.resize(width, height, pixelRatio);
      slots.push({ id, layer, opacity: 0, target: 1, zoom: ARRIVE });
    }
    // Never keep more than three worlds alive while scrolling fast.
    while (slots.length > 3) slots.shift()!.layer.dispose();
    lastInteraction = performance.now();
  };
  const unsubscribe = worldStore.subscribe(sync);
  sync();

  const onPointerMove = (e: PointerEvent) => {
    const now = performance.now();
    const dx = e.clientX - pointer.x;
    const dy = e.clientY - pointer.y;
    rawSpeed = (Math.hypot(dx, dy) / Math.max(1, now - lastMove)) * 1000;
    lastMove = now;
    lastInteraction = now;
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.ndc.set((e.clientX / width) * 2 - 1, -(e.clientY / height) * 2 + 1);
    pointer.type = e.pointerType || 'mouse';
    pointer.activity = 1;
  };

  const onPointerDown = (e: PointerEvent) => {
    onPointerMove(e);
    pointer.down = true;
    const target = e.target as Element | null;
    if (target?.closest?.(INTERACTIVE)) return;
    const top = slots[slots.length - 1];
    if (top && top.opacity > 0.5 && top.layer.pointerDown?.(ctx)) {
      capturing = true;
      document.documentElement.classList.add('is-grabbing');
      e.preventDefault();
    }
  };

  const onPointerUp = () => {
    pointer.down = false;
    if (capturing) {
      for (const s of slots) s.layer.pointerUp?.(ctx);
      capturing = false;
      document.documentElement.classList.remove('is-grabbing');
    }
  };

  const onResize = () => {
    width = window.innerWidth;
    height = window.innerHeight;
    renderer.setSize(width, height, false);
    for (const s of slots) s.layer.resize(width, height, pixelRatio);
    lastInteraction = performance.now();
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('resize', onResize);

  // Adaptive quality: if the frame interval stays long, render fewer pixels.
  let frameSamples = 0;
  let frameTotal = 0;
  const adapt = (frameMs: number) => {
    frameSamples++;
    frameTotal += frameMs;
    if (frameSamples < 90) return;
    const avg = frameTotal / frameSamples;
    frameSamples = 0;
    frameTotal = 0;
    if (avg > 24 && pixelRatio > 1) {
      pixelRatio = Math.max(1, pixelRatio - 0.25);
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      for (const s of slots) s.layer.resize(width, height, pixelRatio);
    }
  };

  let raf = 0;
  let last = performance.now();
  let hint: string | null = null;
  let lastScroll = window.scrollY;
  let lean = 0;

  const fly = (camera: THREE.Camera, zoom: number, offset: number) => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    camera.zoom = zoom;
    camera.setViewOffset(width, height, 0, offset, width, height);
  };

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;

    // Pointer bookkeeping: speed settles fast, activity leaves a slow afterglow.
    rawSpeed *= Math.exp(-dt * 6);
    pointer.speed += (rawSpeed - pointer.speed) * (1 - Math.exp(-dt * 10));
    pointer.activity *= Math.exp(-dt * 0.7);

    const scrolled = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    // Jumps (anchor links, route changes) are not momentum.
    const push = Math.abs(scrolled) > height ? 0 : THREE.MathUtils.clamp((scrolled / Math.max(dt, 0.008)) * 0.05, -90, 90);
    lean += (push - lean) * (1 - Math.exp(-dt * 5));

    let fading = false;
    for (const s of slots) {
      s.opacity += (s.target - s.opacity) * (1 - Math.exp(-dt * (reducedMotion ? 20 : 2.6)));
      if (Math.abs(s.target - s.opacity) > 0.003) fading = true;
      else s.opacity = s.target;
      s.zoom += ((s.target ? 1 : LEAVE) - s.zoom) * (1 - Math.exp(-dt * (s.target ? 2.4 : 1.6)));
    }
    for (let i = slots.length - 1; i >= 0; i--) {
      if (slots[i].target === 0 && slots[i].opacity === 0) {
        slots[i].layer.dispose();
        slots.splice(i, 1);
      }
    }

    // Reduced motion: no ambient animation. Render only to answer the person's
    // own input (and for a moment after, so things can settle).
    if (reducedMotion && !fading && now - lastInteraction > 1500) return;
    if (!reducedMotion) ctx.time += dt;
    ctx.dt = dt;
    ctx.reducedMotion = reducedMotion;
    ctx.width = width;
    ctx.height = height;

    renderer.clear();
    for (const s of slots) {
      s.layer.setOpacity(s.opacity);
      fly(s.layer.camera, reducedMotion ? 1 : s.zoom, reducedMotion ? 0 : lean);
      s.layer.update(ctx);
      renderer.clearDepth();
      renderer.render(s.layer.scene, s.layer.camera);
    }

    const top = slots[slots.length - 1];
    const nextHint = top && top.opacity > 0.5 ? (top.layer.hint?.() ?? null) : null;
    if (nextHint !== hint) {
      hint = nextHint;
      worldStore.set({ hint });
    }

    adapt(dt * 1000);
  };
  raf = requestAnimationFrame(frame);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      unsubscribe();
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('resize', onResize);
      document.documentElement.classList.remove('is-grabbing');
      for (const s of slots) s.layer.dispose();
      slots.length = 0;
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
      worldStore.set({ hint: null });
    },
  };
}
