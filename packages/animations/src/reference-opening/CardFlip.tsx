import type {HTMLAttributes, ReactNode} from 'react';
import {clamp} from './motion';

export type CardFlipProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  front: ReactNode;
  back: ReactNode;
  progress: number;
  perspective?: number;
  scale?: number;
  direction?: 'left' | 'right';
};

/** Turn a card through its edge, switching to readable back content at the midpoint. */
export const CardFlip = ({front, back, progress, perspective = 710, scale = 1, direction = 'left',
  style, ...attributes}: CardFlipProps) => {
  const turn = clamp(progress);
  const showingBack = turn >= .5;
  const depth = Number.isFinite(perspective) && perspective > 0 ? perspective : 710;
  const zoom = Number.isFinite(scale) ? Math.max(0, scale) : 1;
  const angle = (turn - (showingBack ? 1 : 0)) * (direction === 'left' ? 180 : -180);
  return <div {...attributes} data-card-flip={showingBack ? 'back' : 'front'}
    style={{position: 'relative', width: '100%', height: '100%', ...style,
      transform: `perspective(${depth}px) scale(${zoom}) rotateY(${angle}deg)`}}>
    {showingBack ? back : front}
  </div>;
};
