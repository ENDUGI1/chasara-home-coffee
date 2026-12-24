"""Poles ringan foto kamar: netralkan warna, rapikan cahaya, kurangi noise, pertajam.

Isi foto tidak diubah (tanpa AI generatif) supaya tetap sesuai kondisi asli kamar.

Pakai:  python scripts/polish_photos.py sumber/foto public/images
Hasil:  <nama>.webp (lebar 1440) dan <nama>-720.webp untuk layar kecil.
"""

import sys
from concurrent.futures import ProcessPoolExecutor
from functools import partial
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

PHOTO_TYPES = {".jpg", ".jpeg", ".png"}
WIDTHS = {"": 1440, "-720": 720}
LUMA = np.array([0.299, 0.587, 0.114])
WHITE_TARGET = np.array([1.022, 0.994, 0.984])  # putih sedikit hangat, bukan kebiruan
MAX_CAST_FIX = 0.12  # batas koreksi warna per kanal
TARGET_MEDIAN = 0.74
STONE_TARGET = np.array([1.03, 1.0, 0.97])
CAST_STRENGTH = 0.7  # jangan 1.0: laut jadi pucat
OUTDOOR_GAMMA = 1.12  # tahan langit supaya awan dan laut tetap kelihatan
OUTDOOR_PREFIX = "rooftop"  # foto luar ruang dikoreksi dengan remove_blue_cast
CLARITY = 0.35  # kontras lokal: lipatan sprei, serat kayu, beludru
WARM_BOOST = 0.16  # saturasi tambahan khusus cahaya kuning/oranye


def neutralize(rgb):
    """Pakai area terang yang nyaris netral (sprei, dinding) sebagai acuan putih."""
    luma = rgb @ LUMA
    chroma = rgb.max(axis=2) - rgb.min(axis=2)
    whites = rgb[(luma > np.percentile(luma, 60)) & (luma < 0.97) & (chroma < 0.16)]
    if len(whites) < 1000:
        return rgb
    mean = whites.mean(axis=0)
    gain = WHITE_TARGET * mean.mean() / mean
    return rgb * np.clip(gain, 1 - MAX_CAST_FIX, 1 + MAX_CAST_FIX)


def remove_blue_cast(rgb):
    """Buang semburat biru foto luar ruang; lantai batu abu-abu jadi acuan netral.

    Memakai gamma per kanal supaya langit putih dan bayangan hitam tidak ikut bergeser.
    """
    floor = rgb[int(len(rgb) * 0.6) :].reshape(-1, 3)
    chroma = floor.max(axis=1) - floor.min(axis=1)
    luma = floor @ LUMA
    stones = floor[(chroma < 0.22) & (luma > 0.2) & (luma < 0.7) & (floor[:, 2] >= floor[:, 0])]
    if len(stones) < 1000:
        return rgb
    channels = np.median(stones, axis=0)
    gamma = np.log(channels @ LUMA * STONE_TARGET) / np.log(channels)
    return np.clip(rgb, 1e-4, 1) ** (1 + (gamma - 1) * CAST_STRENGTH)


def add_contrast(rgb):
    s_curve = rgb * rgb * (3 - 2 * rgb)
    return rgb * 0.82 + s_curve * 0.18


def balance_light(rgb):
    """Angkat foto yang gelap dengan gamma, lalu beri kontras tipis."""
    median = np.median(rgb @ LUMA)
    gamma = np.clip(np.log(TARGET_MEDIAN) / np.log(max(median, 0.05)), 0.62, 1.0)
    return add_contrast(np.clip(rgb, 0, 1) ** gamma)


def add_clarity(rgb):
    """Tegaskan tekstur lewat kontras lokal, tanpa membuat area terang jadi gosong."""
    luma = rgb @ LUMA
    blurred = Image.fromarray((luma * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(22))
    local = luma - np.asarray(blurred, dtype=np.float64) / 255
    midtones = 1 - np.abs(2 * luma - 1) ** 2
    return rgb + (np.clip(local, -0.12, 0.12) * CLARITY * midtones)[..., None]


def warm_lamps(rgb):
    """Hangatkan cahaya lampu; warna netral dan dingin dibiarkan."""
    luma = (rgb @ LUMA)[..., None]
    warmth = np.clip((rgb[..., :1] - rgb[..., 2:]) * 3, 0, 1)
    return luma + (rgb - luma) * (1 + WARM_BOOST * warmth)


def reduce_noise(image):
    """Haluskan noise warna penuh; noise terang hanya di area rata."""
    y, cb, cr = image.convert("YCbCr").split()
    cb, cr = (c.filter(ImageFilter.GaussianBlur(2.2)) for c in (cb, cr))
    edges = y.filter(ImageFilter.GaussianBlur(1)).filter(ImageFilter.FIND_EDGES)
    detail = edges.filter(ImageFilter.GaussianBlur(2)).point(lambda v: min(255, v * 14))
    y = Image.composite(y, y.filter(ImageFilter.GaussianBlur(1.1)), detail)
    return Image.merge("YCbCr", (y, cb, cr)).convert("RGB")


def polish(path):
    image = reduce_noise(Image.open(path).convert("RGB"))
    rgb = np.asarray(image, dtype=np.float64) / 255
    if path.stem.startswith(OUTDOOR_PREFIX):
        rgb = add_contrast(remove_blue_cast(rgb) ** OUTDOOR_GAMMA)
    else:
        rgb = balance_light(neutralize(rgb))
    rgb = np.clip(rgb, 0, 1)
    rgb = warm_lamps(add_clarity(rgb))
    return Image.fromarray((np.clip(rgb, 0, 1) * 255).round().astype(np.uint8))


def export(image, stem, out_dir):
    for suffix, width in WIDTHS.items():
        height = round(image.height * width / image.width)
        resized = image.resize((width, height), Image.Resampling.LANCZOS)
        sharp = resized.filter(ImageFilter.UnsharpMask(radius=1.6, percent=70, threshold=3))
        sharp.save(out_dir / f"{stem}{suffix}.webp", quality=82, method=6)


def process(out_dir, path):
    export(polish(path), path.stem, out_dir)
    return path.name


def main(src, out):
    photos = sorted(p for p in Path(src).iterdir() if p.suffix.lower() in PHOTO_TYPES)
    with ProcessPoolExecutor(max_workers=4) as pool:
        for name in pool.map(partial(process, Path(out)), photos):
            print("ok", name)


if __name__ == "__main__":
    main(*sys.argv[1:3])
