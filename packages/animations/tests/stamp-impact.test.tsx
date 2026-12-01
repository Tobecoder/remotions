/** @vitest-environment jsdom */
import {renderToStaticMarkup} from 'react-dom/server';
import {expect, it} from 'vitest';
import {StampImpact} from '../src';

it('presses past its resting scale, rebounds, and preserves the replacement label',()=>{
  const render=(progress:number)=>new DOMParser().parseFromString(renderToStaticMarkup(
    <StampImpact progress={progress} x={210} color="#227755" rotation={-12}>已验收</StampImpact>,
  ),'text/html').querySelector<HTMLElement>('[data-stamp-impact]')!;
  expect(render(0).style.transform).toBe('rotate(-12deg) scale(2)');
  expect(render(.5).style.transform).toBe('rotate(-12deg) scale(0.84)');
  expect(render(1).style.transform).toBe('rotate(-12deg) scale(1)');
  expect(render(1).style.left).toBe('210px');
  expect(render(1).textContent).toBe('已验收');
});
