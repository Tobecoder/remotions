"""Extract the moving content inside the director Skill sample windows."""

import argparse
from importlib import import_module
import json
from pathlib import Path

import cv2
import numpy as np


media = import_module('prepare-effect-brief-assets')
media.OUTPUT = Path(__file__).parent / 'public' / 'director-samples'
FLIGHT_POSES = json.loads(Path(__file__).with_name('stickman-flight-poses.json').read_text(encoding='utf-8'))
FLIGHT_REPAIRS = {
    'stickman-main': (('cave', 16620), ('cartoon', 16651)),
    'stickman-color': (('cave', 16620), ('cartoon', 16651)),
}

WINDOWS = (
    ('vox-tang', 16038, 16150, (322, 204, 1599, 917), (768, 432)),
    ('vox-result', 16178, 16270, (1067, 333, 1823, 755), (576, 324)),
    ('handdraw', 16338, 16413, (105, 230, 1008, 735), (576, 324)),
    ('whiteboard', 16350, 16413, (1067, 332, 1823, 755), (480, 270)),
    ('stickman-stage', 16417, 16598, (153, 191, 1763, 1080), (960, 530)),
    ('stickman-main', 16612, 16693, (114, 250, 877, 675), (576, 324)),
    ('stickman-color', 16613, 16693, (922, 251, 1359, 495), (384, 216)),
    ('stickman-cave', 16634, 16693, (1389, 250, 1823, 496), (384, 216)),
    ('stickman-cartoon', 16668, 16693, (920, 548, 1359, 788), (384, 216)),
)


def remove_episode_caption(image):
    # In the large preview the episode subtitle overlays the grayscale floor.
    # Remove the navy caption so a replacement subtitle can sit on top.
    roi = image[940:1041, 625:1295]
    blue, green, red = (channel.astype(np.int16) for channel in cv2.split(roi))
    navy = ((blue - green > 6) & (green - red > 3) & (blue > 34) & (blue < 108)).astype(np.uint8)
    contours, _ = cv2.findContours(navy, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not contours:
        return
    shape = max(contours, key=cv2.contourArea)
    if cv2.contourArea(shape) > 2500:
        mask = np.zeros(roi.shape[:2], dtype=np.uint8)
        cv2.fillConvexPoly(mask, cv2.convexHull(shape), 255)
        mask = cv2.dilate(mask, np.ones((7, 7), dtype=np.uint8))
        roi[:] = cv2.inpaint(roi, mask, 4, cv2.INPAINT_TELEA)


def export(capture, name, start, end, box, size):
    x, y, right, bottom = box
    repairs = [(np.asarray(FLIGHT_POSES[flight]), media.read_frame(capture, clean)[y:bottom, x:right].copy())
               for flight, clean in FLIGHT_REPAIRS.get(name, ())]
    frame = start

    def crop(image):
        nonlocal frame
        if name == 'stickman-stage':
            remove_episode_caption(image)
        window = image[y:bottom, x:right]
        for poses, clean in repairs:
            if poses[0, 0] <= frame <= poses[-1, 0]:
                remove_flying_card(window, clean, poses, frame, x, y)
        frame += 1
        return window

    preview = cv2.resize(crop(media.read_frame(capture, start)), size, interpolation=cv2.INTER_AREA)
    media.save_image(f'{name}-first.jpg', preview)
    frame = start
    last = media.export_window(capture, f'{name}.mp4', frame, end, size, crop)
    media.save_image(f'{name}-last.jpg', last)


def remove_flying_card(window, clean, poses, frame, left, top):
    # Replace only the portion of this video window obscured by a flying card.
    # The Remotion layer adds that card back at the measured position.
    frames, xs, ys, angles = poses.T
    center = (np.interp(frame, frames, xs) * 2.4 - left, np.interp(frame, frames, ys) * 2.4 - top)
    angle = np.interp(frame, frames, angles)
    corners = cv2.boxPoints((center, (185 * 2.4 + 26, 104 * 2.4 + 26), angle))
    mask = np.zeros(window.shape[:2], dtype=np.uint8)
    cv2.fillConvexPoly(mask, np.rint(corners).astype(np.int32), 255)
    if mask.any():
        weight = cv2.GaussianBlur(mask, (11, 11), 0).astype(np.float32)[..., None] / 255
        window[:] = np.rint(window * (1 - weight) + clean * weight).astype(np.uint8)


def export_portrait(capture):
    size = (240, 440)
    target = np.float32([(0, 0), (239, 0), (239, 439), (0, 439)])
    # The first appearance is too small for reliable feature matching.
    first_quad = np.float32([(1640, 386), (1698, 398), (1669, 507), (1614, 494)])
    first_transform = cv2.getPerspectiveTransform(first_quad, target)
    reference_quad = np.float32([(1527, 173), (1818, 189), (1794, 718), (1505, 707)])
    reference = cv2.warpPerspective(media.read_frame(capture, 16282),
                                    cv2.getPerspectiveTransform(reference_quad, target), size)
    sift = cv2.SIFT_create(1000, contrastThreshold=.02)
    source_points, descriptors = sift.detectAndCompute(reference, None)
    matcher = cv2.BFMatcher(cv2.NORM_L2)
    frame = 16269

    def straighten(image):
        nonlocal frame
        if frame == 16269:
            transform = first_transform
        else:
            # Track the artwork as the phone expands and rocks. The robust fit
            # rejects the moving paper pieces and the landscape behind it.
            points, content = sift.detectAndCompute(image[125:812, 1430:1870], None)
            matches = [best for best, next_best in matcher.knnMatch(descriptors, content, k=2)
                       if best.distance < .73 * next_best.distance]
            if len(matches) < 8:
                raise RuntimeError(f'Unable to track the portrait on frame {frame}')
            origin = np.float32([source_points[match.queryIdx].pt for match in matches])
            destination = np.float32([points[match.trainIdx].pt for match in matches]) + (1430, 125)
            pose, inliers = cv2.findHomography(origin, destination, cv2.RANSAC, 2.6)
            if pose is None or inliers.sum() < 8:
                raise RuntimeError(f'Unable to locate the portrait on frame {frame}')
            transform = np.linalg.inv(pose)
        frame += 1
        return cv2.warpPerspective(image, transform, size)

    first = cv2.warpPerspective(media.read_frame(capture, frame), first_transform, size)
    media.save_image('vox-phone-first.jpg', first)
    last = media.export_window(capture, 'vox-phone.mp4', frame, 16322, size, straighten)
    media.save_image('vox-phone-last.jpg', last)


def main(source):
    capture = cv2.VideoCapture(str(source))
    if not capture.isOpened():
        raise FileNotFoundError(source)
    if (capture.get(cv2.CAP_PROP_FRAME_WIDTH), capture.get(cv2.CAP_PROP_FRAME_HEIGHT),
            capture.get(cv2.CAP_PROP_FPS)) != (1920, 1080, 30):
        raise ValueError('The crops require the 1920×1080, 30 fps source')
    media.OUTPUT.mkdir(parents=True, exist_ok=True)
    try:
        for window in WINDOWS:
            export(capture, *window)

        export_portrait(capture)
        process = media.read_frame(capture, 16282)
        silk = media.read_frame(capture, 16320)
        media.save_image('vox-silk-left.jpg', silk[333:755, 1067:1495])
        media.save_image('video-icon.jpg', process[420:573, 425:559])
    finally:
        capture.release()


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    main(parser.parse_args().source)
