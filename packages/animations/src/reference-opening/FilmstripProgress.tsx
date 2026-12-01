import type {CSSProperties, HTMLAttributes, ReactNode} from 'react';
import {clamp} from './motion';

export type FilmstripItem = {
  id: string;
  content?: ReactNode;
  checked?: number;
};

export type FilmstripProgressProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'color'> & {
  items: readonly FilmstripItem[];
  progress: number;
  firstTime: string;
  lastTime: string;
  x?: number;
  y?: number;
  width?: number;
  scroll?: number;
  placeholderOpacity?: number;
  color?: string;
  stripStyle?: CSSProperties;
};

/** A thumbnail strip and its progress rail. The caller supplies the timing and each item's state. */
export const FilmstripProgress = ({items, progress, firstTime, lastTime, x = 42, y = 94.5,
  width = 716, scroll = 0, placeholderOpacity = 1, color = '#d54834', stripStyle, style, ...attributes}: FilmstripProgressProps) => {
  const size = Math.max(1, Number.isFinite(width) ? width : 716);
  const unit = size / 716;
  const played = clamp(progress);
  const stripOffset = Number.isFinite(scroll) ? scroll : 0;
  return <div {...attributes} data-filmstrip-progress style={{position: 'absolute', left: x, top: y, width: size, ...style}}>
    <div data-filmstrip-row style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 50%', ...stripStyle}}>
      <div style={{display: 'flex', gap: 6 * unit, transform: `translateX(${-stripOffset}px)`, width: 'max-content'}}>
        {items.map(({id, content, checked}) => <div key={id} data-filmstrip-item={id} style={{
          position: 'relative', width: 101 * unit, height: 57 * unit, borderRadius: 4 * unit, overflow: 'hidden',
          background: content == null ? '#d5d8d5' : '#f4f3f9',
          opacity: content == null ? clamp(placeholderOpacity) : 1,
          boxShadow: `0 ${4 * unit}px ${7 * unit}px #30343b14`,
        }}>
          {content}
          {checked !== undefined && checked > 0 && <svg data-filmstrip-check width={13 * unit} height={13 * unit} viewBox="0 0 22 22" aria-label="已确认"
            style={{position: 'absolute', top: 3.1 * unit, right: 3.1 * unit, transform: `scale(${clamp(checked)})`, opacity: clamp(checked)}}>
            <circle cx="11" cy="11" r="11" fill="#32a76e"/>
            <path d="m6.3 11.5 3.5 4 6-9" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>}
        </div>)}
      </div>
    </div>
    <div style={{position: 'absolute', top: 73.5 * unit, width: '100%', height: 6 * unit, borderRadius: 6 * unit, background: '#dbddd7', overflow: 'hidden'}}>
      <div data-filmstrip-fill style={{width: `${100 * played}%`, height: '100%', background: color}}/>
    </div>
    <div style={{position: 'absolute', top: 84.5 * unit, width: '100%', display: 'flex', justifyContent: 'space-between', color: '#353843', font: `700 ${12.2 * unit}px Consolas, monospace`}}>
      <span>{firstTime}</span><span>{lastTime}</span>
    </div>
  </div>;
};
