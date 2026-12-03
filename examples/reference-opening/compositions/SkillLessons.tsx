import {interpolate, staticFile} from 'remotion';
import {CardEntrance, ChapterHeading, ContentCollapse, PerspectivePanel} from '../../../packages/animations/src';
import {clamp, during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {CaptionsPage, ScriptPage, VoicePage} from '../OpeningScene';
import {MaterialAgent} from './MaterialCollection';
import {AgentOnFloor} from './SkillCollection';
import {SkillFolders, SkillLibraries} from './SkillAdjustment';
import {Sample} from './SkillShowcase';

export const soundChapterStart = 19131;
export const soundDemoStart = 19173;
export const soundToolsStart = 19433;
export const soundAgentDockFrame = 19763;

const absolute = {position: 'absolute', inset: 0} as const;
const mono = 'Consolas, monospace';
const ink = '#292c37';
const teal = '#29908b';
const red = '#c84536';
const paper = '#fafbf5';
const clampEnds = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const pose = {x: 0, y: 0, scale: 1};

const documentSections = [
  {label: 'Workflow', y: 41, rows: [252, 181, 250], highlightAt: 0},
  {label: 'Pitfalls', y: 105, rows: [242, 232, 190], highlightAt: 18986},
  {label: 'Lessons learned', y: 168, rows: [241, 179, 210], highlightAt: 19058},
] as const;

const DocumentLines = ({frame, section}: {frame: number; section: typeof documentSections[number]}) => <>
  <div style={{position: 'absolute', left: 19, top: section.y, font: `700 14px ${mono}`, color: ink}}>## {section.label}</div>
  {section.rows.map((width, index) => {
    const at = section.highlightAt + index * 1.7;
    const marked = section.highlightAt ? during(frame, at, at + 14) : 0;
    return <div key={width} style={{position: 'absolute', left: 19, top: section.y + 22 + index * 12, width,
      height: 5.5, borderRadius: 4, background: '#d8dbd7'}}>
      <div style={{position: 'absolute', left: -2, top: -2, width: (width + 5) * marked, height: 10,
        borderRadius: 4, background: '#dca95178'}}/>
    </div>;
  })}
</>;

const extracts = [
  {at: 19081, width: 144, y: 200, lineY: 46},
  {at: 19090, width: 150, y: 131, lineY: 56},
] as const;

const SkillNotes = ({frame}: {frame: number}) => {
  const folderFade = 1 - during(frame, 18921, 18932);
  const tablet = frame >= 18933;
  const move = during(frame, 18921, 18933);
  const y = interpolate(frame, [18920, 18923, 18926, 18929, 18933], [324, 354, 339, 322, 353], clampEnds);
  return <div data-skill-lessons style={{...absolute, opacity: 1 - during(frame, soundChapterStart, 19140)}}>
    {frame < 18932 && <div style={{...absolute, opacity: folderFade}}>
      <SkillFolders frame={18919}/>
      <SkillLibraries frame={18919}/>
    </div>}
    <CardEntrance data-source-skill-document x={213} y={56} width={323} height={234}
      progress={during(frame, 18921, 18930)} offset={{x: -15, y: 15}} borderRadius={11}
      background={paper} boxShadow="0 12px 21px #3d424722">
      <div style={{position: 'absolute', top: 16, left: 19, color: '#a35042',
        font: `700 12px ${mono}`}}>vox-director / SKILL.md</div>
      {documentSections.map(section => <DocumentLines key={section.label} frame={frame} section={section}/>)}
    </CardEntrance>
    <CardEntrance data-methods-document x={586} y={89} width={170} height={74}
      progress={during(frame, 19088, 19103)} offset={{x: 4, y: 6}} borderRadius={9} background={paper}>
      <div style={{position: 'absolute', left: 13, top: 12, color: '#52957f', font: `700 10px ${mono}`}}>my-methods.md</div>
      {[80, 123, 111].map((width, index) => <div key={width} style={{position: 'absolute', left: 13,
        top: 32 + index * 10, height: 4.5, width, borderRadius: 4, background: '#d8dbd5'}}/>)}
      {extracts.map(({at, lineY}, index) => <div key={at} style={{position: 'absolute', left: 13, top: lineY,
        width: index ? 92 : 78, height: 4, borderRadius: 3, background: '#d5a45b',
        opacity: during(frame, at + 13, at + 17)}}/>)}
    </CardEntrance>
    {extracts.map(({at, width, y: lineY, lineY: target}, index) => {
      const travel = during(frame, at, at + 15);
      const arc = Math.sin(Math.PI * travel) * (index ? 35 : 58);
      return <ContentCollapse key={at} data-note-extract={index} progress={travel}
        from={{x: 240, y: 56 + lineY - arc, scale: 1}} to={{x: 599, y: 89 + target - arc, scale: .6}}
        opacity={during(frame, at, at + 3) * (1 - during(frame, at + 11, at + 16))}>
        <div style={{width, height: 9, borderRadius: 6, background: '#dfad5c'}}/>
      </ContentCollapse>;
    })}
    {tablet
      ? <MaterialAgent time={frame / 30} x={119} y={355} height={91} tablet/>
      : <AgentOnFloor frame={frame} x={mix(308, 119, move)} y={y} shadowOpacity={.5}/>}
  </div>;
};

const chapter = {number: 'CHAPTER 05 / 05', title: '音效', description: '合成，不如找到'};
const projection = {ax: .492, ay: .257, bx: -.435, by: .235};
const audioBlocks = [23, 32, 34, 27, 29, 41, 24];

export const AudioBlocks = ({muted = false}: {muted?: boolean}) => <div style={{height: '100%', display: 'flex',
  alignItems: 'center', justifyContent: 'center', gap: muted ? 21 : 6}}>
  {audioBlocks.map((width, index) => <span key={index} style={{width: muted ? 12 : width,
    height: muted ? 13 : 33, borderRadius: muted ? 2 : 6, background: index % 2 ? ink : red}}/>)}
</div>;

const SoundChapter = ({frame}: {frame: number}) => {
  const enter = during(frame, 19130, 19140);
  return <div data-sound-chapter style={{...absolute, background: '#eef0e8', opacity: enter * (1 - during(frame, 19172, 19176))}}>
    <div style={{...absolute, transform: 'scale(1.18)', transformOrigin: 'top left'}}>
      <ChapterHeading from={chapter} to={chapter} progress={0} x={49} y={114}/>
    </div>
    {[
      <ScriptPage key="script" time={4}/>, <VoicePage key="voice" time={4}/>,
      <CaptionsPage key="text" time={4}/>, <AudioBlocks key="track" muted/>,
    ].map((content, index) => <PerspectivePanel key={content.key} width={318} height={203}
      from={{...projection, x: 541, y: [247, 215, 183, 142][index]}} style={{opacity: .40 + index * .05}}>
      {content}
    </PerspectivePanel>)}
    <PerspectivePanel width={318} height={203}
      from={{...projection, x: 455, y: 101}} to={{...projection, x: 431, y: 84}}
      progress={enter} borderWidth={4} borderColor="#fafbf5" radius={5}>
      <AudioBlocks/>
    </PerspectivePanel>
  </div>;
};

const tabs = [
  {x: 48, width: 168, name: '代码合成', landAt: 19440},
  {x: 224, width: 176, name: '开源工具 · Skill', landAt: 19524},
  {x: 408, width: 192, name: '给 Agent 装上耳朵', landAt: soundAgentDockFrame},
] as const;
const stepTop = 42;
const stepHeight = 39;

export const SoundSteps = ({frame, opacity = 1}: {frame: number; opacity?: number}) => <div data-sound-steps style={{...absolute, zIndex: 1,
  opacity: during(frame, soundDemoStart, 19179) * opacity, pointerEvents: 'none'}}>
  {tabs.map(({x, width, name, landAt}, index) => {
    const complete = during(frame, landAt - 2, landAt);
    const active = index === (frame < 19432 ? 0 : frame < tabs[1].landAt ? 1 : 2);
    const tint = active || complete > 0 ? red : '#929597';
    return <div key={name} data-sound-step={index + 1} style={{position: 'absolute', left: x, top: stepTop, width, height: stepHeight, borderRadius: 10,
      boxSizing: 'border-box', border: `1px solid ${complete > .8 ? '#ffffff00' : tint + '7c'}`,
      background: `rgba(255, 255, 250, ${.92 * complete})`, boxShadow: complete > 0 ? '0 6px 11px #1e24200a' : undefined,
      display: 'flex', alignItems: 'center', gap: 7, paddingLeft: 9, color: ink, fontSize: 12.3, fontWeight: 800}}>
      <span style={{boxSizing: 'border-box', display: 'grid', placeItems: 'center', width: 20, height: 20, borderRadius: '50%',
        border: `1px solid ${tint}`, background: complete > .5 ? red : undefined, color: complete > .5 ? '#fff' : tint}}>{index + 1}</span>
      <span style={{opacity: complete}}>{name}</span>
    </div>;
  })}
</div>;

const code = ['const ding = (t) ⇒', 'sin(2π · 1760 · t) · e^(-9t)', "write('ding.wav', ding)"];
const wave = Array.from({length: 148}, (_, index) => {
  const distance = index % 37;
  const y = 12 + 10 * Math.sin(index * 1.76) * Math.exp(-distance / 9);
  return `${index * 1.69},${y.toFixed(2)}`;
}).join(' ');

const recordingAsset = (name: string) => staticFile(`skill-lessons/${name}`);

export const returnToSoundStep = (
  frame: number,
  start: number,
  step: 1 | 2 | 3,
  {x, y, width, height}: {x: number; y: number; width: number; height: number},
) => {
  const tab = tabs[step - 1];
  const arriveAt = tab.landAt - 1;
  const progress = clamp((frame - start) / (arriveAt - start)) ** 2.1;
  const scale = Math.min((tab.width - 18) / width, (stepHeight - 8) / height);
  return {
    progress,
    to: {
      x: tab.x + tab.width / 2 - (x + width / 2) * scale,
      y: stepTop + stepHeight / 2 - (y + height / 2) * scale,
      scale,
    },
    opacity: (1 - .60 * during(progress, .46, 1)) * (1 - during(frame, arriveAt, tab.landAt)),
  };
};

const SynthDemo = ({frame}: {frame: number}) => {
  const returning = returnToSoundStep(frame, 19428, 1, {x: 48, y: 107, width: 704, height: 269});
  return <ContentCollapse data-synth-demo from={pose} {...returning}>
    <div style={{position: 'absolute', left: 48, top: 107, color: ink, opacity: during(frame, 19173, 19181)}}>
      <div style={{font: `700 10px ${mono}`, letterSpacing: 1.5, color: teal}}>05 · 音效</div>
      <div style={{fontSize: 30, fontWeight: 900, lineHeight: '42px'}}>上期的「雷霆音效」</div>
      <div style={{marginTop: 6, color: '#888c9a', fontSize: 18, fontWeight: 700, opacity: during(frame, 19178, 19185)}}>
        是 Opus 用代码合成的
      </div>
    </div>
    {frame >= 19215 && <CardEntrance data-synth-recording x={375} y={120} width={377} height={212}
      progress={during(frame, 19214, 19222)} offset={{x: 0, y: 6}} borderRadius={12} background={ink}>
      <div style={{position: 'absolute', inset: 7, overflow: 'hidden', borderRadius: 6}}>
        <Sample name="synth" frame={frame} range={[19222, 19429]} resolveAsset={recordingAsset}/>
      </div>
    </CardEntrance>}
    {frame >= 19282 && <CardEntrance data-ding-code x={48} y={258} width={277} height={109}
      progress={during(frame, 19282, 19291)} offset={{x: -5, y: 6}} borderRadius={11}
      background="linear-gradient(130deg,#343842,#191d26)">
      <div style={{padding: '11px 13px', color: '#f6f6f1', font: `11px/17px ${mono}`}}>
        {code.map((text, index) => <div key={text} style={{opacity: during(frame, 19285 + index * 6, 19292 + index * 6)}}>{text}</div>)}
        <svg width={250} height={24} viewBox="0 0 250 24" aria-hidden="true" style={{display: 'block', marginTop: 4,
          clipPath: `inset(0 ${100 * (1 - during(frame, 19305, 19323))}% 0 0)`}}>
          <polyline points={wave} fill="none" stroke="#339a9e" strokeWidth="1.1"/>
        </svg>
      </div>
    </CardEntrance>}
    {frame >= 19324 && <CardEntrance x={374} y={346} width={164} height={30} progress={during(frame, 19324, 19334)}
      offset={{x: 0, y: 6}} borderRadius={16} background="#c5414c" boxShadow="0 4px 8px #b93b4c46">
      <div style={{color: '#fffdf7', textAlign: 'center', fontSize: 12, fontWeight: 800, lineHeight: '30px'}}>叮叮当当，真的很烦躁</div>
    </CardEntrance>}
  </ContentCollapse>;
};

const toolTags = ['开源音效工具', '音效 Skill', 'AI 生成音效'];

const SoundTools = ({frame}: {frame: number}) => {
  const returning = returnToSoundStep(frame, 19513, 2, {x: 47, y: 116, width: 633, height: 328});
  return <ContentCollapse data-sound-tools from={pose} {...returning}
    opacity={during(frame, soundToolsStart, 19441) * returning.opacity}>
    <div style={{position: 'absolute', left: 47, top: 116, color: ink}}>
      <div style={{color: '#828693', fontSize: 16, fontWeight: 750}}>这段时间也测试了</div>
      <div style={{fontSize: 27, fontWeight: 900, lineHeight: '38px'}}>开源音效工具和 Skill</div>
    </div>
    <CardEntrance data-tools-recording x={47} y={191} width={505} height={253}
      progress={during(frame, 19433, 19443)} offset={{x: 0, y: 12}} borderRadius={11} background="#080909">
      <div style={{position: 'absolute', inset: '4px 23px 12px 24px', overflow: 'hidden', borderRadius: 8}}>
        <Sample name="tools" frame={frame} range={[19442, 19514]} resolveAsset={recordingAsset}/>
      </div>
    </CardEntrance>
    {toolTags.map((tag, index) => <CardEntrance key={tag} x={584} y={195 + index * 34} width={96} height={27}
      progress={during(frame, 19438 + index * 5, 19445 + index * 5)} offset={{x: 6, y: 3}}
      borderRadius={16} background="#fdfef9" boxShadow="none"
      style={{border: '1px solid #b9dada', boxSizing: 'border-box'}}>
      <div style={{color: teal, paddingLeft: 9, fontSize: 12, fontWeight: 850, lineHeight: '25px'}}>{tag}</div>
    </CardEntrance>)}
  </ContentCollapse>;
};

export const SkillLessonsStage = ({frame}: {frame: number}) => <>
  {frame < 19140 && <SkillNotes frame={frame}/>}
  {frame >= soundChapterStart && frame < 19176 && <SoundChapter frame={frame}/>}
  {frame >= soundDemoStart && <SoundSteps frame={frame}/>}
  {frame >= soundDemoStart && frame < tabs[0].landAt && <SynthDemo frame={frame}/>}
  {frame >= soundToolsStart && frame < tabs[1].landAt && <SoundTools frame={frame}/>}
</>;
