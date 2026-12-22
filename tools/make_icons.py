"""Make the RADLAB app icons without any third-party libraries.

Draws the viewfinder corners, detector ring and amber target dot on a dark
navy background, then writes PNG files at the sizes a phone needs.
"""
import math
import os
import struct
import zlib

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "icons")
BASE = 512.0


def clamp(v, lo=0.0, hi=1.0):
    return lo if v < lo else hi if v > hi else v


def seg_dist(px, py, ax, ay, bx, by):
    dx, dy = bx - ax, by - ay
    l2 = dx * dx + dy * dy
    t = 0.0 if l2 == 0 else clamp(((px - ax) * dx + (py - ay) * dy) / l2)
    cx, cy = ax + t * dx, ay + t * dy
    return math.hypot(px - cx, py - cy)


# Corner marks (in 512-space coordinates).
INSET = 122.0
ARM = 72.0
CORNER_W = 22.0
CORNERS = [
    [(INSET, INSET), (INSET + ARM, INSET)], [(INSET, INSET), (INSET, INSET + ARM)],
    [(BASE - INSET, INSET), (BASE - INSET - ARM, INSET)], [(BASE - INSET, INSET), (BASE - INSET, INSET + ARM)],
    [(INSET, BASE - INSET), (INSET + ARM, BASE - INSET)], [(INSET, BASE - INSET), (INSET, BASE - INSET - ARM)],
    [(BASE - INSET, BASE - INSET), (BASE - INSET - ARM, BASE - INSET)], [(BASE - INSET, BASE - INSET), (BASE - INSET, BASE - INSET - ARM)],
]
RING_R = 92.0
RING_W = 21.0
DOT_R = 31.0

INK = (95, 212, 255)
RING_INK = (143, 230, 255)
AMBER = (255, 196, 107)


def sample(x, y):
    """Return an RGB colour for a point in 512-space."""
    d = math.hypot(x - BASE / 2, y - BASE / 2)
    # Flat deep navy background keeps the PNG files small.
    col = (7, 17, 32)

    # Viewfinder corners.
    for (a, b) in CORNERS:
        if seg_dist(x, y, a[0], a[1], b[0], b[1]) <= CORNER_W / 2:
            col = INK
            break

    # Detector ring and amber target dot.
    if abs(d - RING_R) <= RING_W / 2:
        col = RING_INK
    if d <= DOT_R:
        col = AMBER
    return col


def write_png(path, size):
    ss = 3 if size <= 192 else 2
    n = size * ss
    rows = []
    step = BASE / n
    for j in range(size):
        row = bytearray([0])  # PNG filter type 0
        ys = [(j * ss + sj + 0.5) * step for sj in range(ss)]
        for i in range(size):
            xs = [(i * ss + si + 0.5) * step for si in range(ss)]
            r = g = b = 0
            for sy in ys:
                for sx in xs:
                    cr, cg, cb = sample(sx, sy)
                    r += cr
                    g += cg
                    b += cb
            total = ss * ss
            row += bytes((round(r / total), round(g / total), round(b / total), 255))
        rows.append(bytes(row))

    def chunk(kind, data):
        body = kind + data
        return struct.pack(">I", len(data)) + body + struct.pack(">I", zlib.crc32(body) & 0xFFFFFFFF)

    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0))
    png += chunk(b"IDAT", zlib.compress(b"".join(rows), 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as fh:
        fh.write(png)


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    targets = {
        "icon-192.png": 192,
        "icon-512.png": 512,
        "icon-maskable-512.png": 512,
        "apple-touch-icon.png": 180,
    }
    for name, size in targets.items():
        path = os.path.join(OUT_DIR, name)
        write_png(path, size)
        print(name, size, os.path.getsize(path), "bytes")


if __name__ == "__main__":
    main()
