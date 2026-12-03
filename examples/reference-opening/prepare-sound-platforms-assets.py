"""Extract only the website panes used in the audio directory scene."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2
import numpy as np


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'sound-platforms'


def platform_pane(image):
    return image[328:843, 397:1523]


def search_pane(image):
    pane = image[471:1000, 110:1019].copy()
    # Detect the narration pill from its solid dark fill. Restore just the
    # covered corner; the new scene draws the narration above it again.
    source = image[949:1030, 510:1500]
    fill = cv2.inRange(source, (38, 34, 29), (88, 80, 72))
    _, _, stats, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(
        fill, cv2.MORPH_CLOSE, np.ones((7, 7), dtype=np.uint8)))
    captions = [(x, y, w, h) for x, y, w, h, _ in stats[1:] if w > 120 and h > 39]
    if captions:
        x, y, width, height = max(captions, key=lambda bounds: bounds[2])
        left = max(0, x + 510 - 110 - 3)
        right = min(pane.shape[1], left + width + 6)
        top = max(0, y + 949 - 471 - 3)
        bottom = min(pane.shape[0], top + height + 6)
        if right > left and bottom > top:
            pane[top:bottom, left:right] = cv2.flip(pane[top - (bottom - top):top, left:right], 0)
    return pane


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    try:
        if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
                capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
            raise ValueError('The crops require a 1920×1080 source at 30 fps')
        media.OUTPUT.mkdir(parents=True, exist_ok=True)
        for name, frame in (('pixabay', 20481), ('freesound', 20557)):
            image = platform_pane(media.read_frame(capture, frame))
            media.save_image(f'{name}.jpg', cv2.resize(image, (854, 390), interpolation=cv2.INTER_AREA))

        windows = (
            ('envato', 20154, 20274, (854, 390), platform_pane),
            ('mixkit', 20301, 20450, (854, 390), platform_pane),
            ('search', 20740, 21165, (780, 454), search_pane),
        )
        for name, start, end, size, crop in windows:
            media.save_image(f'{name}-first.jpg', cv2.resize(crop(media.read_frame(capture, start)), size))
            last = media.export_window(capture, f'{name}.mp4', start, end, size, crop)
            media.save_image(f'{name}-last.jpg', last)
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
