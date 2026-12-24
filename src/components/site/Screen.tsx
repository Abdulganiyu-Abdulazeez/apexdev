import type { CSSProperties, ReactNode } from 'react';
import SceneZone from './SceneZone';
import type { SceneKey } from '@/world/types';

interface Props {
  id: string;
  scene: SceneKey;
  accent?: string;
  /** Names the arrival this screen plays; see "Arrivals" in globals.css. */
  enter: string;
  className?: string;
  children: ReactNode;
}

/** One full screen of the deck: a stop on the scroll track, and the fixed panel shown there. */
export default function Screen({ id, scene, accent, enter, className = '', children }: Props) {
  return (
    <SceneZone id={id} scene={scene} accent={accent} className="zone">
      <div className={`panel gutter ${className}`} data-enter={enter}>
        <div className="panel-body">{children}</div>
      </div>
    </SceneZone>
  );
}

/** Timing for a moving part: when it starts within the arrival, and how fast it leaves. */
export const part = (delay = 0, lift = 60): CSSProperties => ({
  ['--d' as string]: delay,
  ['--lift' as string]: `${lift}vh`,
});
