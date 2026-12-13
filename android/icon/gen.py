#!/usr/bin/env python3
"""生成旧版启动器图标 PNG（Android 8 以下 / 不支持自适应图标的场景）。
纯标准库：4x 超采样 + 有符号距离场做抗锯齿，无第三方依赖。
"""
import math
import os
import struct
import zlib

HERE = os.path.dirname(os.path.abspath(__file__))
RES = os.path.join(os.path.dirname(HERE), "res")
S = 4  # 超采样倍数


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def sd_round_box(x, y, cx, cy, hw, hh, r):
    qx = abs(x - cx) - (hw - r)
    qy = abs(y - cy) - (hh - r)
    return math.hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r


def render(size, shape):
    """shape: 'square' | 'circle'"""
    px = [[(0, 0, 0, 0)] * size for _ in range(size)]
    c = size / 2
    bg_in = (26, 29, 35)
    bg_out = (11, 12, 15)
    accent = (1, 144, 254)
    r_ring = size * 0.29
    stroke = size * 0.075
    r_dot = size * 0.095
    corner = size * 0.225
    for py in range(size):
        for px_ in range(size):
            r = g = b = a = 0
            for sy in range(S):
                for sx in range(S):
                    x = px_ + (sx + 0.5) / S
                    y = py + (sy + 0.5) / S
                    if shape == "circle":
                        inside = math.hypot(x - c, y - c) <= c
                    else:
                        inside = sd_round_box(x, y, c, c, c, c, corner) <= 0
                    if not inside:
                        continue
                    t = min(1.0, math.hypot(x - c, y - c) / (size * 0.75))
                    col = lerp(bg_in, bg_out, t)
                    d = math.hypot(x - c, y - c)
                    if abs(d - r_ring) <= stroke / 2 or d <= r_dot:
                        col = accent
                    r += col[0]
                    g += col[1]
                    b += col[2]
                    a += 255
            n = S * S
            px[py][px_] = (r // n, g // n, b // n, a // n)
    return px


def write_png(path, px):
    h = len(px)
    w = len(px[0])
    raw = b"".join(b"\x00" + bytes(v for p in row for v in p) for row in px)

    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xFFFFFFFF)

    data = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 6, 0, 0, 0))
    data += chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(data)


DENSITIES = {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}
for name, size in DENSITIES.items():
    folder = os.path.join(RES, f"mipmap-{name}")
    os.makedirs(folder, exist_ok=True)
    write_png(os.path.join(folder, "ic_launcher.png"), render(size, "square"))
    write_png(os.path.join(folder, "ic_launcher_round.png"), render(size, "circle"))
    print(f"{name}: {size}px -> {folder}")
