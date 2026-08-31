#!/usr/bin/env python3
"""Chroma-key, crop, split, and zip the Rust Mod UI sprite pack."""

from __future__ import annotations

import json
import shutil
import zipfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageEnhance, ImageOps

ROOT = Path("/workspace")
SRC = ROOT / "artifacts" / "imagine_images"
OUT = ROOT / "public" / "pack"

BUTTONS = {
    "oxide": {
        "normal": "1dc8c7c0-bb3d-42d7-8b49-f6504a5b0579.jpg",
        "hover": "3c890dbc-ceca-4f2f-8c79-b4aa63306b45.jpg",
        "pressed": "b7a70929-d28f-41b5-af66-05237b8b2598.jpg",
    },
    "rivet": {
        "normal": "01c231ff-51a0-4f29-bec5-fbe6772dee78.jpg",
        "hover": "857304da-b2ad-49e5-891e-dac9ae622b7d.jpg",
        "pressed": "7c75eb95-2fdc-40ee-8752-abbbf384457e.jpg",
    },
    "crate": {
        "normal": "6310b056-cbb1-4a3d-99f4-eb5abceb3f05.jpg",
        "hover": "86d343c6-f858-4924-a432-18997f7f7797.jpg",
        "pressed": "f9482554-8ea0-4415-a205-2d899aa14ec9.jpg",
    },
    "stencil": {
        "normal": "15604256-1552-48d8-89bb-42ad3a48f74f.jpg",
        "hover": "129cf76d-8d3c-4b98-ac8c-af7360014225.jpg",
        "pressed": "62f4b928-66d5-47ff-a8ca-e1c49a48c2a2.jpg",
    },
    "hazard": {
        "normal": "79f143a2-e1ec-4139-87df-03b854f400d6.jpg",
        "hover": "dddcac5f-af42-46e7-8a6f-6b5e3dd17247.jpg",
        "pressed": "494b4a84-560a-4b09-9e15-ab72bdf98564.jpg",
    },
    "ghost": {
        "normal": "92f0e7bd-48c9-4efa-82fb-4a0f68d6a915.jpg",
        "pressed": "e65a4d16-477e-4763-a6a1-c8634b4a203c.jpg",
    },
}

SLOTS = {
    "normal": "d1b2aeb0-5740-4d27-a2d1-c31fedc81c93.jpg",
    "selected": "233e8470-6c3d-4955-91aa-7d4950b03893.jpg",
}

FRAMES = {
    "panel": "0f35ae1b-df91-4142-b1f8-1861fb04a6ec.jpg",
    "hud": "c6b097d7-14de-49df-a285-a0530e35e827.jpg",
}

TEXTURES = {
    "metal": "1b210f3c-de6f-406e-887a-895ebd5f2690.jpg",
    "wood": "64c1a9e1-83bd-4b9b-b8d6-e58e81c5d3ea.jpg",
    "rust": "500d94d2-80c7-4112-b5bb-c4b630a7b0ee.jpg",
}

ICON_TILES = "645010c3-a95c-42d7-b2e2-9807399f88f9.jpg"
BRACKETS = "c8daecb2-3297-4ab8-affc-54b2aeed2fe7.jpg"

ICON_NAMES = [
    "hammer",
    "backpack",
    "heart",
    "food",
    "water",
    "bed",
    "gear",
    "rifle",
    "skull",
    "lock",
    "map",
    "radio",
    "door",
    "flame",
    "wrench",
    "close",
]

BRACKET_NAMES = ["tl", "tr", "bl", "br"]


def chroma_magenta(im: Image.Image, crop: bool = True, pad: int = 2) -> Image.Image:
    im = im.convert("RGBA")
    arr = np.array(im).astype(np.float32)
    r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
    chroma = np.minimum(r, b) - g
    t0, t1 = 18.0, 48.0
    alpha = np.clip(255.0 * (t1 - chroma) / (t1 - t0), 0.0, 255.0)
    kill = ((r > 120) & (b > 120) & (g < 175) & (chroma > 24)) | ((r > 190) & (b > 170) & (g < 130))
    alpha = np.where(kill, 0.0, alpha)
    padded = np.pad(alpha, 1, mode="edge")
    eroded = np.minimum.reduce(
        [
            padded[0:-2, 0:-2],
            padded[0:-2, 1:-1],
            padded[0:-2, 2:],
            padded[1:-1, 0:-2],
            padded[1:-1, 1:-1],
            padded[1:-1, 2:],
            padded[2:, 0:-2],
            padded[2:, 1:-1],
            padded[2:, 2:],
        ]
    )
    alpha = np.where(alpha < 250, np.minimum(alpha, eroded), alpha)
    spill = np.clip((chroma - 6.0) / 80.0, 0.0, 1.0)
    lum = 0.25 * r + 0.6 * g + 0.15 * b
    rgb = arr[:, :, :3].copy()
    rgb[:, :, 0] = r * (1.0 - spill * 0.9) + lum * spill * 0.9
    rgb[:, :, 2] = b * (1.0 - spill * 0.9) + lum * spill * 0.9
    arr[:, :, :3] = np.clip(rgb, 0, 255)
    arr[:, :, 3] = np.clip(alpha, 0, 255)
    out = Image.fromarray(arr.astype(np.uint8), "RGBA")
    if crop:
        a = arr[:, :, 3]
        ys, xs = np.where(a > 40)
        if len(xs) > 0:
            x0 = max(0, int(xs.min()) - pad)
            x1 = min(arr.shape[1], int(xs.max()) + pad + 1)
            y0 = max(0, int(ys.min()) - pad)
            y1 = min(arr.shape[0], int(ys.max()) + pad + 1)
            out = out.crop((x0, y0, x1, y1))
    return out


def fit_width(im: Image.Image, width: int) -> Image.Image:
    if im.width <= width:
        return im
    h = max(1, round(im.height * (width / im.width)))
    return im.resize((width, h), Image.Resampling.LANCZOS)


def make_disabled(im: Image.Image) -> Image.Image:
    rgb = im.convert("RGB")
    grey = ImageOps.grayscale(rgb)
    grey = ImageEnhance.Contrast(grey).enhance(0.7)
    grey = ImageEnhance.Brightness(grey).enhance(0.65)
    out = grey.convert("RGBA")
    out.putalpha(im.getchannel("A"))
    return out


def save(im: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "PNG", optimize=True, compress_level=9)


def split_grid(im: Image.Image, rows: int, cols: int) -> list[Image.Image]:
    keyed = chroma_magenta(im, crop=False)
    w, h = keyed.size
    cw, ch = w // cols, h // rows
    cells: list[Image.Image] = []
    for r in range(rows):
        for c in range(cols):
            cell = keyed.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
            cells.append(chroma_magenta(cell, crop=True, pad=4))
    return cells


def main() -> None:
    if OUT.exists():
        # Keep css / oxide / json written by the app; only rebuild sprites.
        for sub in ("sprites", "textures"):
            p = OUT / sub
            if p.exists():
                shutil.rmtree(p)
    OUT.mkdir(parents=True, exist_ok=True)

    manifest: dict = {"buttons": {}, "slots": {}, "frames": {}, "icons": {}, "brackets": {}, "textures": {}}

    for style, states in BUTTONS.items():
        manifest["buttons"][style] = {}
        normal_im = None
        for state, fname in states.items():
            im = chroma_magenta(Image.open(SRC / fname))
            im = fit_width(im, 720)
            dest = OUT / "sprites" / "buttons" / style / f"{state}.png"
            save(im, dest)
            manifest["buttons"][style][state] = str(dest.relative_to(OUT))
            if state == "normal":
                normal_im = im
        if normal_im is not None:
            disabled = make_disabled(normal_im)
            dest = OUT / "sprites" / "buttons" / style / "disabled.png"
            save(disabled, dest)
            manifest["buttons"][style]["disabled"] = str(dest.relative_to(OUT))
            hover_path = OUT / "sprites" / "buttons" / style / "hover.png"
            if not hover_path.exists():
                save(normal_im, hover_path)
                manifest["buttons"][style]["hover"] = str(hover_path.relative_to(OUT))

    for state, fname in SLOTS.items():
        im = chroma_magenta(Image.open(SRC / fname))
        im = fit_width(im, 512)
        dest = OUT / "sprites" / "slots" / f"{state}.png"
        save(im, dest)
        manifest["slots"][state] = str(dest.relative_to(OUT))
    slot_n = Image.open(OUT / "sprites" / "slots" / "normal.png")
    save(make_disabled(slot_n), OUT / "sprites" / "slots" / "disabled.png")
    manifest["slots"]["disabled"] = "sprites/slots/disabled.png"

    for name, fname in FRAMES.items():
        im = chroma_magenta(Image.open(SRC / fname))
        im = fit_width(im, 720)
        dest = OUT / "sprites" / "frames" / f"{name}.png"
        save(im, dest)
        manifest["frames"][name] = str(dest.relative_to(OUT))

    for name, fname in TEXTURES.items():
        im = Image.open(SRC / fname).convert("RGB")
        im = im.resize((512, 512), Image.Resampling.LANCZOS)
        dest = OUT / "textures" / f"{name}.png"
        save(im.convert("RGBA"), dest)
        manifest["textures"][name] = str(dest.relative_to(OUT))

    icon_cells = split_grid(Image.open(SRC / ICON_TILES), 4, 4)
    sheet_w = 256 * 4
    sheet_h = 256 * 4
    sheet = Image.new("RGBA", (sheet_w, sheet_h), (0, 0, 0, 0))
    for i, cell in enumerate(icon_cells):
        name = ICON_NAMES[i]
        cell = cell.resize((240, 240), Image.Resampling.LANCZOS)
        padded = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
        ox = (256 - cell.width) // 2
        oy = (256 - cell.height) // 2
        padded.paste(cell, (ox, oy), cell)
        dest = OUT / "sprites" / "icons" / f"{name}.png"
        save(padded, dest)
        manifest["icons"][name] = str(dest.relative_to(OUT))
        r, c = divmod(i, 4)
        sheet.paste(padded, (c * 256, r * 256), padded)
    save(sheet, OUT / "sprites" / "icons" / "sheet.png")
    manifest["icons"]["sheet"] = "sprites/icons/sheet.png"

    bracket_cells = split_grid(Image.open(SRC / BRACKETS), 2, 2)
    for i, cell in enumerate(bracket_cells):
        name = BRACKET_NAMES[i]
        cell = fit_width(cell, 256)
        dest = OUT / "sprites" / "brackets" / f"{name}.png"
        save(cell, dest)
        manifest["brackets"][name] = str(dest.relative_to(OUT))

    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print("wrote", OUT / "manifest.json")
    for p in sorted(OUT.rglob("*.png")):
        print(f"  {p.relative_to(OUT)}  {p.stat().st_size // 1024}kb")


if __name__ == "__main__":
    main()
