import type * as THREE from 'three';

/** Every world the site can show. Flagship projects get their own; everything else reuses the terrain. */
export type SceneKey =
  | 'home'
  | 'quiet'
  | 'drift'
  | 'network'
  | 'field'
  | 'pulse'
  | 'boxes'
  | 'floors'
  | 'curtain'
  | 'campus'
  | 'deck';

export interface PointerState {
  /** Normalised device coords, -1..1 */
  ndc: THREE.Vector2;
  /** CSS pixel position */
  x: number;
  y: number;
  /** Smoothed pointer speed in px/s */
  speed: number;
  /** 1 right after movement, decays towards 0 while the pointer rests */
  activity: number;
  down: boolean;
  type: string;
}

export interface FrameContext {
  time: number;
  dt: number;
  pointer: PointerState;
  reducedMotion: boolean;
  width: number;
  height: number;
}

export interface LayerOptions {
  accent: string;
  quality: 'high' | 'low';
  pixelRatio: number;
}

export interface WorldLayer {
  scene: THREE.Scene;
  camera: THREE.Camera;
  update(ctx: FrameContext): void;
  setOpacity(opacity: number): void;
  resize(width: number, height: number, pixelRatio: number): void;
  dispose(): void;
  /** Return true to capture the gesture (for dragging). */
  pointerDown?(ctx: FrameContext): boolean;
  pointerUp?(ctx: FrameContext): void;
  /** Short cursor label while the pointer is over something interactive in the scene. */
  hint?(): string | null;
}
