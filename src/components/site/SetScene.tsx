'use client';

import { useEffect } from 'react';
import { setScene } from '@/world/store';
import type { SceneKey } from '@/world/types';

/** Switches the world when a page mounts (used by case study pages). */
export default function SetScene({ scene, accent }: { scene: SceneKey; accent?: string }) {
  useEffect(() => {
    setScene(scene, accent);
  }, [scene, accent]);
  return null;
}
