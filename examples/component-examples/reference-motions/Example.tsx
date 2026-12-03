import type {ComponentType} from 'react';
import {Sequence} from 'remotion';
import {FirstPointScene} from '../../reference-opening/ContinuationScene';
import {BeforeWorkScene} from '../../reference-opening/SecondPointScene';
import {ScriptNotesFilm} from '../../reference-opening/ScriptNotesScene';
import {ScriptPrinciplesFilm} from '../../reference-opening/ScriptPrinciplesScene';
import {ScriptClosingFilm} from '../../reference-opening/ScriptClosingScene';
import {MaterialCollectionFilm} from '../../reference-opening/MaterialCollectionScene';
import {MaterialQualityFilm} from '../../reference-opening/MaterialQualityScene';
import {GreenScreenFilm} from '../../reference-opening/GreenScreenScene';
import {AnimationSourcesFilm} from '../../reference-opening/AnimationSourcesScene';
import {NarrationFilm} from '../../reference-opening/NarrationScene';
import {SrtFilm} from '../../reference-opening/SrtScene';
import {WhisperFilm} from '../../reference-opening/WhisperScene';
import {SubtitleTimingFilm} from '../../reference-opening/SubtitleTimingScene';
import {SkillDesignFilm} from '../../reference-opening/SkillDesignScene';
import {PilotFilm} from '../../reference-opening/PilotScene';
import {EffectBriefFilm} from '../../reference-opening/EffectBriefScene';
import {SkillShowcaseFilm} from '../../reference-opening/SkillShowcaseScene';
import {DirectorSamplesFilm} from '../../reference-opening/DirectorSamplesScene';
import {TemplateShowcaseFilm} from '../../reference-opening/TemplateShowcaseScene';
import {SkillCollectionFilm} from '../../reference-opening/SkillCollectionScene';
import {SkillAdjustmentFilm} from '../../reference-opening/SkillAdjustmentScene';
import {SkillLessonsFilm} from '../../reference-opening/SkillLessonsScene';
import {SoundSelectionFilm} from '../../reference-opening/SoundSelectionScene';
import {SoundPlatformsFilm} from '../../reference-opening/SoundPlatformsScene';
import {SoundLibraryFinaleFilm} from '../../reference-opening/SoundLibraryFinaleScene';
import clips from './clips.json';

export type ReferenceMotionExampleProps = {
  clipId: string;
  captionOverrides?: Readonly<Record<number, string>>;
  promptCopy?: readonly string[];
  handoffTitles?: readonly string[];
  stampLabel?: string;
  instruction?: string;
};

const films: Record<string, ComponentType<Omit<ReferenceMotionExampleProps, 'clipId'>>> = {
  '01-Opening-Principle': FirstPointScene,
  '02-Principles-Preparation': BeforeWorkScene,
  '04-Material-Notes': ScriptNotesFilm,
  '05-Planning-Pitfalls': ScriptPrinciplesFilm,
  '06-Planning-Conclusion': ScriptClosingFilm,
  '07-Material-Collection': MaterialCollectionFilm,
  '08-Material-Quality': MaterialQualityFilm,
  '09-Green-Screen': GreenScreenFilm,
  '11-Animation-Sources': AnimationSourcesFilm,
  '12-Narration': NarrationFilm,
  '13-Srt-Sync': SrtFilm,
  '14-Whisper-Srt': WhisperFilm,
  '15-Subtitle-Timing': SubtitleTimingFilm,
  '16-Skill-Design': SkillDesignFilm,
  '17-Pilot-First': PilotFilm,
  '18-Effect-Brief': EffectBriefFilm,
  '19-Skill-Showcase': SkillShowcaseFilm,
  '20-Director-Samples': DirectorSamplesFilm,
  '21-Template-Showcase': TemplateShowcaseFilm,
  '22-Skill-Collection': SkillCollectionFilm,
  '23-Skill-Adjustment': SkillAdjustmentFilm,
  '24-Skill-Lessons': SkillLessonsFilm,
  '25-Sound-Selection': SoundSelectionFilm,
  '26-Sound-Platforms': SoundPlatformsFilm,
  '27-Sound-Library-Finale': SoundLibraryFinaleFilm,
};

export const ReferenceMotionExample = ({clipId, ...options}: ReferenceMotionExampleProps) => {
  const clip = clips.find(item => item.id === clipId);
  if (!clip) throw new Error(`Unknown reference clip: ${clipId}`);
  const Film = films[clip.segment];
  if (!Film) throw new Error(`Unknown reference segment: ${clip.segment}`);
  return <Sequence trimBefore={clip.startFrame} durationInFrames={clip.endFrame - clip.startFrame} layout="none" showInTimeline={false}>
    <Film {...options}/>
  </Sequence>;
};
