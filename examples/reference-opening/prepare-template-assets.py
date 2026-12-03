"""Extract the media inside the template showcase windows."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2
import numpy as np


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'template-showcase'

MG_RECT = (277, 170, 1643, 936)
WINDOWS = (
    ('motion-wide', 16699, 16925, (323, 228, 1597, 930), (768, 432)),
    ('motion-portrait-solo', 16933, 16949, None, (288, 512)),
    ('motion-portrait-left', 16954, 16977, (535, 225, 922, 932), (288, 512)),
    ('motion-portrait-right', 16954, 16977, (1000, 226, 1388, 932), (288, 512)),
    ('mg-glass', 17256, 17374, MG_RECT, (768, 432)),
    ('mg-illustration', 17382, 17391, MG_RECT, (768, 432)),
    ('mg-tiles', 17400, 17410, MG_RECT, (768, 432)),
    ('mg-depth', 17415, 17422, MG_RECT, (768, 432)),
    ('mg-geometry', 17429, 17437, MG_RECT, (768, 432)),
    ('mg-type', 17446, 17453, MG_RECT, (768, 432)),
    ('mg-collage', 17459, 17466, MG_RECT, (768, 432)),
)


def straighten_portrait(image, size):
    left, top = 420, 108
    roi = cv2.cvtColor(image[top:1080, left:1495], cv2.COLOR_BGR2GRAY)
    mask = (roi < 125).astype(np.uint8)
    # The episode subtitle can overlap the rotating frame's lower edge.
    mask[947 - top:1037 - top, 735 - left:1185 - left] = 0
    mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, np.ones((13, 13), np.uint8))
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        raise RuntimeError('The rotating portrait boundary was not found')
    corners = cv2.boxPoints(cv2.minAreaRect(max(contours, key=cv2.contourArea))) + (left, top)
    ordered = sorted(corners, key=lambda point: point[1])
    top_left, top_right = sorted(ordered[:2], key=lambda point: point[0])
    bottom_left, bottom_right = sorted(ordered[2:], key=lambda point: point[0])
    source = np.float32([
        top_left + .035 * (top_right - top_left) + .025 * (bottom_left - top_left),
        top_right + .035 * (top_left - top_right) + .025 * (bottom_right - top_right),
        bottom_right + .035 * (bottom_left - bottom_right) + .025 * (top_right - bottom_right),
        bottom_left + .035 * (bottom_right - bottom_left) + .025 * (top_left - bottom_left),
    ])
    width, height = size
    target = np.float32([(0, 0), (width - 1, 0), (width - 1, height - 1), (0, height - 1)])
    if source[:, 1].max() > 947:
        image = image.copy()
        image[947:1037, 735:1185] = (25, 17, 15)
    return cv2.warpPerspective(image, cv2.getPerspectiveTransform(source, target), size)


def export(capture, name, start, end, box, size):
    def crop(image):
        if box is None:
            return straighten_portrait(image, size)
        left, top, right, bottom = box
        window = image[top:bottom, left:right]
        if name.startswith('mg-') and name != 'mg-glass':
            mask = np.zeros(window.shape[:2], np.uint8)
            mask[7:105, 7:(236 if name == 'mg-type' else 167)] = 255
            return cv2.inpaint(window, mask, 5, cv2.INPAINT_TELEA)
        return window

    first = cv2.resize(crop(media.read_frame(capture, start)), size, interpolation=cv2.INTER_AREA)
    media.save_image(f'{name}-first.jpg', first)
    last = media.export_window(capture, f'{name}.mp4', start, end, size, crop)
    media.save_image(f'{name}-last.jpg', last)


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
            capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
        raise ValueError('The crops require a 1920×1080 source at 30 fps')
    media.OUTPUT.mkdir(parents=True, exist_ok=True)
    try:
        for window in WINDOWS:
            export(capture, *window)
        deck = media.read_frame(capture, 16998)
        media.save_image('shot-deck.jpg', deck[357:610, 755:1167])
        # Each slot is cropped once it has landed. The traveling cards and the
        # growing stack are rendered separately, so there is no second image.
        for index in range(10):
            col, row = index % 5, index // 5
            x = (87, 397, 707, 1017, 1327)[col]
            y = 234 + row * 326 + (32 if col in (1, 3) else 0)
            export(capture, f'shot-{index}', 17094, 17247, (x + 9, y + 8, x + 282, y + 197), (288, 204))
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
