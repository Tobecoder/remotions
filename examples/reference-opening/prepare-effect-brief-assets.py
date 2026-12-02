"""Extract the media inside the effect brief and Skill example cards."""

import argparse
from pathlib import Path
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np


OUTPUT = Path(__file__).parent / 'public' / 'effect-brief'


def read_frame(capture, frame):
    capture.set(cv2.CAP_PROP_POS_FRAMES, frame)
    ok, image = capture.read()
    if not ok:
        raise RuntimeError(f'Unable to read frame {frame}')
    return image


def save_image(name, image):
    if not cv2.imwrite(str(OUTPUT / name), image, [cv2.IMWRITE_JPEG_QUALITY, 92]):
        raise OSError(f'Unable to save {name}')


def export_window(capture, file, start, end, size, crop):
    capture.set(cv2.CAP_PROP_POS_FRAMES, start)
    width, height = size
    command = [
        imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error',
        '-f', 'rawvideo', '-pixel_format', 'bgr24', '-video_size', f'{width}x{height}',
        '-framerate', '30', '-i', '-', '-an', '-c:v', 'libx264', '-crf', '20',
        '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(OUTPUT / file),
    ]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(start, end):
            ok, image = capture.read()
            if not ok:
                raise RuntimeError(f'Unable to read frame {frame}')
            content = cv2.resize(crop(image), size, interpolation=cv2.INTER_AREA)
            encoder.stdin.write(content.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError(f'Unable to encode {file}')
    return content


def gallery_content(image):
    # The episode subtitle overlaps the bottom of this window. Extend the lower
    # edge of the visible recording with a blurred continuation below that line.
    window = image[151:949, 160:1760]
    lower_edge = cv2.flip(window[-114:], 0)
    return np.vstack((window, cv2.GaussianBlur(lower_edge, (41, 41), 0)))


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
            capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
        raise ValueError('The crops require the 1920×1080, 30 fps reference')
    OUTPUT.mkdir(parents=True, exist_ok=True)
    try:
        def tutorial_content(image):
            return image[256:712, 554:1366]

        for frame, name in [(14631, 'first-review.jpg'), (14682, 'second-review.jpg')]:
            save_image(name, tutorial_content(read_frame(capture, frame)))

        question = read_frame(capture, 14478)[124:374, 734:1182].copy()
        gray = cv2.cvtColor(question, cv2.COLOR_BGR2GRAY)
        mask = np.zeros_like(gray)
        mask[53:164, 180:275] = (gray[53:164, 180:275] < 155).astype(np.uint8) * 255
        mask = cv2.dilate(mask, np.ones((13, 13), dtype=np.uint8))
        save_image('question-art.jpg', cv2.inpaint(question, mask, 15, cv2.INPAINT_TELEA))

        def draft_content(image):
            return image[224:680, 554:1366]

        save_image('draft-first.jpg', draft_content(read_frame(capture, 14791)))
        export_window(capture, 'draft.mp4', 14791, 14827, (812, 456), draft_content)

        last_gallery_frame = export_window(capture, 'gallery-scroll.mp4', 14827, 14964, (800, 456), gallery_content)
        save_image('gallery-last.jpg', last_gallery_frame)

        # The atlas contains addressable crops of 84 individual thumbnails.
        # Layout, selection borders, fades and foreground cards are composited in React.
        wall = read_frame(capture, 15016)
        rows = []
        for row in range(7):
            cells = []
            for col in range(12):
                x, y = round(3 + col * 160.2), round(133 + row * 112.2)
                cells.append(cv2.resize(wall[y + 3:y + 97, x + 3:x + 148], (144, 96), interpolation=cv2.INTER_AREA))
            rows.append(np.hstack(cells))
        save_image('style-tiles.jpg', np.vstack(rows))
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
