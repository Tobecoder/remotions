import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {SkillAdjustmentStage, skillCostStartFrame, skillLibrariesStartFrame} from './compositions/SkillAdjustment';
import {PaperBackground, Subtitle} from './OpeningScene';
import {SkillCollectionFilm, skillCollectionEndFrame} from './SkillCollectionScene';

export const skillAdjustmentEndFrame = 18920;
const captions = [
  [skillCollectionEndFrame, '不过装备捡回来未必就趁手'],
  [18220, '你可能会发现实际效果不如模板'],
  [18294, '或者做出来千篇一律'],
  [skillCostStartFrame, '又或者跑起来太臃肿'],
  [18387, '又慢又耗token'],
  [18419, '这时候你可以改装升级或者干脆拆零件'],
  [18524, '这里我说太多也没用'],
  [18569, '你去实践了才有体感'],
  [skillLibrariesStartFrame, '我给Agent装的Skill不多'],
  [18661, '但我也经常去GitHub捡装备来拆零件'],
  [18748, '看里面有哪些模板'],
  [18788, '可以沉淀到自己的动效库里'],
  [18847, '合适的音效可以收进自己的素材库'],
] as const;

export const SkillAdjustmentFilm = ({captionOverrides}: {
  captionOverrides?: Readonly<Record<number, string>>;
} = {}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  if (frame < skillCollectionEndFrame) return <SkillCollectionFilm/>;

  const time = frame / fps;
  let caption: string = captions[0][1];
  for (const [at, original] of captions) {
    if (frame < at) break;
    caption = captionOverrides?.[at] ?? original;
  }
  return <AbsoluteFill style={{background: '#f5f6ef', overflow: 'hidden', fontFamily: '"Microsoft YaHei", "Noto Sans CJK SC", sans-serif'}}>
    <div data-skill-adjustment-scene style={{position: 'absolute', width: 800, height: 450, overflow: 'hidden',
      transformOrigin: '0 0', transform: `scale(${width / 800}, ${height / 450})`}}>
      <div style={{position: 'absolute', inset: 0, filter: 'brightness(.68) contrast(2.9) saturate(.43) brightness(.996)'}}>
        <PaperBackground time={time}/>
      </div>
      <SkillAdjustmentStage frame={frame}/>
      {caption && <div style={{position: 'absolute', inset: 0, transform: 'translateY(-1.6px)'}}>
        <Subtitle time={time} text={caption} style={{fontSize: 17, borderRadius: 6}}/>
      </div>}
    </div>
  </AbsoluteFill>;
};
