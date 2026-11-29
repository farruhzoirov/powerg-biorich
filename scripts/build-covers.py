# Usage: python3 scripts/build-covers.py public/images/products   (needs opencv-python, numpy, pillow)
"""Cut each product's cover photo out of its background and place it on one shared canvas:
same canvas size, same max product box, same centre point, same synthetic shadow."""
import sys, cv2, numpy as np
from PIL import Image, ImageFilter, ImageDraw

ROOT = sys.argv[1]
SRC = {
    "supermind-kids": "image-1.webp", "cafe-7": "image-4.webp", "lime-shot": "image-0.webp",
    "double-g": "image-4.webp", "mango": "image-1.webp", "teh-tarik": "image-3.webp",
    "echki-suti-kukuni": "image-3.webp", "berry": "image-0.webp", "mc-8": "image-2.webp",
    "keto-coffee": "image-3.webp",
}
CW, CH = 1600, 1200            # canvas
MAX_W, MAX_H = 0.56 * CW, 0.66 * CH   # product must fit inside this box
CX, CY = CW / 2, CH * 0.47     # every product is centred on this point


# Light boxes on light backgrounds: give grabCut the box outline (original pixels) and mark its core as sure product.
HINT = {
    "cafe-7": (420, 188, 800, 742),
    "double-g": (500, 208, 778, 730),
    "echki-suti-kukuni": (386, 140, 762, 706),
}


def segment_hint(img, box):
    h, w = img.shape[:2]
    x0, y0, x1, y1 = box
    mask = np.full((h, w), cv2.GC_BGD, np.uint8)
    mask[y0:y1, x0:x1] = cv2.GC_PR_FGD
    ix, iy = int((x1 - x0) * 0.035), int((y1 - y0) * 0.035)
    mask[y0 + iy:y1 - iy, x0 + ix:x1 - ix] = cv2.GC_FGD
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(img, mask, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    m = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, cc, st, _ = cv2.connectedComponentsWithStats(m)
    keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
    m = np.where(cc == keep, 255, 0).astype(np.uint8)
    return cv2.GaussianBlur(m, (5, 5), 0)


def segment(img):
    h, w = img.shape[:2]
    s = 900 / max(h, w)
    small = cv2.resize(img, (int(w * s), int(h * s)), interpolation=cv2.INTER_AREA)
    lab = cv2.cvtColor(small, cv2.COLOR_BGR2LAB).astype(np.float32)
    border = np.concatenate([lab[:8].reshape(-1, 3), lab[-8:].reshape(-1, 3), lab[:, :8].reshape(-1, 3), lab[:, -8:].reshape(-1, 3)])
    bg = np.median(border, axis=0)
    dist = np.linalg.norm(lab - bg, axis=2)
    rough = (dist > 28).astype(np.uint8)
    rough = cv2.morphologyEx(rough, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab_cc, stats, _ = cv2.connectedComponentsWithStats(rough)
    i = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    x, y, bw, bh = stats[i, :4]
    pad = 12
    rect = (max(x - pad, 1), max(y - pad, 1), min(bw + 2 * pad, small.shape[1] - x), min(bh + 2 * pad, small.shape[0] - y))
    mask = np.zeros(small.shape[:2], np.uint8)
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(small, mask, rect, bgd, fgd, 6, cv2.GC_INIT_WITH_RECT)
    m = np.where((mask == 1) | (mask == 3), 255, 0).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    n, cc, st, _ = cv2.connectedComponentsWithStats(m)
    keep = 1 + np.argmax(st[1:, cv2.CC_STAT_AREA])
    m = np.where(cc == keep, 255, 0).astype(np.uint8)
    # fill holes
    ff = m.copy(); cv2.floodFill(ff, None, (0, 0), 255); m = m | cv2.bitwise_not(ff)
    m = cv2.resize(m, (w, h), interpolation=cv2.INTER_LINEAR)
    m = cv2.GaussianBlur(m, (5, 5), 0)
    return m


def build(slug, fname):
    path = f"{ROOT}/{slug}/{fname}"
    img = cv2.imread(path)
    m = segment_hint(img, HINT[slug]) if slug in HINT else segment(img)
    ys, xs = np.where(m > 128)
    x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    prod = Image.fromarray(np.dstack([rgb, m])[y0:y1 + 1, x0:x1 + 1], "RGBA")
    pw, ph = prod.size
    k = min(MAX_W / pw, MAX_H / ph)
    nw, nh = int(pw * k), int(ph * k)
    prod = prod.resize((nw, nh), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.6, percent=60, threshold=2))
    canvas = Image.new("RGB", (CW, CH), (255, 255, 255))
    px, py = int(CX - nw / 2), int(CY - nh / 2)
    # contact shadow under the product
    sh = Image.new("L", (CW, CH), 0)
    ImageDraw.Draw(sh).ellipse([px + nw * 0.06, py + nh - 14, px + nw * 0.94, py + nh + 30], fill=120)
    sh = sh.filter(ImageFilter.GaussianBlur(22))
    canvas.paste(Image.new("RGB", (CW, CH), (60, 70, 85)), (0, 0), sh)
    canvas.paste(prod, (px, py), prod)
    out = f"{ROOT}/{slug}/cover.webp"
    canvas.save(out, quality=90)
    return out, (nw, nh)


for slug, f in SRC.items():
    print(slug, build(slug, f))
