/** @vitest-environment jsdom */
import type {CSSProperties, ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {describe, expect, it, vi} from 'vitest';
import {NarrationFilm} from '../../../examples/reference-opening/NarrationScene';
import {SrtFilm} from '../../../examples/reference-opening/SrtScene';
import {WhisperFilm, whisperStartFrame, whisperEndFrame} from '../../../examples/reference-opening/WhisperScene';
import {SubtitleTimingFilm, subtitleTimingEndFrame} from '../../../examples/reference-opening/SubtitleTimingScene';
import {SkillDesignFilm, skillDesignEndFrame} from '../../../examples/reference-opening/SkillDesignScene';
import {PilotFilm, pilotEndFrame} from '../../../examples/reference-opening/PilotScene';
import {SrtSyncExample} from '../../../examples/reference-opening/compositions/SrtSynchronization';
import {TranscriptRoutingExample} from '../../../examples/component-examples/transcript-routing/Example';
import {ScriptCorrectionExample} from '../../../examples/component-examples/script-correction/Example';
import segments from '../../../examples/reference-opening/segments.json';

const clock = vi.hoisted(() => ({frame: 0}));
vi.mock('remotion', () => ({
  useCurrentFrame: () => clock.frame,
  useVideoConfig: () => ({fps: 30, width: 1920, height: 1080}),
  staticFile: (file: string) => file,
  interpolate: (value: number, input: readonly number[], output: readonly number[]) => {
    const next = input.findIndex(frame => value < frame);
    if (next <= 0) return next === 0 ? output[0] : output[output.length - 1];
    const fraction = (value - input[next - 1]) / (input[next] - input[next - 1]);
    return output[next - 1] + (output[next] - output[next - 1]) * fraction;
  },
  AbsoluteFill: ({children, style}: {children: ReactNode; style: CSSProperties}) => <div style={style}>{children}</div>,
  Img: ({src, style}: {src: string; style: CSSProperties}) => <img src={src} style={style}/>,
  OffthreadVideo: ({src}: {src: string}) => <video src={src}/>,
  Sequence: ({children, from = 0, durationInFrames = Infinity}: {children: ReactNode; from?: number; durationInFrames?: number}) =>
    clock.frame >= from && clock.frame < from + durationInFrames ? <>{children}</> : null,
  Loop: ({children}: {children: ReactNode}) => <>{children}</>,
}));

const at = (frame: number) => {
  clock.frame = frame;
  return new DOMParser().parseFromString(renderToStaticMarkup(<SrtFilm/>), 'text/html');
};

const atTiming = (frame: number) => {
  clock.frame = frame;
  return new DOMParser().parseFromString(renderToStaticMarkup(<SubtitleTimingFilm/>), 'text/html');
};

describe('subtitle timing and handoff', () => {
  it('appends the segment at the existing Whisper cut and preserves the previous frame', () => {
    clock.frame = whisperEndFrame - 1;
    expect(renderToStaticMarkup(<SubtitleTimingFilm/>)).toBe(renderToStaticMarkup(<WhisperFilm/>));
    expect(segments[14]).toEqual({id: '15-Subtitle-Timing', endFrame: subtitleTimingEndFrame});
    expect(atTiming(whisperEndFrame).body.textContent).toContain('还有一个小细节');
  });

  it('opens the pause, shifts the following subtitles, and briefly colors the updated cues', () => {
    const before = atTiming(12285), synced = atTiming(12375), settled = atTiming(12400);
    const cue = (shot: Document, number: number) => shot.querySelector(`[data-subtitle-timing-cue="${number}"]`);
    expect(before.querySelector('[data-subtitle-timing-gap]')).toBeNull();
    expect(synced.querySelector('[data-subtitle-timing-gap]')?.textContent).toBe('+1.8 s');
    expect(cue(before, 198)?.getAttribute('transform')).toBe(cue(synced, 198)?.getAttribute('transform'));
    expect(cue(before, 199)?.getAttribute('transform')).toBe('translate(452 0)');
    expect(cue(synced, 199)?.getAttribute('transform')).toBe('translate(514.5 0)');
    expect(cue(before, 199)?.textContent).toContain('07:11,140');
    expect(cue(settled, 199)?.textContent).toContain('07:11,860');
    expect(cue(synced, 199)?.querySelector('[data-subtitle-timing-cue-flash]')?.getAttribute('opacity')).toBe('1');
    expect(cue(settled, 199)?.querySelector('[data-subtitle-timing-cue-flash]')?.getAttribute('opacity')).toBe('0');
  });

  it('lands the four cards in order, then collects them before the preview plays', () => {
    const cards = (frame: number) => Array.from(atTiming(frame).querySelectorAll('[data-handoff-card]'), card => card.getAttribute('data-handoff-card'));
    expect(cards(12517)).toEqual(['脚本']);
    expect(cards(12538)).toEqual(['脚本', '素材', '配音']);
    expect(cards(12555)).toEqual(['脚本', '素材', '配音', 'SRT']);
    expect(cards(12636)).toEqual(['配音', 'SRT']);
    expect(cards(12652)).toEqual([]);
    expect(atTiming(12676).querySelector('[data-material-agent-pose]')?.getAttribute('data-material-agent-pose')).toBe('tablet');
    const last = atTiming(subtitleTimingEndFrame - 1);
    expect(last.querySelector('[data-material-agent-pose]')?.getAttribute('data-material-agent-pose')).toBe('front');
    expect(last.querySelector('[data-handoff-video-preview] video')?.getAttribute('src')).toBe('subtitle-timing/tutorial-preview.mp4');
    expect(last.body.textContent).toContain('其实就可以让Agent制作视频了');
  });
});

describe('Skill design continuation', () => {
  const atSkill = (frame: number) => {
    clock.frame = frame;
    return new DOMParser().parseFromString(renderToStaticMarkup(<SkillDesignFilm/>), 'text/html');
  };

  it('keeps the previous film up to the handoff and plays the previous tutorial in the new window', () => {
    clock.frame = subtitleTimingEndFrame - 1;
    expect(renderToStaticMarkup(<SkillDesignFilm/>)).toBe(renderToStaticMarkup(<SubtitleTimingFilm/>));
    expect(segments[15]).toEqual({id: '16-Skill-Design', endFrame: skillDesignEndFrame});
    const first = atSkill(subtitleTimingEndFrame);
    expect(first.body.textContent).toContain('但我知道大家更关心的是');
    expect(first.querySelector('[data-skill-tutorial-window] video')?.getAttribute('src')).toBe('skill-design/tutorial-recap.mp4');
    const last = atSkill(skillDesignEndFrame - 1);
    expect(last.body.textContent).toContain('其他都交给模型来导演规划');
    expect(last.querySelector('[data-skill-tutorial-window] video')?.getAttribute('src')).toBe('skill-design/tutorial-return.mp4');
  });

  it('staggers the arc, drops it before the orbit, and alternates flip faces', () => {
    const arcCount = (frame: number) => atSkill(frame).querySelectorAll('[data-skill-arc-card]').length;
    expect([12685, 12693, 12725, 12912, 12935].map(arcCount)).toEqual([0, 2, 8, 8, 0]);
    const before = atSkill(13129), turned = atSkill(13136);
    expect(before.querySelector('[data-skill-tutorial-window] img')?.getAttribute('src')).toBe('skill-design/tutorial-recap.jpg');
    expect(turned.querySelector('[data-skill-tutorial-window] img')?.getAttribute('src')).toBe('skill-design/flip-0.jpg');
    expect(turned.querySelectorAll('[data-skill-flying-card]')).toHaveLength(12);
    expect(atSkill(13260).querySelector('[data-skill-flying-card]')).toBeNull();
  });

  it('lets the six tags fall before showing the gray background and type sample', () => {
    const tags = (frame: number) => atSkill(frame).querySelectorAll('[data-opus-constraint]').length;
    expect([13285, 13287, 13334, 13382].map(tags)).toEqual([0, 1, 6, 0]);
    const shiftingTag = atSkill(13360).querySelector<HTMLElement>('[data-opus-constraint="转场 ≤ 0.5 s"]');
    expect(shiftingTag?.style.transform).not.toBe('translate(307.5px,48.8px) scale(1)');
    expect(atSkill(13395).querySelector('[data-opus-background]')).not.toBeNull();
    expect(atSkill(13465).querySelector('[data-opus-type-sample]')).toBeNull();
    expect(atSkill(13479).querySelector('[data-opus-type-sample]')?.textContent).toContain('Aa 永');
  });
});

describe('pilot-first continuation', () => {
  const atPilot = (frame: number) => {
    clock.frame = frame;
    return new DOMParser().parseFromString(renderToStaticMarkup(<PilotFilm/>), 'text/html');
  };
  const progress = (frame: number) => atPilot(frame).querySelector<HTMLElement>('[data-filmstrip-fill]')?.style.width;

  it('retains the previous film through its last frame and starts with the warning', () => {
    clock.frame = skillDesignEndFrame - 1;
    expect(renderToStaticMarkup(<PilotFilm/>)).toBe(renderToStaticMarkup(<SkillDesignFilm/>));
    expect(segments.find(segment => segment.id === '17-Pilot-First')?.endFrame).toBe(pilotEndFrame);
    expect(atPilot(skillDesignEndFrame).body.textContent).toContain('不过还是要特别提醒一下');
  });

  it('presses the stamp, rolls back for the pilot, then confirms the completed tiles', () => {
    const full = atPilot(13901);
    expect(full.querySelector('[data-pilot-temperature]')?.textContent).toBe('38.6°');
    expect(full.querySelector('[data-pilot-stamp]')?.textContent).toBe('一次过');
    expect(progress(13901)).toBe('100%');
    expect(parseFloat(progress(14021) ?? '')).toBeCloseTo(9.2);
    expect(atPilot(14021).querySelectorAll('[data-filmstrip-item] img')).toHaveLength(2);
    expect(atPilot(14021).querySelector('[data-pilot-preview] video')?.getAttribute('src')).toBe('pilot/pilot.mp4');
    expect(atPilot(14115).querySelector('[data-pilot-adjustment]')).not.toBeNull();
    expect(atPilot(14165).querySelector('[data-pilot-preview]')).toBeNull();
    expect(atPilot(14165).querySelectorAll('[data-filmstrip-check]').length).toBeGreaterThan(5);
  });

  it('restarts the timeline without resetting the clock or token count', () => {
    const count = (frame: number) => atPilot(frame).querySelector('[data-pilot-token-count]')?.textContent;
    expect(progress(14309)).toBe('100%');
    expect(progress(14324)).toBe('0%');
    expect(count(14309)).toBe('1,593,253');
    expect(count(14333)).toBe('1,956,627');
    expect(count(pilotEndFrame - 1)).toBe('3,480,000');
  });
});

describe('SRT continuation', () => {
  it('starts at the previous cut and ends before the recommendation', () => {
    clock.frame = 9876;
    expect(renderToStaticMarkup(<SrtFilm/>)).toBe(renderToStaticMarkup(<NarrationFilm/>));
    expect(segments.slice(11, 13)).toEqual([{id: '12-Narration', endFrame: 9877}, {id: '13-Srt-Sync', endFrame: 10754}]);
    expect(at(9877).body.textContent).toContain('有了配音之后');
    expect(at(10753).body.textContent).not.toContain('Whisper');
  });

  it('reveals the three timestamps as the waveform playhead advances', () => {
    const early = at(9930), late = at(10050);
    expect(early.querySelectorAll('[data-srt-wave-segment]')).toHaveLength(3);
    expect(Number(early.querySelector('[data-srt-playhead]')?.getAttribute('x1'))).toBeLessThan(
      Number(late.querySelector('[data-srt-playhead]')?.getAttribute('x1')),
    );
    expect(early.querySelector<HTMLElement>('[data-srt-timestamp="157"]')?.style.opacity).toBe('0');
    expect(late.querySelector<HTMLElement>('[data-srt-timestamp="157"]')?.style.opacity).toBe('1');
  });

  it('synchronizes the highlighted SRT row with the selected timeline segment', () => {
    const early = at(10260), late = at(10350);
    expect(early.querySelector('[data-srt-active-cue]')?.getAttribute('data-srt-active-cue')).toBe('3');
    expect(late.querySelector('[data-srt-active-cue]')?.getAttribute('data-srt-active-cue')).toBe('4');
    expect(late.querySelector('[data-srt-tutorial-preview] video')?.getAttribute('src')).toBe('srt-sync/tutorial-preview.mp4');
    expect(early.querySelector('[data-srt-tutorial-timeline] rect[fill="#ca4935"]')?.getAttribute('x')).toBe('133');
    expect(late.querySelector('[data-srt-tutorial-timeline] rect[fill="#ca4935"]')?.getAttribute('x')).toBe('172');
  });

  it('uses replacement cue starts and ends for the caption, active row, and playhead', () => {
    const customAt = (frame: number) => {
      clock.frame = frame;
      return new DOMParser().parseFromString(renderToStaticMarkup(<SrtSyncExample frame={frame} playback={{
        previewSrc: 'replacement.mp4',
        cues: [{startMs: 0, endMs: 500, text: 'First'}, {startMs: 1000, endMs: 2000, text: 'Second'}],
      }}/>), 'text/html');
    };
    const first = customAt(10095), gap = customAt(10110), second = customAt(10125), done = customAt(10155);
    expect(first.querySelector('[data-srt-preview-caption]')?.textContent).toBe('First');
    expect(first.querySelector('[data-srt-tutorial-preview] video')?.getAttribute('src')).toBe('replacement.mp4');
    expect(gap.querySelector('[data-srt-preview-caption]')).toBeNull();
    expect(gap.querySelector('[data-srt-timeline-cue][fill="#ca4935"]')).toBeNull();
    expect(gap.querySelector('[data-srt-timeline-playhead]')?.getAttribute('x1')).toBe('152.5');
    expect(second.querySelector('[data-srt-preview-caption]')?.textContent).toBe('Second');
    expect(second.querySelector('[data-srt-active-cue]')?.getAttribute('data-srt-active-cue')).toBe('2');
    expect(second.querySelector('[data-srt-cue="2"]')?.textContent).toContain('00:00:01,000 --> 00:00:02,000');
    expect(second.querySelector('[data-srt-timeline-cue="2"]')?.getAttribute('fill')).toBe('#ca4935');
    expect(done.querySelector('[data-srt-preview-caption]')).toBeNull();
    expect(done.querySelector('[data-srt-timeline-playhead]')?.getAttribute('x1')).toBe('448');
  });

  it('shows rejection before the recognizer and accepts the transcribed text in order', () => {
    const statuses = (frame: number) => Array.from(at(frame).querySelectorAll('[data-srt-status]'), item => item.getAttribute('data-srt-status'));
    expect(statuses(10514)).toEqual(['rejected', 'rejected', 'rejected']);
    expect(at(10514).querySelector('[data-srt-recognizer]')).toBeNull();
    expect(at(10590).querySelector('[data-srt-transcript-packet]')).not.toBeNull();
    expect(statuses(10607)).toEqual(['accepted', 'accepted', 'rejected']);
    expect(statuses(10613)).toEqual(['accepted', 'accepted', 'accepted']);
  });

  it('shakes each model card horizontally on its own impact and returns it to its slot', () => {
    const x = (frame: number, name: string) =>
      parseFloat(at(frame).querySelector<HTMLElement>(`[data-srt-model="${name}"]`)!.style.left);
    for (const [name, hit] of [['Opus', 10490], ['Astra', 10495], ['DeepSeek', 10499]] as const) {
      expect(x(hit - 1, name)).toBe(568);
      expect(x(hit, name)).toBeGreaterThan(571);
      expect(x(hit + 2, name)).toBeLessThan(566);
      expect(x(hit + 13, name)).toBe(568);
    }
  });

  it('branches transcript packets up, straight, and down from the same output', () => {
    const position = (frame: number, name: string) => at(frame)
      .querySelector<HTMLElement>(`[data-srt-transcript-packet="${name}"]`)?.style;
    for (const [name, start, target] of [['Opus', 10583, 114], ['Astra', 10589, 206], ['DeepSeek', 10595, 299]] as const) {
      expect(position(start - 1, name)).toBeUndefined();
      expect(position(start, name)?.top).toBe('207px');
      expect(position(start, name)?.left).toBe('442px');
      expect(position(start + 16, name)?.top).toBe(target + 'px');
      expect(parseFloat(position(start + 16, name)!.left)).toBeGreaterThan(568);
      expect(position(start + 20, name)).toBeUndefined();
    }
  });

  it('uses the replacement names, accents, and text in the standalone routing example', () => {
    const cards = [
      {name: 'Preview', color: '#365997', transcript: 'Generate preview'},
      {name: 'Caption', color: '#50967b', transcript: 'Generate captions'},
      {name: 'Archive', color: '#956297', transcript: 'Save result'},
    ] as const;
    const exampleAt = (frame: number) => {
      clock.frame = frame;
      return new DOMParser().parseFromString(renderToStaticMarkup(<TranscriptRoutingExample cards={cards}/>), 'text/html');
    };
    const traveling = exampleAt(84);
    const packets = Array.from(traveling.querySelectorAll<HTMLElement>('[data-srt-transcript-packet]'));
    expect(packets.map(packet => packet.textContent)).toEqual(cards.map(card => card.transcript));
    expect(packets.map(packet => packet.dataset.srtTranscriptPacket)).toEqual(cards.map(card => card.name));
    expect(traveling.querySelector<HTMLElement>('[data-srt-model="Preview"] > div')?.style.background).toBe('rgb(54, 89, 151)');
    const statusAt = (frame: number) => Array.from(exampleAt(frame).querySelectorAll('[data-srt-status]'), node => node.getAttribute('data-srt-status'));
    expect(statusAt(86)).toEqual(['accepted', 'rejected', 'rejected']);
    expect(statusAt(92)).toEqual(['accepted', 'accepted', 'rejected']);
    expect(statusAt(98)).toEqual(['accepted', 'accepted', 'accepted']);
  });
});

describe('Whisper continuation', () => {
  const atWhisper = (frame: number) => {
    clock.frame = frame;
    return new DOMParser().parseFromString(renderToStaticMarkup(<WhisperFilm/>), 'text/html');
  };

  it('preserves the previous cut and hands the recognizer off to the laptop, models, and terminal', () => {
    clock.frame = whisperStartFrame - 1;
    expect(renderToStaticMarkup(<WhisperFilm/>)).toBe(renderToStaticMarkup(<SrtFilm/>));
    expect(segments[13]).toEqual({id: '14-Whisper-Srt', endFrame: whisperEndFrame});
    expect(whisperEndFrame - whisperStartFrame).toBe(1116);
    expect(atWhisper(10754).querySelector('[data-whisper-outgoing]')).not.toBeNull();
    expect(atWhisper(10763).querySelector('[data-whisper-outgoing]')).toBeNull();
    expect(atWhisper(10970).querySelectorAll('[data-whisper-model]')).toHaveLength(6);
    expect(atWhisper(11175).querySelector('[data-whisper-table]')).not.toBeNull();
    expect(atWhisper(11318).querySelector('[data-whisper-terminal]')?.textContent).toContain('旁白.srt');
    expect(atWhisper(11330).querySelector('[data-whisper-setup]')).toBeNull();
  });

  it('corrects the three cards as the script crosses and switches the inset to one line before the cut', () => {
    const corrected = (frame: number) => atWhisper(frame).querySelectorAll('[data-whisper-correction="corrected"]').length;
    expect([11629, 11630, 11639, 11649].map(corrected)).toEqual([0, 1, 2, 3]);
    expect(atWhisper(11639).querySelector('[data-whisper-script-sheet]')).not.toBeNull();
    expect(atWhisper(11835).querySelector('[data-whisper-caption-lines="2"]')).not.toBeNull();
    const last = atWhisper(whisperEndFrame - 1);
    expect(last.querySelector('[data-whisper-caption-lines="1"]')).not.toBeNull();
    expect(last.body.textContent).toContain('导致视频出现两行字幕');
  });

  it('emphasizes the red words in sequence and closes then opens their vertical flip', () => {
    const word = (frame: number, index: number) =>
      atWhisper(frame).querySelectorAll<HTMLElement>('[data-whisper-correction-word]')[index];
    expect(word(11470, 0).textContent).toBe('瑞');
    expect(word(11522, 0).style.transform).toBe('scale(1,1)');
    expect(word(11530, 0).style.transform).toBe('scale(1.11,1.11)');
    expect(word(11530, 1).style.transform).toBe('scale(1,1)');
    expect(word(11545, 1).style.transform).toBe('scale(1.11,1.11)');
    expect(word(11545, 2).style.transform).toBe('scale(1,1)');
    expect(word(11576, 2).style.transform).toBe('scale(1.11,1.11)');
    const folded = word(11638, 1);
    expect(folded.textContent).toBe('欧帕斯');
    expect(Number(folded.style.transform.split(',')[1].replace(')', ''))).toBeLessThan(.1);
    expect(word(11639, 1).textContent).toBe('Opus');
    expect(word(11639, 1).style.transform).toBe('scaleY(0.28)');
    expect(word(11641, 1).style.transform).toBe('scaleY(1)');
    expect(atWhisper(11645).querySelector('[data-whisper-script-sheet]')).not.toBeNull();
    expect(atWhisper(11646).querySelector('[data-whisper-script-sheet]')).toBeNull();
  });

  it('switches the replacement copy in the complete correction example', () => {
    const exampleAt = (frame: number) => {
      clock.frame = frame;
      return new DOMParser().parseFromString(renderToStaticMarkup(<ScriptCorrectionExample correctionCopy={[
        {time:'00:00:02,100',before:'Use ',error:'Motion',correct:'Remotion',after:' to render'},
        {time:'00:00:05,200',before:'Set ',error:'ratioo',correct:'ratio',after:' first'},
        {time:'00:00:08,300',before:'Add ',error:'captionn',correct:'caption',after:' last'},
      ]}/>), 'text/html');
    };
    const original = exampleAt(181);
    expect(original.querySelector('[data-whisper-correction-word]')?.textContent).toBe('Motion');
    const first = exampleAt(182);
    expect(first.querySelector('[data-whisper-correction-word]')?.textContent).toBe('Remotion');
    expect(first.querySelector('[data-whisper-correction]')?.textContent).toContain('Use Remotion to render');
    expect(Array.from(exampleAt(201).querySelectorAll('[data-whisper-correction-word]'), word => word.textContent))
      .toEqual(['Remotion','ratio','caption']);
  });
});
