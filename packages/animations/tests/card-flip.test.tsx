import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it} from 'vitest';
import {CardFlip} from '../src';

const render = (progress: number, direction?: 'left' | 'right') =>
  renderToStaticMarkup(<CardFlip front="前面内容" back="背面内容" progress={progress} direction={direction}/>);

describe('card flip', () => {
  it('keeps one readable face mounted, changing sides at the edge', () => {
    expect(render(-1)).toContain('data-card-flip="front"');
    expect(render(.49)).toContain('前面内容');
    expect(render(.49)).not.toContain('背面内容');
    expect(render(.5)).toContain('rotateY(-90deg)');
    expect(render(.5)).toContain('背面内容');
    expect(render(.5)).not.toContain('前面内容');
    expect(render(2)).toContain('rotateY(0deg)');
  });

  it('reverses the rotation when the direction changes', () => {
    expect(render(.25)).toContain('rotateY(45deg)');
    expect(render(.25, 'right')).toContain('rotateY(-45deg)');
    expect(render(.75, 'right')).toContain('rotateY(45deg)');
  });
});
