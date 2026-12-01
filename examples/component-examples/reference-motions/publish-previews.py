from pathlib import Path
import argparse
import json
import shutil
import subprocess

import cv2
import imageio_ffmpeg


FOLDER = Path(__file__).resolve().parent
ROOT = FOLDER.parents[2]
SOURCE = ROOT / '.verification' / 'reference-opening' / 'segments'
OUTPUT = ROOT / 'apps' / 'catalog' / 'public' / 'examples'


def publish(clip, starts, ffmpeg):
    source = SOURCE / f'{clip["segment"]}.mp4'
    if not source.is_file():
        raise FileNotFoundError(f'Export the source segment first: {source}')
    start = clip['startFrame'] - starts[clip['segment']]
    end = clip['endFrame'] - starts[clip['segment']]
    video = OUTPUT / f'{clip["id"]}.mp4'
    poster = OUTPUT / f'{clip["id"]}.jpg'
    subprocess.run([ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-i', str(source), '-an',
                    '-vf', f'trim=start_frame={start}:end_frame={end},settb=1/30,setpts=N,scale=1280:720:flags=lanczos',
                    '-c:v', 'libx264', '-crf', '21', '-r', '30', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(video)], check=True)
    subprocess.run([ffmpeg, '-hide_banner', '-loglevel', 'error', '-y', '-i', str(video),
                    '-vf', f'select=eq(n\\,{clip["posterFrame"]})', '-frames:v', '1', '-q:v', '2', str(poster)], check=True)
    capture = cv2.VideoCapture(str(video))
    assert capture.isOpened()
    assert capture.get(cv2.CAP_PROP_FPS) == 30
    count = 0
    while True:
        ok, frame = capture.read()
        if not ok:
            break
        assert frame.shape[:2] == (720, 1280)
        count += 1
    capture.release()
    assert count == end - start, f'{video}: expected {end - start} frames, decoded {count}'
    assert cv2.imread(str(poster)).shape[:2] == (720, 1280)
    print(f'{clip["id"]}: {count} frames', flush=True)


def main(through_segment, requested_clips):
    clips = json.loads((FOLDER / 'clips.json').read_text(encoding='utf-8'))
    segments = json.loads((ROOT / 'examples/reference-opening/segments.json').read_text(encoding='utf-8'))
    starts = {segment['id']: segments[index - 1]['endFrame'] if index else 0 for index, segment in enumerate(segments)}
    unknown = requested_clips - {clip['id'] for clip in clips}
    if unknown:
        raise SystemExit('Unknown clip IDs: ' + ', '.join(sorted(unknown)))
    OUTPUT.mkdir(parents=True, exist_ok=True)
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    for clip in clips:
        if int(clip['segment'].split('-')[0]) <= through_segment and (not requested_clips or clip['id'] in requested_clips):
            publish(clip, starts, ffmpeg)
    shutil.copyfile(FOLDER / 'README.md', OUTPUT / 'reference-motions.md')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Publish previews from exported reference segments.')
    selection = parser.add_mutually_exclusive_group()
    selection.add_argument('--through-segment', type=int, default=99)
    selection.add_argument('--clip', nargs='+', default=[], metavar='ID')
    args = parser.parse_args()
    main(args.through_segment, set(args.clip))
