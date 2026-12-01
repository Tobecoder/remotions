from pathlib import Path
import argparse
import subprocess

import cv2
import imageio_ffmpeg
import numpy as np


PUBLIC = Path(__file__).parent / 'public' / 'pilot'
TILES = [
    (13968, 100), (13968, 356), (14149, 615), (13653, 232), (13661, 254),
    (13675, 12), (13675, 269), (13675, 526), (13687, 398),
    (13700, 194), (13700, 450), (13700, 707), (13700, 963),
    (13724, 439), (13724, 695),
    *((13752, 22 + 256 * index) for index in range(7)),
]


def seek(capture, frame):
    capture.set(cv2.CAP_PROP_POS_FRAMES, frame)
    ok, image = capture.read()
    if not ok:
        raise RuntimeError(f'Unable to read source frame {frame}')
    return image


def write_jpg(name, image):
    if not cv2.imwrite(str(PUBLIC / name), image, [cv2.IMWRITE_JPEG_QUALITY, 93]):
        raise OSError(f'Unable to write {name}')


def encode_pilot(capture):
    start, end = 13962, 14133
    capture.set(cv2.CAP_PROP_POS_FRAMES, start)
    command = [imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error', '-f', 'rawvideo',
               '-pixel_format', 'bgr24', '-video_size', '770x434', '-framerate', '30',
               '-i', '-', '-an', '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p',
               '-movflags', '+faststart', str(PUBLIC / 'pilot.mp4')]
    with subprocess.Popen(command, stdin=subprocess.PIPE) as encoder:
        for frame in range(start, end):
            ok, image = capture.read()
            if not ok:
                raise RuntimeError(f'Unable to read source frame {frame}')
            window = image[469:903, 555:1325].copy()
            # The overlapping time range is rebuilt as part of the preview window.
            paper = np.median(window[14:49, 219:237], axis=(0, 1)).astype(np.uint8)
            window[10:51, 12:215] = paper
            if frame in (start, end - 1):
                write_jpg('pilot-first.jpg' if frame == start else 'pilot-last.jpg', window)
            encoder.stdin.write(window.tobytes())
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError('Unable to encode the pilot window')


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    PUBLIC.mkdir(exist_ok=True)
    for index, (frame, x) in enumerate(TILES):
        image = seek(capture, frame)
        write_jpg(f'tile-{index:02}.jpg', image[230:361, x + 4:x + 238])
    for index, frame in enumerate((13566, 13570)):
        image = seek(capture, frame)
        write_jpg(f'outgoing-{index}.jpg', image[147:735, 759:1805])
    encode_pilot(capture)
    capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Extract the individual thumbnails and pilot preview window.')
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
