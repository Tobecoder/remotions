"""Isolate the seven share-card covers while leaving their motion to Remotion."""

import argparse
from importlib import import_module
from pathlib import Path

import cv2
import numpy as np


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'sound-library-finale'

# Interior corners in a half-resolution reference frame, clockwise.
CORNERS = (
    ((436, 116), (544, 120), (539, 268), (431, 264)),
    ((562, 137), (669, 140), (666, 287), (558, 284)),
    ((689, 116), (797, 120), (792, 268), (683, 264)),
    ((815, 137), (923, 140), (920, 287), (812, 284)),
    ((435, 300), (542, 301), (540, 450), (433, 448)),
    ((562, 321), (670, 324), (666, 470), (558, 466)),
    ((689, 300), (797, 304), (792, 451), (683, 447)),
)


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    try:
        if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
                capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
            raise ValueError('The crops require a 1920×1080 source at 30 fps')
        frame = media.read_frame(capture, 21884)
        width, height = 180, 250
        target = np.float32(((0, 0), (width - 1, 0), (width - 1, height - 1), (0, height - 1)))
        media.OUTPUT.mkdir(parents=True, exist_ok=True)
        for index, corners in enumerate(CORNERS):
            transform = cv2.getPerspectiveTransform(np.float32(corners) * 2, target)
            cover = cv2.warpPerspective(frame, transform, (width, height), flags=cv2.INTER_CUBIC)
            media.save_image(f'cover-{index + 1}.jpg', cover)
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
