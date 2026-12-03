"""Extract the two technical diagrams and the five skill cover images."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'skill-collection'

DIAGRAMS = (
    ('watch', 17570, 17705, (133, 200, 994, 937), (640, 548)),
    ('factory', 17651, 17705, (1099, 303, 1815, 751), (560, 352)),
)


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
            capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
        raise ValueError('The crops require a 1920×1080 source at 30 fps')
    media.OUTPUT.mkdir(parents=True, exist_ok=True)
    try:
        for name, start, end, (left, top, right, bottom), size in DIAGRAMS:
            def crop(image):
                return image[top:bottom, left:right]

            media.save_image(f'{name}-first.jpg', cv2.resize(crop(media.read_frame(capture, start)), size))
            last = media.export_window(capture, f'{name}.mp4', start, end, size, crop)
            media.save_image(f'{name}-last.jpg', last)

        covers = media.read_frame(capture, 18030)
        for index, (left, top) in enumerate(((395, 696), (697, 687), (998, 686), (1300, 689), (1601, 696))):
            cover = covers[top + 5:top + 118, left + 6:left + 196]
            media.save_image(f'cover-{index}.jpg', cover)
        count = media.read_frame(capture, 16747)
        media.save_image('count-cover.jpg', cv2.resize(count[228:930, 323:1597], (220, 124)))
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
