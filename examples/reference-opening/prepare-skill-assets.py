from pathlib import Path
import argparse
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np


PUBLIC = Path(__file__).parent / 'public' / 'skill-design'
THUMBNAILS = [
    (12691, [(71, 366), (237, 380), (230, 484), (63, 471)]),
    (12693, [(183, 341), (322, 330), (333, 405), (192, 419)]),
    (12698, [(249, 224), (405, 235), (399, 332), (242, 320)]),
    (12701, [(365, 227), (519, 224), (520, 316), (364, 318)]),
    (12706, [(473, 187), (625, 201), (617, 295), (467, 283)]),
    (12711, [(586, 225), (757, 226), (756, 327), (583, 327)]),
    (12713, [(669, 321), (813, 338), (802, 433), (651, 414)]),
    (12724, [(722, 415), (892, 435), (881, 534), (712, 516)]),
]
FLIP_WINDOWS = [
    (13142, [(730, 171), (1796, 114), (1829, 709), (767, 777)], [
        [(1462, 178), (1810, 107), (1829, 286), (1710, 321), (1539, 255)],
        [(727, 660), (850, 662), (867, 777), (735, 802)],
    ]),
    (13151, [(800, 127), (1809, 191), (1765, 755), (759, 688)], [
        [(1114, 127), (1344, 136), (1328, 233), (1156, 235)],
        [(1643, 112), (1794, 158), (1725, 211), (1601, 176)],
    ]),
    (13179, [(720, 184), (1789, 103), (1839, 683), (754, 775)], [
        [(967, 118), (1310, 95), (1294, 155), (978, 192)],
        [(1745, 178), (1819, 128), (1900, 182), (1781, 263)],
        [(1802, 392), (1897, 364), (1915, 525), (1819, 527)],
    ]),
    (13203, [(749, 114), (1832, 158), (1794, 765), (728, 727)], [
        [(1452, 119), (1530, 106), (1571, 145), (1541, 211), (1446, 183)],
    ]),
    (13235, [(788, 174), (1775, 141), (1774, 703), (774, 741)], [
        [(759, 182), (866, 161), (878, 264), (793, 333), (742, 300)],
        [(1578, 164), (1655, 126), (1752, 135), (1682, 211), (1588, 213)],
        [(1713, 664), (1788, 623), (1839, 723), (1757, 756)],
    ]),
    (13245, [(789, 169), (1793, 180), (1781, 738), (766, 716)], [
        [(1360, 114), (1514, 112), (1505, 221), (1380, 213)],
    ]),
    (13212, [(743, 184), (1794, 122), (1821, 691), (774, 755)], [
        [(751, 161), (864, 129), (949, 182), (823, 253)],
        [(1109, 114), (1234, 98), (1246, 164), (1130, 179)],
        [(1544, 125), (1625, 89), (1687, 155), (1614, 199)],
        [(856, 718), (935, 672), (1029, 726), (968, 789)],
    ]),
]
SLIDE_MARGIN_REPAIRS = [
    [(0, 33, 21, 98), (0, 318, 75, 476), (156, 438, 264, 495), (852, 24, 880, 152), (842, 401, 880, 495)],
    [(466, 468, 552, 495)],
    [(0, 0, 880, 6), (147, 0, 424, 47), (842, 0, 880, 143), (848, 233, 880, 349)],
    [(0, 344, 33, 439), (527, 0, 591, 31)],
    [(0, 27, 55, 98), (845, 0, 880, 100), (845, 400, 880, 495)],
    [(0, 0, 880, 7)],
    [(0, 0, 171, 46), (285, 0, 436, 39), (89, 457, 171, 495)],
]


def rectified(image, corners, size):
    width, height = size
    target = np.float32([(0, 0), (width - 1, 0), (width - 1, height - 1), (0, height - 1)])
    transform = cv2.getPerspectiveTransform(np.float32(corners), target)
    return cv2.warpPerspective(image, transform, size, borderMode=cv2.BORDER_REPLICATE)


def write_jpg(path, image):
    if not cv2.imwrite(str(path), image, [cv2.IMWRITE_JPEG_QUALITY, 93]):
        raise OSError(f'Unable to write {path}')


def clean_arch_overlap(frame, crop):
    # The two rightmost cards cross the window edge. Clear their footprint so
    # the stage can move each card independently over the video.
    mask = np.zeros((586, 176), dtype=np.uint8)
    for index, (center_x, center_y, start, angle) in enumerate(((749, 350, 12711, 7), (800, 470, 12715, 6))):
        if not start <= frame <= 12934:
            continue
        arrival = min(1, (frame - start) / 10)
        falling = max(0, frame - (12917 if index == 0 else 12920))
        x = center_x - 760 - 64 * (1 - arrival) + falling * 1.5
        y = center_y - 150 + 68 * (1 - arrival) + falling * falling * 5.6
        box = cv2.boxPoints(((x, y), (174 * (.5 + .5 * arrival), 119), angle + falling * 2.8))
        cv2.fillConvexPoly(mask, np.round(box).astype(np.int32), 255)
    if mask.any():
        left = crop[:, :176]
        crop[:, :176] = cv2.inpaint(left, mask, 6, cv2.INPAINT_TELEA)
    return crop


def encode_window(capture, start, end, bounds, output, clean=False):
    x, y, width, height = bounds
    capture.set(cv2.CAP_PROP_POS_FRAMES, start)
    command = [imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error', '-f', 'rawvideo',
               '-pixel_format', 'bgr24', '-video_size', f'{width}x{height}', '-framerate', '30',
               '-i', '-', '-an', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p',
               '-movflags', '+faststart', str(output)]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(start, end):
            ok, image = capture.read()
            if not ok:
                raise RuntimeError(f'Unable to read source frame {frame}')
            crop = image[y:y + height, x:x + width].copy()
            if clean:
                clean_arch_overlap(frame, crop)
            if frame == (end - 1 if clean else start):
                write_jpg(output.with_suffix('.jpg'), crop)
            encoder.stdin.write(crop.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError(f'Unable to encode {output}')


def write_stills(capture):
    for index, (frame, corners) in enumerate(THUMBNAILS):
        capture.set(cv2.CAP_PROP_POS_FRAMES, frame)
        ok, image = capture.read()
        if not ok:
            raise RuntimeError(f'Unable to read thumbnail frame {frame}')
        write_jpg(PUBLIC / f'sample-{index}.jpg', rectified(image, corners, (176, 108)))
    for index, (frame, corners, occlusions) in enumerate(FLIP_WINDOWS):
        capture.set(cv2.CAP_PROP_POS_FRAMES, frame)
        ok, image = capture.read()
        if not ok:
            raise RuntimeError(f'Unable to read slide frame {frame}')
        mask = np.zeros(image.shape[:2], dtype=np.uint8)
        for polygon in occlusions:
            cv2.fillConvexPoly(mask, np.int32(polygon), 255)
        slide = rectified(image, corners, (880, 495))
        repair = rectified(mask, corners, (880, 495))
        corrected = cv2.inpaint(slide, repair, 8, cv2.INPAINT_TELEA)
        paper = np.median(corrected[462:484, 710:780], axis=(0, 1)).astype(np.uint8)
        for left, top, right, bottom in SLIDE_MARGIN_REPAIRS[index]:
            corrected[top:bottom, left:right] = paper
        write_jpg(PUBLIC / f'flip-{index}.jpg', corrected)


def main(source, stills_only):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    PUBLIC.mkdir(exist_ok=True)
    write_stills(capture)
    if not stills_only:
        encode_window(capture, 12681, 13126, (760, 150, 1042, 586), PUBLIC / 'tutorial-recap.mp4', clean=True)
        encode_window(capture, 13517, 13566, (758, 146, 1048, 590), PUBLIC / 'tutorial-return.mp4')
    capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Extract the inner tutorial slides and individual Skill samples.')
    parser.add_argument('source', type=Path)
    parser.add_argument('--stills-only', action='store_true')
    args = parser.parse_args()
    main(args.source, args.stills_only)
