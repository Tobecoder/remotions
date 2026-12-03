import {CardEntrance, CardFlip, ContentCollapse} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {returnToSoundStep, soundAgentDockFrame, SoundSteps} from './SkillLessons';

export const soundVerdictStart = 19758;
export const soundDecisionStart = 19908;
const absolute = {position: 'absolute', inset: 0} as const;
const ink = '#292c37';
const muted = '#868a98';
const teal = '#20999d';
const paper = '#fafbf5';
const mono = 'Consolas, monospace';

const Evaluation = ({frame}: {frame: number}) => {
  const round = Math.floor(mix(1, 9, during(frame, 19709, 19755)));
  return <CardEntrance data-sound-evaluation x={493} y={207} width={262} height={90}
    progress={during(frame, 19698, 19710)} offset={{x: 5, y: 12}} borderRadius={13}
    background={paper} boxShadow="0 10px 18px #272b3522">
    <div style={{position: 'absolute', top: 13, left: 14, fontSize: 14, fontWeight: 900, color: ink}}>合成 → 听 → 打分</div>
    <div style={{position: 'absolute', top: 16, right: 14, color: muted, font: `12px ${mono}`}}>第 {round} 轮</div>
    {['时间', 'Token'].map((label, index) => <div key={label} style={{position: 'absolute', left: 14, top: 41 + index * 23,
      width: 235, display: 'flex', alignItems: 'center', color: '#4d505c', fontSize: 10.5}}>
      <span style={{width: 41}}>{label}</span>
      <div style={{width: 194, height: 6.5, borderRadius: 5, background: '#e6e8e2', overflow: 'hidden'}}>
        <div data-evaluation-fill={label} style={{width: `${round * (index ? 1.27 : 1.7)}%`, height: '100%',
          background: 'linear-gradient(90deg,#bf4f44,#d66368)', opacity: during(frame, 19719 + index * 3, 19725 + index * 3)}}/>
      </div>
    </div>)}
  </CardEntrance>;
};

const ears = [
  {name: 'CLAP', from: 34, to: 134, at: 19554},
  {name: 'AST', from: 437, to: 336, at: 19562},
] as const;

const AgentHearing = ({frame}: {frame: number}) => {
  const attach = during(frame, 19642, 19655);
  const border = during(frame, 19661, 19669);
  const returning = returnToSoundStep(frame, 19753, 3, {x: 46, y: 115, width: 709, height: 228});
  return <ContentCollapse data-agent-hearing {...returning}>
    <div style={{position: 'absolute', left: 46, top: 115, color: ink, opacity: during(frame, 19528, 19537)}}>
      <div style={{fontSize: 16, fontWeight: 800, color: muted}}>甚至部署了音频理解模型</div>
      <div style={{fontSize: 28, lineHeight: '39px', fontWeight: 900}}>给 Agent 装上「耳朵」</div>
    </div>
    {ears.map(({name, from, to, at}) => <CardEntrance key={name} data-audio-ear={name} x={mix(from, to, attach)} y={249}
      width={61} height={69} progress={during(frame, at, at + 10)} offset={{x: 0, y: 4}}
      borderRadius={15} background={paper} boxShadow="0 8px 13px #2a2d4020"
      style={{boxSizing: 'border-box', border: `1.25px solid rgba(29,151,156,${border})`}}>
      <div style={{height: '100%', display: 'grid', placeItems: 'center', font: `800 13px ${mono}`, color: ink}}>{name}</div>
    </CardEntrance>)}
    <CardEntrance data-audio-agent x={194} y={224} width={143} height={118} progress={during(frame, 19525, 19535)}
      offset={{x: 0, y: 0}} borderRadius={35} background="linear-gradient(146deg,#333741,#23262f)" boxShadow="0 9px 15px #2b2f482a">
      {[38, 87].map(x => <div key={x} style={{position: 'absolute', left: x, top: 42, width: 17, height: 23,
        borderRadius: 10, background: '#93afed'}}/>)}
    </CardEntrance>
    {frame >= 19698 && <Evaluation frame={frame}/>}
  </ContentCollapse>;
};

const Verdict = ({frame}: {frame: number}) => <div data-sound-verdict style={{position: 'absolute', left: 130, right: 130, top: 189,
  textAlign: 'center', opacity: during(frame, 19764, 19773) * (1 - during(frame, 19910, 19917))}}>
  <div style={{fontSize: 16, color: muted, fontWeight: 750, transform: `translateY(${mix(5, 0, during(frame, 19764, 19770))}px)`}}>
    一通操作下来，时间和 token 消耗都不小
  </div>
  <div style={{marginTop: 2, color: ink, fontSize: 40, lineHeight: '54px', fontWeight: 900,
    opacity: during(frame, 19767, 19776)}}>实际效果<span style={{color: '#c34553'}}>很一般</span></div>
  <div role="img" aria-label="两颗星，共五颗星" style={{display: 'flex', justifyContent: 'center', gap: 7, marginTop: 13}}>
    {[0, 1, 2, 3, 4].map(index => {
      const appear = during(frame, 19856 + index * 1.4, 19864 + index * 1.4);
      return <svg key={index} aria-hidden="true" width={17} height={17} viewBox="0 0 24 24"
        style={{opacity: appear, transform: `scale(${mix(.60, 1, appear)})`}}>
        <path fill={index < 2 ? '#d4a53d' : '#d8dbd5'} d="m12 1.5 3.08 6.23 6.88 1-4.98 4.86 1.18 6.85L12 17.2l-6.16 3.24 1.18-6.85-4.98-4.86 6.88-1L12 1.5z"/>
      </svg>;
    })}
  </div>
</div>;

const DecisionFace = ({lead, word, detail, dark = false}: {lead: string; word: string; detail: string; dark?: boolean}) =>
  <div style={{...absolute, borderRadius: 14, background: dark ? ink : paper, color: dark ? '#fffefa' : ink, textAlign: 'center',
    boxShadow: '0 11px 19px #272b3430', fontWeight: 800}}>
    <div style={{position: 'absolute', top: 24, left: 0, right: 0, color: dark ? '#b8bec6' : muted, fontSize: 13}}>{lead}</div>
    <div style={{position: 'absolute', top: 54, left: 0, right: 0, fontSize: 45, fontWeight: 900}}>{word}</div>
    <div style={{position: 'absolute', top: 124, left: 0, right: 0, color: dark ? '#83c6c6' : muted, fontSize: 13}}>{detail}</div>
  </div>;

export const SoundDecision = ({frame}: {frame: number}) => {
  const out = 1 - during(frame, 20132, 20143);
  return <div data-sound-decision style={{...absolute, opacity: out}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 86, textAlign: 'center', color: '#268a8e',
      fontSize: 9, letterSpacing: 2.3, fontWeight: 800, opacity: during(frame, 19910, 19920)}}>所以，换个思路</div>
    <CardEntrance x={262} y={137} width={276} height={168} progress={during(frame, 19911, 19920)}
      offset={{x: 0, y: 7}} background="transparent" boxShadow="none" style={{overflow: 'visible'}}>
      <CardFlip data-sound-decision-card progress={during(frame, 20031, 20046)} perspective={690}
        front={<DecisionFace lead="与其费劲让 AI" word="合成" detail="好的音效"/>}
        back={<DecisionFace lead="不如让它" word="找到" detail="合适的音效" dark/>}/>
    </CardEntrance>
    <CardEntrance x={336} y={333} width={128} height={37} progress={during(frame, 20109, 20115)}
      offset={{x: 0, y: 8}} fromScale={.85} borderRadius={20} background="#1c9ca0" boxShadow="0 4px 10px #168b9050">
      <div style={{textAlign: 'center', lineHeight: '37px', color: '#fffcf5', fontSize: 16, fontWeight: 900}}>去哪里找呢？</div>
    </CardEntrance>
  </div>;
};

export const SoundSelectionStage = ({frame}: {frame: number}) => <>
  {frame < 19917 && <SoundSteps frame={frame} opacity={1 - during(frame, 19909, 19917)}/>}
  {frame < soundAgentDockFrame && <AgentHearing frame={frame}/>}
  {frame >= 19764 && frame < 19917 && <Verdict frame={frame}/>}
  {frame >= soundDecisionStart && <SoundDecision frame={frame}/>}
</>;
