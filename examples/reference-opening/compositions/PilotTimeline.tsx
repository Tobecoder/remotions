import {Img, staticFile} from 'remotion';
import {FilmstripProgress} from '../../../packages/animations/src';
import {clamp, during} from '../../../packages/animations/src/reference-opening/motion';

const tiles = Array.from({length: 22}, (_, index) => String(index).padStart(2, '0'));
const pilotFraction = .092;

const timelineState = (frame: number) => {
  if (frame < 13922) {
    const progress = clamp((frame - 13634) / 118);
    return {progress, invested: progress, scroll: 1638 * progress};
  }
  if (frame < 14195) {
    const completion = clamp((frame - 14146) / 46);
    const progress = pilotFraction + (1 - pilotFraction) * completion;
    const invested = frame < 13939 ? 0 : Math.max(2 / tiles.length, clamp((frame - 14146) / 36));
    return {progress, invested, scroll: 0};
  }
  const progress = frame < 14318 ? clamp((frame - 14203) / 80) : clamp((frame - 14329) / 266);
  return {progress, invested: progress, scroll: 1638 * progress};
};

export const PilotTimeline = ({frame}: {frame: number}) => {
  const {progress, invested, scroll} = timelineState(frame);
  const checked = frame >= 14154 && frame < 14195;
  const backtrack = during(frame, 14298, 14320);
  const stripOpacity = frame < 14320 ? 1 - during(frame, 14313, 14320) : during(frame, 14324, 14333);
  const ready = Math.ceil(tiles.length * invested);
  const items = tiles.map((id, index) => ({
    id,
    content: index < ready
      ? <Img src={staticFile(`pilot/tile-${id}.jpg`)} alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
      : undefined,
    checked: checked && index < ready ? during(frame, 14152 + index * 1.3, 14158 + index * 1.3) : undefined,
  }));
  return <FilmstripProgress items={items} progress={progress} firstTime="00:00" lastTime="16:00" scroll={scroll}
    color={frame >= 14329 ? '#c84751' : '#d64731'} placeholderOpacity={1 - .82 * during(frame, 13945, 13970) * (1 - during(frame, 14129, 14147))}
    style={{opacity: during(frame, 13575, 13587)}} stripStyle={{
      opacity: stripOpacity,
      transform: frame < 14320 ? `translateY(${29 * backtrack}px) rotate(${17 * backtrack}deg) scale(${1 - .29 * backtrack})` : undefined,
    }}/>
};
