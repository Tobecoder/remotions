"""Extract replaceable media for the Skill showcase from the supplied reference."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2
import numpy as np

# Use the same frame-accurate encoder as the preceding segment.
media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'skill-showcase'

WINDOWS = (
    ('documentary', 15378, 15411, (262, 223, 1134, 711), (640, 360)),
    ('ink-roof', 15428, 15443, (1006, 305, 1778, 735), (576, 324)),
    ('ink-roof-framed', 15483, 15519, (1366, 305, 1778, 735), (308, 324)),
    ('pop-up-book', 15456, 15523, (564, 476, 1356, 916), (576, 324)),
    ('moon', 15533, 15566, (524, 274, 1396, 761), (640, 360)),
    ('pixel-art', 15725, 15778, (327, 206, 1593, 913), (768, 432)),
    ('oil-painting', 15793, 15814, (323, 208, 1598, 915), (768, 432)),
    ('water-lilies', 15821, 15847, (323, 208, 1598, 915), (768, 432)),
)


def export(capture, name, start, end, box, size, focus=None):
    x, y, right, bottom = box
    frame = start

    def extract(image):
        nonlocal frame
        window = image[y:bottom, x:right]
        if focus is not None and 15925 <= frame < 16028:
            active = next((index for index, stop in enumerate((15949, 15973, 16002, 16028)) if frame < stop))
            if focus != active:
                window = np.clip((window.astype(np.float32) - 28) / 0.56 + 28, 0, 255).astype(np.uint8)
        frame += 1
        return window

    first = cv2.resize(extract(media.read_frame(capture, start)), size, interpolation=cv2.INTER_AREA)
    media.save_image(f'{name}-first.jpg', first)
    frame = start
    last = media.export_window(capture, f'{name}.mp4', start, end, size, extract)
    media.save_image(f'{name}-last.jpg', last)


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
            capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
        raise ValueError('The crops require the 1920×1080, 30 fps reference')
    media.OUTPUT.mkdir(parents=True, exist_ok=True)
    try:
        grid = media.read_frame(capture, 15330)
        rows = []
        for row in range(6):
            tiles = []
            for col in range(11):
                x, y = round(126.5 + col * 152.6), round(228.5 + row * 112.45)
                tiles.append(grid[y + 3:y + 97, x + 3:x + 139])
            rows.append(np.hstack(tiles))
        media.save_image('lemo-styles.jpg', np.vstack(rows))

        for name, start, end, box, size in WINDOWS:
            export(capture, name, start, end, box, size)

        for index in range(8):
            x, y = 124 + (index % 4) * 423, 258 + (index // 4) * 302
            export(capture, f'format-{index}', 15868, 16027, (x + 7, y + 6, x + 396, y + 221), (384, 216), focus=index)
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
