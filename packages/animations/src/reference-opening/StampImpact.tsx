import type {HTMLAttributes, ReactNode} from 'react';
import {clamp, sampleFrames} from './motion';

const stampScales = [2, 1.62, 1.24, 1, .84, .864, .916, .967, 1];

export type StampImpactProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color'> & {
  children: ReactNode;
  progress: number;
  opacity?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  rotation?: number;
  color?: string;
};

/** Press a stamp onto the page and let it rebound before settling. */
export const StampImpact = ({children, progress, opacity = 1, x = 327, y = 191, width = 146,
  height = 68, rotation = -8, color = '#d54834', style, ...attributes}: StampImpactProps) => {
  const scale = sampleFrames(stampScales, clamp(progress) * (stampScales.length - 1));
  return <div {...attributes} data-stamp-impact style={{position: 'absolute', left: x, top: y, width, height,
    display: 'grid', placeItems: 'center', color, border: `3.3px solid ${color}`, borderRadius: 7,
    fontSize: 36, fontWeight: 900, boxSizing: 'border-box', opacity: clamp(opacity),
    transform: `rotate(${rotation}deg) scale(${scale})`, ...style}}>{children}</div>;
};
