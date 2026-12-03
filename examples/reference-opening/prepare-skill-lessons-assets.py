"""Extract the recordings shown inside the two audio demonstration windows."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2
import numpy as np


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'skill-lessons'


def synth_recording(image):
    return image[307:781, 915:1790]


def tools_crop(clean_frame):
    # The narration subtitle clears the browser when it shrinks. Map the
    # unobstructed lower strip back into the browser's original proportions.
    clean = cv2.resize(clean_frame[384:908, 210:1222], (1098, 566))
    patch = clean[474:566, 516:1064].astype(np.float32)
    mask = np.zeros(patch.shape[:2], dtype=np.float32)
    mask[4:89, 5:535] = 1
    feather = cv2.GaussianBlur(mask, (7, 7), 0)[..., None]

    def crop(image):
        recording = image[472:1038, 170:1268].copy()
        target = recording[474:566, 516:1064]
        # Match the scene's dimmed toolbar before the exit fade.
        difference = np.median(target[:, -10:].astype(np.float32) - patch[:, -10:], axis=(0, 1))
        restored = np.clip(patch + difference, 0, 255)
        target[:] = np.round(restored * feather + target * (1 - feather)).astype(np.uint8)
        return recording

    return crop


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    try:
        if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
                capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
            raise ValueError('The crops require a 1920×1080 source at 30 fps')
        media.OUTPUT.mkdir(parents=True, exist_ok=True)
        tools_recording = tools_crop(media.read_frame(capture, 19518))
        windows = (
            ('synth', 19222, 19429, (768, 416), synth_recording),
            ('tools', 19442, 19514, (768, 396), tools_recording),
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
