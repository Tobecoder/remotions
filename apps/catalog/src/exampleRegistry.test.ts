import {existsSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {describe,expect,it} from 'vitest';
import segments from '../../../examples/reference-opening/segments.json';
import {catalog} from './catalog';
import {exampleSegments,getExampleUsage,getMaterialExamples,materialExamples} from './exampleRegistry';

const repository=new URL('../../../',import.meta.url);
const local=(path:string)=>fileURLToPath(new URL(path,repository));

describe('complete example registry',()=>{
  it('links a real material to its original composition, copy settings and usage guide',()=>{
    expect(materialExamples).toHaveLength(86);
    expect(new Set(materialExamples.map(example=>example.id)).size).toBe(materialExamples.length);
    for(const example of materialExamples){
      expect(example.materialIds.length).toBeGreaterThan(0);
      expect(new Set(example.materialIds).size).toBe(example.materialIds.length);
      for(const materialId of example.materialIds)expect(catalog.some(item=>item.id===materialId)).toBe(true);
      for(const key of ['entry','component','implementation','guide'] as const)expect(existsSync(local(example.source[key]))).toBe(true);
      const implementation=example.source.implementation.replace(/^examples\//,'../../').replace(/\.tsx$/,'');
      expect(readFileSync(local(example.source.component),'utf8')).toContain(`from '${implementation}'`);
      expect(example.composition.durationInFrames).toBeGreaterThan(example.composition.posterFrame);
      expect(example.composition.posterFrame).toBeGreaterThan(0);
      expect(example.composition.width/example.composition.height).toBe(16/9);
      expect(example.replaceable.length).toBeGreaterThan(0);expect(example.preserve.length).toBeGreaterThan(0);
      expect(['pending','approved']).toContain(example.reviewStatus);
      expect(getExampleUsage(example)).toContain(example.source.exportName);
    }
  });
  it('covers all twenty-seven original segments, with forty-six examples from the first fourteen',()=>{
    const openingSegments=new Set(segments.slice(0,14).map(segment=>segment.id));
    expect(exampleSegments).toEqual(segments.map(segment=>segment.id));
    expect(materialExamples.filter(example=>openingSegments.has(example.segment))).toHaveLength(46);
  });
  it('shares one document explanation across its three standalone actions',()=>{
    expect(getMaterialExamples('collapsing-title').map(example=>example.id)).toEqual(['script-document-guide']);
    expect(getMaterialExamples('document-window').map(example=>example.id)).toEqual(['script-document-guide','script-material-matching','planning-document-whale-reaction']);
    expect(getMaterialExamples('highlight-box').map(example=>example.id)).toEqual(['script-document-guide','srt-sync','script-material-matching','skipped-prompt-comparison','subtitle-width-correction','material-window-unlock','skill-wall-to-recommendations','huashu-art-styles-and-focus','vox-six-step-progression','skill-cost-and-folder-breakdown','sound-license-cards-overlay','sound-search-metadata-highlight','animated-grid']);
    expect(getMaterialExamples('progress-row').map(example=>example.id)).toEqual(['progress-row-comparison']);
    expect(getMaterialExamples('card-spotlight').map(example=>example.id)).toEqual(['card-spotlight-return']);
    expect(getMaterialExamples('content-collapse').map(example=>example.id)).toEqual([
      'section-collapse','scene-thumbnail','preparation-cards','three-step-flow','constraint-release-window',
      'script-material-matching','planning-note-card-handoff',
      'skipped-prompt-comparison','whisper-model-terminal','agent-material-handoff','skill-card-arc',
      'opus-constraint-release','pilot-review-confirmation','planning-model-demo-handoff','planning-rules-bookmark',
      'material-agent-drop','material-window-unlock','skill-wall-to-recommendations',
      'lemo-style-board-to-recipe',
      'vox-six-step-progression','handdraw-stickman-style-handoff',
      'motiontemplates-wide-to-portrait','shotcraft-deck-and-count',
      'agent-gear-collection',
      'equipment-pick-and-compare','skill-cost-and-folder-breakdown',
      'skill-document-to-methods','code-and-waveform-sound-demo','sound-tools-window-and-tags',
      'agent-audio-ears-and-evaluation','evaluation-collapse-and-star-rating',
    ]);
    expect(getMaterialExamples('branching-paths').map(example=>example.id)).toEqual(['section-collapse']);
    expect(getMaterialExamples('chapter-heading').map(example=>example.id)).toEqual(['scene-thumbnail','opening-layer-explosion','sound-chapter-layered-deck']);
    expect(getMaterialExamples('card-entrance').map(example=>example.id)).toEqual([
      'document-focus-gallery','preparation-cards','three-step-flow','tutorial-walkthrough','resource-credits','srt-sync','transcript-routing',
      'script-material-matching','planning-note-card-handoff','skipped-prompt-comparison','planning-card-count','microphone-tag-scatter',
      'agent-hops-waveform','whisper-model-terminal','subtitle-width-correction','subtitle-timing-adjustment','agent-material-handoff',
      'skill-card-arc','skill-window-orbit','opus-constraint-release','pilot-review-confirmation',
      'planning-rules-bookmark','material-basket-grid-fill','archive-video-window-handoff',
      'srt-waveform-sentence-timestamps','subtitle-track-overlap',
      'script-questions-material-wall','stock-gallery-pop-highlight','agent-alpha-reveal','code-versus-model-video',
      'animation-gallery-independent-playback','effect-brief-draft-feedback','skill-wall-to-recommendations',
      'lemo-style-board-to-recipe',
      'vox-six-step-progression','shotcraft-deck-and-count',
      'anatomy-blueprint-structure','skill-rain-toolchain-links',
      'equipment-pick-and-compare','motion-and-sound-library-filing',
      'skill-document-to-methods','code-and-waveform-sound-demo','sound-tools-window-and-tags',
      'agent-audio-ears-and-evaluation','synthesize-to-find-card-flip',
      'sound-platform-cards-to-grid','sound-license-cards-overlay','sound-search-metadata-highlight',
      'sound-index-rows-and-benefits','editor-sound-share-cards',
    ]);
    expect(getMaterialExamples('focus-layer').map(example=>example.id)).toEqual(['document-focus-gallery']);
    expect(getMaterialExamples('agent-pipeline').map(example=>example.id)).toEqual(['preparation-cards']);
    expect(getMaterialExamples('typewriter-comparison').map(example=>example.id)).toEqual(['writing-comparison']);
    expect(getMaterialExamples('text-flip').map(example=>example.id)).toEqual(['script-correction']);
    expect(getMaterialExamples('file-into-container').map(example=>example.id)).toEqual(['material-filing','sound-tags-orbit-and-folder']);
    expect(getMaterialExamples('drop-card').map(example=>example.id)).toEqual(['drop-cards','narration-document-flight']);
    expect(getMaterialExamples('impact-recoil').map(example=>example.id)).toEqual(['impact-recoil','microphone-tag-scatter']);
    expect(getMaterialExamples('stamp-impact').map(example=>example.id)).toEqual(['temperature-stamp']);
    expect(getMaterialExamples('filmstrip-progress').map(example=>example.id)).toEqual([
      'temperature-stamp','pilot-review-confirmation','render-cost-retry','pilot-filmstrip-first-fill',
    ]);
  });
  it('provides a complete example for every public material',()=>{
    const withoutExamples=catalog.filter(item=>getMaterialExamples(item.id).length===0);
    expect(withoutExamples.map(item=>item.id)).toEqual([]);
    expect(getMaterialExamples('fan-card-deck').map(example=>example.id)).toEqual(['scene-thumbnail']);
    expect(getMaterialExamples('blurred-collage').map(example=>example.id)).toEqual(['opening-layer-explosion']);
    expect(getMaterialExamples('perspective-panel').map(example=>example.id)).toEqual([
      'opening-layer-explosion','subtitle-timing-adjustment','sound-chapter-layered-deck','finale-five-layer-recap',
    ]);
    for(const id of ['audio-pulse-badge','chapter-card-row'] as const){
      expect(getMaterialExamples(id).map(example=>example.id)).toEqual(['chapter-audio-overview']);
    }
    expect(getMaterialExamples('rising-curve').map(example=>example.id)).toEqual(['model-capability-rising-curve']);
    expect(getMaterialExamples('diagonal-wipe').map(example=>example.id)).toEqual(['mg-gallery-diagonal-wipes']);
    expect(getMaterialExamples('card-flip').map(example=>example.id)).toEqual(['lemo-style-board-to-recipe','synthesize-to-find-card-flip']);
  });
  it('ships the example preview and guide used by the material card',()=>{
    for(const example of materialExamples)for(const asset of Object.values(example.preview)){
      expect(asset).toMatch(/^\/examples\/[a-z0-9-]+\.(mp4|jpg|md)$/);
      expect(existsSync(local(`apps/catalog/public${asset}`))).toBe(true);
    }
    for(const example of materialExamples)expect(readFileSync(local(`apps/catalog/public${example.preview.guide}`),'utf8')).toBe(readFileSync(local(example.source.guide),'utf8'));
  });
});
