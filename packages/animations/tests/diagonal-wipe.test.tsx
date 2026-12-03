import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {DiagonalWipe} from '../src';

describe('diagonal wipe', () => {
  const render = (progress: number, direction?: 'left-to-right' | 'right-to-left') =>
    renderToStaticMarkup(<DiagonalWipe from="outgoing" to="incoming" progress={progress} direction={direction} slant={40}/>);

  it('shows only the visible panel at either endpoint', () => {
    expect(render(-1)).not.toContain('incoming');
    expect(render(0)).toContain('outgoing');
    expect(render(1)).toContain('incoming');
    expect(render(2)).not.toContain('outgoing');
    expect(render(1)).not.toContain('clip-path');
  });

  it('moves the same diagonal edge in either direction', () => {
    expect(render(.5)).toContain('polygon(0 0, 70% 0, 30% 100%, 0 100%)');
    expect(render(.5, 'right-to-left')).toContain('polygon(100% 0, 100% 100%, 70% 100%, 30% 0)');
  });
});
