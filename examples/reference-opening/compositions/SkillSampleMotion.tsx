import {Img, staticFile} from 'remotion';
import {CardEntrance, ContentCollapse} from '../../../packages/animations/src';
import {clamp, during} from '../../../packages/animations/src/reference-opening/motion';

const arc = [
  {x: 64, y: 179, tilt: 5, fromX: 145, falling: 12900, spin: 22},
  {x: 90, y: 142, tilt: -7, fromX: 169, falling: 12903, spin: 19},
  {x: 130, y: 108, tilt: 5, fromX: 187, falling: 12906, spin: 33},
  {x: 180, y: 91, tilt: 0, fromX: 203, falling: 12909, spin: -16},
  {x: 231, y: 90, tilt: 4, fromX: 211, falling: 12912, spin: -39},
  {x: 275, y: 113, tilt: 1, fromX: 223, falling: 12915, spin: 43},
  {x: 312, y: 148, tilt: 8, fromX: 259, falling: 12917.3, spin: 42},
  {x: 333, y: 195, tilt: 6, fromX: 267, falling: 12919, spin: 36},
];
const cardWidth = 73;
const cardHeight = 45;
const artwork = ['脚本', '配音', 'SRT', '素材'];
const orbit = [
  {angle: 2.9, radius: 244, height: 146, spin: -.9},
  {angle: 4.0, radius: 234, height: 167, spin: 1.3},
  {angle: 1.95, radius: 218, height: 175, spin: -2.1},
  {angle: 4.6, radius: 242, height: 188, spin: 1.6},
  {angle: 2.59, radius: 265, height: 148, spin: -1.7},
  {angle: 5.75, radius: 265, height: 161, spin: 1.1},
  {angle: 3.44, radius: 258, height: 165, spin: -1.9},
  {angle: 1.2, radius: 224, height: 159, spin: 1.8},
  {angle: .27, radius: 241, height: 154, spin: -2.0},
  {angle: 5.28, radius: 253, height: 147, spin: 1.5},
  {angle: 2.34, radius: 201, height: 181, spin: -.9},
  {angle: .84, radius: 232, height: 184, spin: 2.3},
];

const ExampleArtwork = ({index}: {index: number}) => <Img
  src={staticFile(`skill-design/sample-${index}.jpg`)} alt="" style={{width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>;

export const SkillSampleArc = ({frame}: {frame: number}) => <div data-skill-sample-arc style={{position: 'absolute', inset: 0}}>
  {arc.map(({x, y, tilt, fromX, falling, spin}, index) => {
    const appearing = 12686 + 4 * index;
    if (frame < appearing || frame >= falling + 15) return null;
    const entry = 1 - (1 - clamp((frame - appearing) / 10)) ** 2.6;
    const sway = Math.sin((frame - 12712) / 9 + index * .62) * 3.1 * entry;
    const fall = clamp((frame - falling) / 15);
    const top = y - cardHeight / 2 + sway;
    const left = x - cardWidth / 2;
    return <ContentCollapse key={index} data-skill-arc-card={index} progress={fall ** 2}
      from={{x: left, y: top, scale: 1}} to={{x: left + (index - 3) * 11, y: top + 514, scale: 1}}>
      <CardEntrance progress={entry} x={0} y={0} width={cardWidth} height={cardHeight} fromScale={.08}
        offset={{x: fromX - x, y: 202 - y}} rotation={tilt + spin * fall}
        borderRadius={4.3} boxShadow="0 4px 8px #20252c17" style={{opacity: during(frame, appearing, appearing + 2)}}>
        <ExampleArtwork index={index}/>
      </CardEntrance>
    </ContentCollapse>;
  })}
</div>;

export const RemotionBadge = ({frame}: {frame: number}) => <CardEntrance data-skill-remotion-badge
  progress={during(frame, 12899, 12910)} x={104.7} y={179} width={63} height={63} fromScale={.45}
  borderRadius={15} offset={{x: 0, y: 16}} background="#fdfefa" boxShadow="0 9px 15px #30353f1a"
  style={{opacity: during(frame, 12899, 12910) * (1 - during(frame, 13262, 13272))}}>
  <svg viewBox="0 0 63 63" role="img" aria-label="Remotion">
    <path fill="#d8e7f3" d="M15 23c1-11 7-15 18-11 8 3 18 10 18 19s-13 17-22 20c-14 4-18-2-17-15 0-4 1-9 3-13Z"/>
    <path fill="#b9d8f1" d="M20 25c2-10 5-13 15-9 8 4 14 8 14 15 0 9-17 16-23 17-8 2-10-6-9-13Z"/>
    <path fill="#168bd9" d="M22 24c3-6 7-5 13-2 6 3 9 6 9 9 0 7-10 11-17 13-6 2-8-2-7-9 0-5 1-8 2-11Z"/>
  </svg>
</CardEntrance>;

export const SkillSampleOrbit = ({frame}: {frame: number}) => <div data-skill-sample-orbit style={{position: 'absolute', inset: 0}}>
  {orbit.map(({angle, radius, height, spin}, index) => {
    const start = 13124 + index % 4 * 2;
    const end = 13247 + index % 5 * 2;
    if (frame < start || frame >= end + 5) return null;
    const elapsed = frame - start;
    const strength = during(frame, start, start + 11) * (1 - during(frame, end - 4, end + 5));
    const heading = angle + elapsed * (.059 + index % 3 * .004);
    const scale = (.68 + .32 * Math.sin(heading + (index % 2) * .7)) * strength;
    const isMaterial = index >= arc.length;
    const w = (isMaterial ? 73 : 80) * scale;
    const h = (isMaterial ? 94 : 50) * scale;
    const x = 534 + Math.cos(heading) * (radius + 13 * Math.sin(elapsed / 6 + index));
    const y = 182 + Math.sin(heading) * height + 11 * Math.sin(elapsed / 8 + index);
    return <CardEntrance key={index} data-skill-flying-card={index} progress={1} x={x - w / 2} y={y - h / 2} width={w} height={h}
      rotation={heading * 18 + elapsed * spin} borderRadius={isMaterial ? 5 : 3.5} boxShadow="0 3px 9px #272c3826"
      style={{opacity: strength}}>
      {isMaterial ? <div style={{height: '100%', padding: '7%', boxSizing: 'border-box', textAlign: 'center', color: '#2c303c', background: '#fdfcfd', fontSize: w * .12, fontWeight: 800}}>
        <Img src={staticFile(`textures/preparation-${index - arc.length}.jpg`)} alt="" style={{width: '100%', height: '78%', display: 'block', objectFit: 'contain'}}/>
        {artwork[index - arc.length]}
      </div> : <ExampleArtwork index={index}/>}
    </CardEntrance>;
  })}
</div>;
