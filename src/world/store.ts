import type { SceneKey } from './types';

export interface WorldState {
  key: SceneKey;
  accent: string;
  /** Label the custom cursor shows when the pointer is over something in the 3D scene. */
  hint: string | null;
}

export const PAPER = '#ECE8DF';

let state: WorldState = { key: 'home', accent: PAPER, hint: null };
const listeners = new Set<() => void>();

export const worldStore = {
  get: () => state,
  set(patch: Partial<WorldState>) {
    const next = { ...state, ...patch };
    if (next.key === state.key && next.accent === state.accent && next.hint === state.hint) return;
    state = next;
    listeners.forEach((l) => l());
  },
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};

export function setScene(key: SceneKey, accent: string = PAPER) {
  worldStore.set({ key, accent });
}
