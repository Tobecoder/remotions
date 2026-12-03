import clips from './clips.json';

const folder = 'examples/component-examples/reference-motions';
const scenes: Record<string, string> = {
  '01-Opening-Principle': 'ContinuationScene',
  '02-Principles-Preparation': 'SecondPointScene',
  '04-Material-Notes': 'ScriptNotesScene',
  '05-Planning-Pitfalls': 'ScriptPrinciplesScene',
  '06-Planning-Conclusion': 'ScriptClosingScene',
  '07-Material-Collection': 'MaterialCollectionScene',
  '08-Material-Quality': 'MaterialQualityScene',
  '09-Green-Screen': 'GreenScreenScene',
  '11-Animation-Sources': 'AnimationSourcesScene',
  '12-Narration': 'NarrationScene',
  '13-Srt-Sync': 'SrtScene',
  '14-Whisper-Srt': 'WhisperScene',
  '15-Subtitle-Timing': 'SubtitleTimingScene',
  '16-Skill-Design': 'SkillDesignScene',
  '17-Pilot-First': 'PilotScene',
  '18-Effect-Brief': 'EffectBriefScene',
  '19-Skill-Showcase': 'SkillShowcaseScene',
  '20-Director-Samples': 'DirectorSamplesScene',
  '21-Template-Showcase': 'TemplateShowcaseScene',
  '22-Skill-Collection': 'SkillCollectionScene',
  '23-Skill-Adjustment': 'SkillAdjustmentScene',
  '24-Skill-Lessons': 'SkillLessonsScene',
  '25-Sound-Selection': 'SoundSelectionScene',
  '26-Sound-Platforms': 'SoundPlatformsScene',
  '27-Sound-Library-Finale': 'SoundLibraryFinaleScene',
};

export const referenceMotionExamples = clips.map(({id, segment, startFrame, endFrame, posterFrame, ...metadata}) => ({
  id,
  segment,
  ...metadata,
  reviewStatus: 'pending',
  composition: {id: `Example-${id}`, width: 1280, height: 720, fps: 30, durationInFrames: endFrame - startFrame, posterFrame},
  source: {
    entry: `${folder}/index.tsx`,
    component: `${folder}/Example.tsx`,
    exportName: 'ReferenceMotionExample',
    implementation: `examples/reference-opening/${scenes[segment]}.tsx`,
    guide: `${folder}/README.md`,
  },
  preview: {video: `/examples/${id}.mp4`, poster: `/examples/${id}.jpg`, guide: '/examples/reference-motions.md'},
  defaultProps: {clipId: id},
}));
