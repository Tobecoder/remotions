"""Extract the artwork and the three isolated motion library clips."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'skill-adjustment'


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    try:
        if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
                capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
            raise ValueError('The crops require a 1920×1080 source at 30 fps')
        media.OUTPUT.mkdir(parents=True, exist_ok=True)
        sample = media.read_frame(capture, 18177)
        media.save_image('review-cover.jpg', sample[249:574, 699:1221])
        for index, start in enumerate((18809, 18814, 18820)):
            left = (124, 341, 558)[index]

            def crop(image):
                return image[648:763, left:left + 203]

            name = f'motion-{index}'
            media.save_image(f'{name}-first.jpg', crop(media.read_frame(capture, start)))
            last = media.export_window(capture, f'{name}.mp4', start, 18913, (202, 114), crop)
            media.save_image(f'{name}-last.jpg', last)
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
