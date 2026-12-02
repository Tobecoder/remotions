import progressComparison from '../../../examples/component-examples/progress-row/example.json';
import scriptDocument from '../../../examples/component-examples/script-document/example.json';
import cardSpotlight from '../../../examples/component-examples/card-spotlight/example.json';
import documentFocus from '../../../examples/component-examples/document-focus/example.json';
import sectionCollapse from '../../../examples/component-examples/content-collapse/example.json';
import sceneThumbnail from '../../../examples/component-examples/scene-thumbnail/example.json';
import preparationCards from '../../../examples/component-examples/preparation-cards/example.json';
import writingComparison from '../../../examples/component-examples/writing-comparison/example.json';
import usageComparison from '../../../examples/component-examples/usage-meter/example.json';
import threeStepFlow from '../../../examples/component-examples/three-step-flow/example.json';
import tutorialWalkthrough from '../../../examples/component-examples/tutorial-walkthrough/example.json';
import resourceCredits from '../../../examples/component-examples/resource-credits/example.json';
import materialFiling from '../../../examples/component-examples/material-filing/example.json';
import dropCards from '../../../examples/component-examples/drop-cards/example.json';
import impactRecoil from '../../../examples/component-examples/impact-recoil/example.json';
import srtSync from '../../../examples/component-examples/srt-sync/example.json';
import transcriptRouting from '../../../examples/component-examples/transcript-routing/example.json';
import scriptCorrection from '../../../examples/component-examples/script-correction/example.json';
import animatedGrid from '../../../examples/component-examples/animated-grid/example.json';
import {referenceMotionExamples} from '../../../examples/component-examples/reference-motions/definition';
import type {MaterialId} from './catalog';

export type MaterialExample=Omit<typeof progressComparison,'defaultProps'> & {segment:string;defaultProps:Readonly<Record<string,unknown>>};

const legacySegments:Record<string,string>={
  'section-collapse':'01-Opening-Principle',
  'scene-thumbnail':'01-Opening-Principle',
  'document-focus-gallery':'02-Principles-Preparation',
  'preparation-cards':'02-Principles-Preparation',
  'progress-row-comparison':'03-Script-Chapter',
  'script-document-guide':'03-Script-Chapter',
  'card-spotlight-return':'03-Script-Chapter',
  'writing-comparison':'03-Script-Chapter',
  'material-filing':'07-Material-Collection',
  'usage-meter-comparison':'08-Material-Quality',
  'three-step-flow':'09-Green-Screen',
  'tutorial-walkthrough':'10-Editor-Walkthrough',
  'resource-credits':'11-Animation-Sources',
  'drop-cards':'12-Narration',
  'impact-recoil':'13-Srt-Sync',
  'srt-sync':'13-Srt-Sync',
  'transcript-routing':'13-Srt-Sync',
  'script-correction':'14-Whisper-Srt',
};
const legacyExamples=[progressComparison,scriptDocument,cardSpotlight,documentFocus,sectionCollapse,sceneThumbnail,preparationCards,writingComparison,usageComparison,threeStepFlow,tutorialWalkthrough,resourceCredits,materialFiling,dropCards,impactRecoil,srtSync,transcriptRouting,scriptCorrection];
export const materialExamples:readonly MaterialExample[]=[
  ...legacyExamples.map(example=>({...example,segment:legacySegments[example.id]})),
  ...referenceMotionExamples,
  {...animatedGrid,segment:'19-Skill-Showcase'},
];
export const exampleSegments=[...new Set(materialExamples.map(example=>example.segment))].sort();
export const getMaterialExamples=(materialId:MaterialId)=>materialExamples.filter(example=>example.materialIds.includes(materialId));

export const getExampleUsage=(example:MaterialExample)=>`import {Composition} from 'remotion';
import {${example.source.exportName}} from './${example.source.component.replace(/\.tsx$/,'')}';

<Composition id="${example.composition.id}" component={${example.source.exportName}}
  width={${example.composition.width}} height={${example.composition.height}}
  fps={${example.composition.fps}} durationInFrames={${example.composition.durationInFrames}}
  defaultProps={${JSON.stringify(example.defaultProps,null,2)}} />`;
