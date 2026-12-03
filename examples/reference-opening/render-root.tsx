import {Composition,registerRoot} from 'remotion';
import {OpeningScene} from './OpeningScene';
import {FirstPointScene,Opening20Scene} from './ContinuationScene';
import {BeforeWorkScene} from './SecondPointScene';
import {PreparationFilm} from './PreparationScene';
import {ScriptFilm} from './ScriptScene';
import {ScriptNotesFilm} from './ScriptNotesScene';
import {ScriptModelComparisonFilm,ScriptPlanningFilm} from './ScriptPlanningScene';
import {ModelComparisonClip} from './ModelComparisonClip';
import {ScriptPitfallsFilm} from './ScriptPitfallsScene';
import {ScriptPrinciplesFilm} from './ScriptPrinciplesScene';
import {ScriptClosingFilm} from './ScriptClosingScene';
import {MaterialCollectionFilm} from './MaterialCollectionScene';
import {MaterialQualityFilm} from './MaterialQualityScene';
import {GreenScreenFilm} from './GreenScreenScene';
import {EditorWalkthroughFilm} from './EditorWalkthroughScene';
import {AnimationSourcesFilm} from './AnimationSourcesScene';
import {NarrationFilm} from './NarrationScene';
import {SrtFilm} from './SrtScene';
import {WhisperFilm,whisperEndFrame} from './WhisperScene';
import {SubtitleTimingFilm,subtitleTimingEndFrame} from './SubtitleTimingScene';
import {SkillDesignFilm,skillDesignEndFrame} from './SkillDesignScene';
import {PilotFilm,pilotEndFrame} from './PilotScene';
import {EffectBriefFilm,effectBriefEndFrame} from './EffectBriefScene';
import {SkillShowcaseFilm,skillShowcaseEndFrame} from './SkillShowcaseScene';
import {DirectorSamplesFilm,directorSamplesEndFrame} from './DirectorSamplesScene';
import {TemplateShowcaseFilm,templateShowcaseEndFrame} from './TemplateShowcaseScene';
import {SkillCollectionFilm,skillCollectionEndFrame} from './SkillCollectionScene';
import {SkillAdjustmentFilm,skillAdjustmentEndFrame} from './SkillAdjustmentScene';
import {SkillLessonsFilm,skillLessonsEndFrame} from './SkillLessonsScene';
import {SoundSelectionFilm,soundSelectionEndFrame} from './SoundSelectionScene';
import {SoundPlatformsFilm,soundPlatformsEndFrame} from './SoundPlatformsScene';
import {ReferenceSegments} from './ReferenceSegments';

registerRoot(()=>(
  <>
    <ReferenceSegments/>
    <Composition id="Reference-Effect-Brief" component={EffectBriefFilm} width={1920} height={1080} fps={30} durationInFrames={effectBriefEndFrame}/>
    <Composition id="Reference-Skill-Showcase" component={SkillShowcaseFilm} width={1920} height={1080} fps={30} durationInFrames={skillShowcaseEndFrame}/>
    <Composition id="Reference-Director-Samples" component={DirectorSamplesFilm} width={1920} height={1080} fps={30} durationInFrames={directorSamplesEndFrame}/>
    <Composition id="Reference-Template-Showcase" component={TemplateShowcaseFilm} width={1920} height={1080} fps={30} durationInFrames={templateShowcaseEndFrame}/>
    <Composition id="Reference-Skill-Collection" component={SkillCollectionFilm} width={1920} height={1080} fps={30} durationInFrames={skillCollectionEndFrame}/>
    <Composition id="Reference-Skill-Adjustment" component={SkillAdjustmentFilm} width={1920} height={1080} fps={30} durationInFrames={skillAdjustmentEndFrame}/>
    <Composition id="Reference-Skill-Lessons" component={SkillLessonsFilm} width={1920} height={1080} fps={30} durationInFrames={skillLessonsEndFrame}/>
    <Composition id="Reference-Sound-Selection" component={SoundSelectionFilm} width={1920} height={1080} fps={30} durationInFrames={soundSelectionEndFrame}/>
    <Composition id="Reference-Sound-Platforms" component={SoundPlatformsFilm} width={1920} height={1080} fps={30} durationInFrames={soundPlatformsEndFrame}/>
    <Composition id="Reference-Pilot" component={PilotFilm} width={1920} height={1080} fps={30} durationInFrames={pilotEndFrame}/>
    <Composition id="Reference-Skill-Design" component={SkillDesignFilm} width={1920} height={1080} fps={30} durationInFrames={skillDesignEndFrame}/>
    <Composition id="Reference-Subtitle-Timing" component={SubtitleTimingFilm} width={1920} height={1080} fps={30} durationInFrames={subtitleTimingEndFrame}/>
    <Composition id="Reference-Whisper" component={WhisperFilm} width={1920} height={1080} fps={30} durationInFrames={whisperEndFrame}/>
    <Composition id="Reference-Srt-Sync" component={SrtFilm} width={1920} height={1080} fps={30} durationInFrames={10754}/>
    <Composition id="Reference-Narration" component={NarrationFilm} width={1920} height={1080} fps={30} durationInFrames={9877}/>
    <Composition id="Reference-Animation-Sources" component={AnimationSourcesFilm} width={1920} height={1080} fps={30} durationInFrames={8733}/>
    <Composition id="Reference-Editor-Walkthrough" component={EditorWalkthroughFilm} width={1920} height={1080} fps={30} durationInFrames={8046}/>
    <Composition id="Reference-Green-Screen" component={GreenScreenFilm} width={1920} height={1080} fps={30} durationInFrames={7333}/>
    <Composition id="Reference-Material-Quality" component={MaterialQualityFilm} width={1920} height={1080} fps={30} durationInFrames={6706}/>
    <Composition id="Reference-Opening-10s" component={OpeningScene} width={1920} height={1080} fps={30} durationInFrames={300}/>
    <Composition id="Reference-Opening-20s" component={Opening20Scene} width={1920} height={1080} fps={30} durationInFrames={600}/>
    <Composition id="Reference-First-Point" component={FirstPointScene} width={1920} height={1080} fps={30} durationInFrames={750}/>
    <Composition id="Reference-Before-Work" component={BeforeWorkScene} width={1920} height={1080} fps={30} durationInFrames={1575}/>
    <Composition id="Reference-Preparation" component={PreparationFilm} width={1920} height={1080} fps={30} durationInFrames={1740}/>
    <Composition id="Reference-Script-96s" component={ScriptFilm} width={1920} height={1080} fps={30} durationInFrames={2880}/>
    <Composition id="Reference-Script-129s" component={ScriptNotesFilm} width={1920} height={1080} fps={30} durationInFrames={3870}/>
    <Composition id="Reference-Script-134s" component={ScriptPlanningFilm} width={1920} height={1080} fps={30} durationInFrames={4020}/>
    <Composition id="Reference-Script-139-5s" component={ScriptModelComparisonFilm} width={1920} height={1080} fps={30} durationInFrames={4185}/>
    <Composition id="Reference-Script-153s" component={ScriptPitfallsFilm} width={1920} height={1080} fps={30} durationInFrames={4590}/>
    <Composition id="Reference-Script-159-5s" component={ScriptPrinciplesFilm} width={1920} height={1080} fps={30} durationInFrames={4785}/>
    <Composition id="Reference-Script-180s" component={ScriptClosingFilm} width={1920} height={1080} fps={30} durationInFrames={5400}/>
    <Composition id="Reference-Material-203s" component={MaterialCollectionFilm} width={1920} height={1080} fps={30} durationInFrames={6090}/>
    <Composition id="Model-Comparison-Clip" component={ModelComparisonClip} width={960} height={540} fps={30} durationInFrames={150}/>
  </>
));
