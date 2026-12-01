/** @vitest-environment jsdom */
import {renderToStaticMarkup} from 'react-dom/server';
import {expect, it} from 'vitest';
import {FilmstripProgress} from '../src';

it('renders user-supplied tiles, time labels and checks independently of the progress rail', () => {
  const render = (progress: number, checked: number) => new DOMParser().parseFromString(renderToStaticMarkup(
    <FilmstripProgress firstTime="01:00" lastTime="02:15" progress={progress} scroll={35}
      items={[{id: 'existing', content: <span>画面 A</span>, checked}, {id: 'pending'}]} />,
  ), 'text/html');
  const forward = render(.6, .75);
  const reset = render(-.3, 0);
  expect(forward.body.textContent).toBe('画面 A01:0002:15');
  expect(forward.querySelectorAll('[data-filmstrip-item]')).toHaveLength(2);
  expect(forward.querySelector<HTMLElement>('[data-filmstrip-fill]')?.style.width).toBe('60%');
  expect(forward.querySelector('[data-filmstrip-check]')?.getAttribute('style')).toContain('scale(0.75)');
  expect(forward.querySelector<HTMLElement>('[data-filmstrip-row] > div')?.style.transform).toBe('translateX(-35px)');
  expect(reset.querySelector<HTMLElement>('[data-filmstrip-fill]')?.style.width).toBe('0%');
  expect(reset.querySelector('[data-filmstrip-check]')).toBeNull();
});
