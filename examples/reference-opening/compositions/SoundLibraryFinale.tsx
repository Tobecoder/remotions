import {Img, staticFile} from 'remotion';
import {CardEntrance, FileIntoContainer, PerspectivePanel} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {MaterialsPage, ScriptPage, VoicePage} from '../OpeningScene';
import {AudioBlocks} from './SkillLessons';
import {SearchEvidence} from './SoundPlatforms';

export const shareWallStart = 21747;
export const finalDeckStart = 21933;
const absolute = {position: 'absolute', inset: 0} as const;
const ink = '#292c37';
const muted = '#858997';
const teal = '#218f94';
const paper = '#fafbf5';
const mono = 'Consolas, monospace';

const tagData = [
  {name: 'whoosh', at: 21275}, {name: 'camera', at: 21290}, {name: 'paper', at: 21291},
  {name: 'notify', at: 21285}, {name: 'swoosh', at: 21281}, {name: 'riser', at: 21282},
  {name: 'typing', at: 21283}, {name: 'ding', at: 21279}, {name: 'click', at: 21273}, {name: 'pop', at: 21274},
] as const;
const tagPosition = (frame: number, index: number, width: number) => {
  const angle = Math.PI / 2 - index * 2 * Math.PI / tagData.length + .96 * during(frame, 21305, 21395);
  const radius = 1 - .64 * during(frame, 21391, 21403);
  return {x: 172 + Math.cos(angle) * 123 * radius - width / 2, y: 266 + Math.sin(angle) * 71 * radius - 10, width};
};

const Folder = ({frame}: {frame: number}) => {
  const appear = during(frame, 21369, 21378);
  const folderTop = 233;
  return <div data-personal-sound-folder style={absolute}>
    <svg width={104} height={80} viewBox="0 0 104 80" aria-hidden="true"
      style={{position: 'absolute', left: 122, top: folderTop, opacity: appear}}>
      <path fill="#48b6b8" d="M1 72V8C1 3 4 1 8 1H36c5 0 7 3 10 8h50c4 0 7 3 7 7v56Z"/>
    </svg>
    {tagData.map(({name, at}, index) => {
      if (frame < at) return null;
      const width = name.length * 6.1 + 16;
      const fileAt = 21396 + index * 1.05;
      const from = tagPosition(Math.min(frame, fileAt), index, width);
      const enter = during(frame, at, at + 8);
      return <FileIntoContainer data-sound-tag={name} key={name} from={from} to={{x: 174, y: 259}}
        liftHeight={23} progress={(frame - fileAt) / 10}>
        <div style={{width, height: 21, borderRadius: 12, textAlign: 'center', color: teal, background: paper,
          font: `800 11px/21px ${mono}`, opacity: enter, transform: `translateY(${mix(7, 0, enter)}px) scale(${mix(.61, 1, enter)})`,
          boxShadow: '0 4px 9px #343e4613'}}>{name}</div>
      </FileIntoContainer>;
    })}
    <div style={{position: 'absolute', left: 123, top: folderTop + 18, width: 101, height: 60,
      borderRadius: 5, background: '#60c9c9', opacity: appear}}/>
    <div style={{position: 'absolute', left: 105, width: 138, top: 320, textAlign: 'center', color: ink,
      fontSize: 13, fontWeight: 900, opacity: appear}}>我的音效库/</div>
    <div style={{position: 'absolute', left: 51, width: 246, top: 379, textAlign: 'center', color: muted,
      fontSize: 10, opacity: during(frame, 21335, 21345)}}>常用的来来回回就那么些</div>
  </div>;
};

const entries = [
  ['whoosh-soft.wav', '转场 · 轻', '卡片切换'],
  ['pop-bubble.wav', '出现 · 弹', '元素弹出'],
  ['click-ui.wav', '点击 · 短', '光标点击'],
  ['typing-loop.wav', '打字 · 循环', '提示词输入'],
  ['riser-short.wav', '上升 · 紧张', '章节开场'],
] as const;
const benefits = [
  {label: '做视频时，优先从自己的库里挑', x: 375, y: 317, width: 181, at: 21496, color: '#168f94'},
  {label: '不用每次重新找 · 从头生成', x: 561, y: 317, width: 148, at: 21602, color: null},
  {label: '更可控 · 成本更低', x: 375, y: 348, width: 126, at: 21686, color: '#38966c'},
] as const;

const SoundIndex = ({frame}: {frame: number}) => {
  const selected = during(frame, 21503, 21513);
  return <div data-personal-sound-index style={absolute}>
    <CardEntrance x={375} y={124} width={378} height={193} progress={during(frame, 21431, 21441)}
      offset={{x: 7, y: 6}} borderRadius={12} background={paper} boxShadow="0 12px 20px #29313c26">
      <div style={{display: 'flex', alignItems: 'center', height: 25, gap: 6, padding: '0 12px',
        color: muted, fontSize: 9.5, fontWeight: 800}}>
        <span style={{borderRadius: 4, color: '#fff', background: ink, padding: '1px 4px', font: `700 10px ${mono}`}}>&gt;_</span>
        Agent 整理标注 · sfx-index
      </div>
      {entries.map(([file, tags, use], index) => {
        const at = 21441 + index * 6;
        const emphasis = index === 0 || index === entries.length - 1 ? selected : 0;
        return <div key={file} data-sound-index-row={file} style={{height: 33.6, display: 'grid', alignItems: 'center',
          gridTemplateColumns: '125px 118px 1fr', padding: '0 12px', boxSizing: 'border-box', borderTop: '1px solid #dbded8',
          opacity: during(frame, at, at + 8), background: `rgba(115,189,205,${.14 * emphasis})`,
          boxShadow: `inset 2.5px 0 rgba(33,157,162,${emphasis})`, color: ink, fontSize: 10}}>
          <span style={{fontFamily: mono}}>{file}</span>
          <b style={{color: teal, fontWeight: 850}}>{tags}</b>
          <span>{use}</span>
        </div>;
      })}
    </CardEntrance>
    {benefits.map(({label, x, y, width, at, color}) => <CardEntrance key={label} x={x} y={y} width={width} height={25}
      progress={during(frame, at, at + 7)} fromScale={.83} offset={{x: 0, y: 8}} borderRadius={14}
      background={color ?? paper} boxShadow={color ? `0 5px 10px ${color}50` : '0 4px 8px #30313b1a'}
      style={{border: color ? undefined : '1px solid #b9bec1', boxSizing: 'border-box'}}>
      <div style={{color: color ? '#fffefa' : ink, fontSize: 11.4, fontWeight: 850, lineHeight: '24px', textAlign: 'center'}}>{label}</div>
    </CardEntrance>)}
  </div>;
};

const LibrarySetup = ({frame}: {frame: number}) => <div data-sound-library-setup style={{...absolute,
  opacity: 1 - during(frame, shareWallStart, 21756)}}>
  <div style={{position: 'absolute', left: 47, top: 100, color: ink, opacity: during(frame, 21172, 21177), fontWeight: 900}}>
    <div style={{fontSize: 16, color: muted}}>所以我建议</div>
    <div style={{fontSize: 27, lineHeight: '33px'}}>搭建一个</div>
    <div style={{fontSize: 27, lineHeight: '33px', opacity: during(frame, 21176, 21182)}}>自己常用的音效库</div>
  </div>
  {frame >= 21273 && <Folder frame={frame}/>}
  {frame >= 21431 && <SoundIndex frame={frame}/>}
</div>;

const shareCards = [
  {left: 358, top: 95, turn: 2.1, at: 21761},
  {left: 463, top: 112, turn: 1.8, at: 21763},
  {left: 568, top: 95, turn: 2.4, at: 21766},
  {left: 673, top: 112, turn: 1.8, at: 21769},
  {left: 358, top: 247, turn: .7, at: 21771},
  {left: 463, top: 264, turn: 2.1, at: 21774},
  {left: 568, top: 247, turn: 2.6, at: 21777},
] as const;

const EditorShares = ({frame}: {frame: number}) => <div data-editor-sound-shares style={{...absolute,
  opacity: 1 - during(frame, finalDeckStart, 21942)}}>
  <div style={{position: 'absolute', left: 46, top: 98, color: ink, opacity: during(frame, 21754, 21761),
    fontWeight: 900}}>
    <div style={{fontSize: 17, color: muted}}>另外</div>
    <div style={{fontSize: 27, lineHeight: '36px'}}>剪辑师们分享的音效清单</div>
  </div>
  {shareCards.map(({left, top, turn, at}, index) => <CardEntrance key={at} data-editor-sound-cover={index + 1}
    x={left} y={top} width={96} height={131} progress={during(frame, at, at + 8)}
    offset={{x: 1, y: 12}} rotation={turn} fromScale={.88} borderRadius={5} background="#fffdf9"
    boxShadow="0 7px 13px #28313d35" style={{border: '2px solid #fffef8', boxSizing: 'border-box'}}>
    <Img src={staticFile(`sound-library-finale/cover-${index + 1}.jpg`)} alt="" style={{
      width: '100%', height: '100%', objectFit: 'cover', display: 'block'}}/>
  </CardEntrance>)}
  <CardEntrance x={45} y={208} width={154} height={29} progress={during(frame, 21862, 21869)}
    offset={{x: 0, y: 7}} fromScale={.88} borderRadius={16} background="#1a9ba0" boxShadow="0 5px 9px #1c93944f">
    <div style={{color: '#fffef5', textAlign: 'center', lineHeight: '29px', fontSize: 12, fontWeight: 900}}>翻一翻，就能搜刮一批</div>
  </CardEntrance>
</div>;

const WorkflowPage = () => <div style={{...absolute, background: 'linear-gradient(125deg,#fffef8,#f1e8d6)'}}>
  <svg width="318" height="203" viewBox="0 0 318 203" aria-hidden="true">
    <path d="M28 127H290M28 119H245" stroke="#878687" strokeWidth=".85"/>
    {[33, 78, 115, 169, 209, 250].map((x, i) => <rect key={x} x={x} y={118} width={12} height={10} rx={1.7}
      fill={i % 2 ? '#30313a' : '#cf5847'}/>)}
  </svg>
</div>;

const layers = [
  {name: '音效', at: 21953, content: <AudioBlocks/>},
  {name: '制作视频和 Skill', at: 21949, content: <WorkflowPage/>},
  {name: '旁白和 SRT', at: 21944, content: <VoicePage time={1.1}/>},
  {name: '素材', at: 21941, content: <div style={{height: '100%', filter: 'saturate(.18)'}}>
    <MaterialsPage time={1.2}/>
  </div>},
  {name: '脚本', at: 21938, content: <ScriptPage time={1.1}/>},
] as const;
const panel = {x: 473.5, y: 107, ax: .493, ay: .252, bx: -.414, by: .228};
const layerGap = 35.5;

const ClosingDeck = ({frame}: {frame: number}) => <div data-reference-finale style={absolute}>
  <div style={{position: 'absolute', left: 53, top: 140, color: ink, fontWeight: 900}}>
    <div style={{font: `800 10px ${mono}`, letterSpacing: 2.1, color: '#bd4b3b', opacity: during(frame, 21941, 21947)}}>
      REMOTION 教程 · 第二期
    </div>
    {['一条讲解视频的', '制作全流程拆解'].map((line, index) => <div key={line}
      style={{fontSize: 34, lineHeight: '41px', opacity: during(frame, 21939 + index * 4, 21946 + index * 4)}}>
      {line}
    </div>)}
    <div style={{fontSize: 14.5, marginTop: 15, color: muted, opacity: during(frame, 21949, 21958)}}>
      依旧很啰嗦的分享，就先到这里
    </div>
  </div>
  {layers.map(({name, at, content}, index) => {
    const y = panel.y + index * layerGap;
    const enter = during(frame, at, at + 6);
    return <PerspectivePanel key={name} width={318} height={203}
      from={{...panel, y: y + 18}} to={{...panel, y}} progress={enter}
      radius={4} borderWidth={5} borderColor="#fffefa" style={{opacity: enter, zIndex: 5 - index}}>
      {content}
    </PerspectivePanel>;
  })}
  <svg width={800} height={450} aria-hidden="true" style={{...absolute, zIndex: 6}}>
    {layers.map(({name}, index) => {
      const labelY = 188 + index * layerGap;
      const at = 21965 + index * 1.7;
      const enter = during(frame, at, at + 10);
      return <g key={name} data-finale-layer-label={name} opacity={enter}>
        <circle cx={636} cy={labelY} r={1.6} fill="#40424c"/>
        <line x1={639} y1={labelY} x2={mix(639, 651, enter)} y2={labelY} stroke="#999c9f" strokeWidth={.8} strokeDasharray="1 2"/>
        <text x={654} y={labelY + 7} fill={muted} fontSize={9} fontFamily={mono}>0{5 - index}</text>
        <text x={669} y={labelY + 7} fill={ink} fontSize={15} fontWeight={850}>{name}</text>
      </g>;
    })}
  </svg>
</div>;

export const SoundLibraryFinaleStage = ({frame}: {frame: number}) => <>
  {frame < 21176 && <div style={{...absolute, opacity: 1 - during(frame, 21165, 21176)}}>
    <SearchEvidence frame={21165}/>
  </div>}
  {frame < 21756 && <LibrarySetup frame={frame}/>}
  {frame >= shareWallStart && frame < 21942 && <EditorShares frame={frame}/>}
  {frame >= finalDeckStart && <ClosingDeck frame={frame}/>}
</>;
