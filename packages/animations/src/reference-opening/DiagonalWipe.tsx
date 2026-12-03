import type {HTMLAttributes, ReactNode} from 'react';
import {clamp} from './motion';

export type DiagonalWipeProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  from: ReactNode;
  to: ReactNode;
  progress: number;
  direction?: 'left-to-right' | 'right-to-left';
  /** Horizontal separation between the two ends of the edge, as a percentage of the viewport width. */
  slant?: number;
};

const layer = {position: 'absolute', inset: 0} as const;

export const DiagonalWipe = ({from, to, progress, direction = 'left-to-right', slant = 34, style, ...attributes}: DiagonalWipeProps) => {
  const p = clamp(progress);
  const width = clamp(slant / 100) * 100;
  const upper = (100 + width) * p;
  const lower = upper - width;
  const clipPath = direction === 'right-to-left'
    ? `polygon(100% 0, 100% 100%, ${100 - lower}% 100%, ${100 - upper}% 0)`
    : `polygon(0 0, ${upper}% 0, ${lower}% 100%, 0 100%)`;

  return <div {...attributes} data-diagonal-wipe style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', ...style}}>
    {p < 1 && <div data-wipe-from style={layer}>{from}</div>}
    {p > 0 && <div data-wipe-to style={{...layer, clipPath: p < 1 ? clipPath : undefined}}>{to}</div>}
  </div>;
};
