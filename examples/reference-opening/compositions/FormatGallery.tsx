import type {ReactNode} from 'react';
import {HighlightBox} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';

const absolute = {position: 'absolute', inset: 0} as const;
const focusOffsets = [77, 101, 125, 154];

export type FormatGalleryCard = {id: string; label: string; content: ReactNode};

/** The two-row layout and highlighting sequence shared by the reference and its example. */
export const FormatGallery = ({frame, startFrame = 0, cards}: {
  frame: number;
  startFrame?: number;
  cards: readonly FormatGalleryCard[];
}) => {
  const focusStarts = focusOffsets.map(offset => startFrame + offset);
  const active = focusStarts.filter(at => at <= frame).length - 1;
  return <div data-huashu-format-grid style={absolute}>
    {cards.map(({id, label, content}, index) => {
      const enterAt = startFrame + 1 + index * 1.4;
      const enter = during(frame, enterAt, enterAt + 10);
      const focus = index === active ? during(frame, focusStarts[index], focusStarts[index] + 4) : 0;
      const dim = active < 0 || index === active ? 1 : mix(1, .54, during(frame, focusStarts[0], focusStarts[0] + 4));
      const x = 51.67 + index % 4 * 176.25;
      const y = 107.5 + Math.floor(index / 4) * 125.83;
      return <div key={id} data-showcase-format={label} style={{position: 'absolute', left: x, top: y, width: 168, height: 94.6,
        opacity: enter * dim, transform: `translateY(${mix(9, 0, enter)}px) scale(${mix(.96, 1, enter) + .05 * focus})`}}>
        {enter > 0 && <div style={{...absolute, overflow: 'hidden', borderRadius: 6, background: '#39352f'}}>{content}</div>}
        {focus > 0 && <HighlightBox x={-1} y={-1} width={170} height={96.6} progress={focus}
          color="#ed785b" shadowColor="#de654045" radius={7} strokeWidth={1.7} style={{transform: 'translateZ(0)'}}/>}
        <div style={{position: 'absolute', top: 102, color: focus > 0 ? '#ef8b72' : '#f5ede1', fontSize: 10.1, fontWeight: 680}}>{label}</div>
      </div>;
    })}
  </div>;
};
