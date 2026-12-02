import type {CSSProperties} from 'react';
import {Img, OffthreadVideo, Sequence} from 'remotion';
import {CardEntrance, ContentCollapse, HighlightBox} from '../../../packages/animations/src';
import {during, mix} from '../../../packages/animations/src/reference-opening/motion';
import {effectBriefAsset, effectGalleryStartFrame} from './EffectBriefConversation';

const atlasColumns = 12;
const atlasRows = 7;
const tiles = Array.from({length: atlasColumns * atlasRows}, (_, index) => index);
const skillCards = [
  {name: 'lemo-opuscar', tile: 5},
  {name: 'huashu-art-motion', tile: 10},
  {name: 'vox-director', tile: 2},
  {name: 'sweety-handdraw', tile: 30},
  {name: 'stickman-video-dire…', tile: 22},
  {name: 'motiontemplates', tile: 14},
  {name: 'video-shotcraft', tile: 42},
  {name: 'mg-styles-15', tile: 34},
  {name: 'anatomy', tile: 26},
];
const largeTiles = [8, 29, 30, 31, 0, 12, 13, 43, 12, 51, 23, 55];
const galleryClipEnd = 14964;
const mediaStyle = {display: 'block', width: '100%', height: '100%'} as const;
const tileWidth = 63.4;
const tileHeight = 42.25;

const tilePosition = (index: number) => ({x: 1.35 + (index % atlasColumns) * 66.75, y: 55.4 + Math.floor(index / atlasColumns) * 46.78});

const AtlasTile = ({index, style}: {index: number; style?: CSSProperties}) => <div role="presentation" style={{
  width: '100%', height: '100%', backgroundImage: `url(${effectBriefAsset('style-tiles.jpg')})`,
  backgroundSize: `${atlasColumns * 100}% ${atlasRows * 100}%`,
  backgroundPosition: `${(index % atlasColumns) / (atlasColumns - 1) * 100}% ${Math.floor(index / atlasColumns) / (atlasRows - 1) * 100}%`,
  ...style,
}}/>;

const galleryExit = (frame: number) => 1 - during(frame, 15250, 15266);
const skillAt = (index: number) => 15115 + index * 1.55;

const StockWall = ({frame}: {frame: number}) => {
  const settle = during(frame, galleryClipEnd, 14990);
  const dim = during(frame, 15115, 15138);
  return <div data-effect-style-wall style={{position: 'absolute', inset: 0, opacity: galleryExit(frame)}}>
    {frame < galleryClipEnd ? <div style={{position: 'absolute', inset: 0}}>
      {largeTiles.map((tile, index) => <AtlasTile key={index} index={tile} style={{position: 'absolute',
        left: (index % 4) * 213 - 19, top: Math.floor(index / 4) * 147, width: 200, height: 134, borderRadius: 12,
      }}/>)}
    </div> : <div style={{position: 'absolute', inset: 0, opacity: mix(1, .27, dim), transform: `scale(${mix(2.8, 1, settle)})`}}>
      {tiles.map(index => {
        const point = tilePosition(index);
        const skill = skillCards.findIndex(card => card.tile === index);
        const highlight = skill < 0 ? 0 : during(frame, 15041 + skill * 2, 15048 + skill * 2);
        const lift = skill < 0 ? 0 : during(frame, skillAt(skill), skillAt(skill) + 8);
        return <div key={index} style={{position: 'absolute', left: point.x, top: point.y, width: tileWidth, height: tileHeight, opacity: 1 - lift}}>
          <AtlasTile index={index} style={{borderRadius: 3.6}}/>
          {highlight > 0 && <HighlightBox data-effect-selected-tile={index} x={-1} y={-1} width={tileWidth + 2} height={tileHeight + 2}
            progress={highlight} color="#d75b46" shadowColor="transparent" radius={4.2} strokeWidth={1.75} style={{transform: 'none'}}/>}
        </div>;
      })}
    </div>}
  </div>;
};

const GalleryWindow = ({frame}: {frame: number}) => {
  const shrink = 1 - (1 - during(frame, 14963, 14988)) ** 1.45;
  return <ContentCollapse data-effect-gallery-window progress={shrink} opacity={1 - during(frame, 14984, 14990)}
    from={{x: 66.7, y: 62.5, scale: 1}} to={{x: 391.5, y: 216, scale: .025}}>
    <div style={{width: 666.6, height: 380, overflow: 'hidden', borderRadius: 9, boxShadow: '0 7px 14px #2c31432a', background: '#fff'}}>
      {frame < galleryClipEnd ? <Sequence from={effectGalleryStartFrame} durationInFrames={galleryClipEnd - effectGalleryStartFrame} layout="none" showInTimeline={false}>
        <OffthreadVideo muted src={effectBriefAsset('gallery-scroll.mp4')} style={mediaStyle}/>
      </Sequence> : <Img src={effectBriefAsset('gallery-last.jpg')} alt="" style={mediaStyle}/>}
    </div>
  </ContentCollapse>;
};

const Recommendations = ({frame}: {frame: number}) => <div data-effect-recommendations style={{position: 'absolute', inset: 0, opacity: galleryExit(frame)}}>
  {skillCards.map(({name, tile}, index) => {
    const x = index < 5 ? 123 + index * 113.5 : 179.8 + (index - 5) * 113.5;
    const y = index < 5 ? 78.5 : 220.6;
    const source = tilePosition(tile);
    const at = skillAt(index);
    const enter = during(frame, at, at + 10);
    const stripe = during(frame, at + 3, at + 12);
    const shine = ((frame - 15153 + index * 4) % 51) / 51;
    return <CardEntrance key={name} data-effect-skill={tile} progress={enter} x={x} y={y} width={100.5} height={125.5}
      offset={{x: source.x + tileWidth / 2 - x - 50, y: source.y + tileHeight / 2 - y - 60}}
      fromScale={.56} borderRadius={8.5} background="#fdfdf7" boxShadow="0 11px 22px #30364027">
      <div style={{position: 'absolute', left: 4, top: 4, width: 92.5, height: 80.5, overflow: 'hidden', borderRadius: 5}}>
        <AtlasTile index={tile} style={{position: 'absolute', left: -14, width: 120.75}}/>
      </div>
      <div style={{position: 'absolute', left: -8, top: 43, width: 118, height: 15.6, opacity: stripe,
        transform: `rotate(-24deg) scaleX(${stripe})`,
        background: 'repeating-linear-gradient(90deg, #d74d3ddb 0px 7px, #ee8872d6 7px 13px)'}}/>
      {frame >= 15153 && <div style={{position: 'absolute', inset: 0, transform: `translateX(${mix(-140, 140, shine)}px) skewX(-22deg)`,
        background: 'linear-gradient(90deg, transparent 26%, #fff5 50%, transparent 72%)'}}/>}
      <div style={{position: 'absolute', left: 3, right: 3, top: 92, textAlign: 'center', color: '#242630',
        font: '800 8.35px Consolas, monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{name}</div>
    </CardEntrance>;
  })}
</div>;

export const EffectBriefGallery = ({frame}: {frame: number}) => <>
  <Img src={effectBriefAsset('style-tiles.jpg')} alt="" aria-hidden="true" style={{position: 'absolute', width: 1, height: 1, opacity: 0}}/>
  <StockWall frame={frame}/>
  {frame < 14990 && <GalleryWindow frame={frame}/>}
  {frame >= skillAt(0) && <Recommendations frame={frame}/>}
</>;
