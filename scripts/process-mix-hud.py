#!/usr/bin/env python3
"""Chroma-key Mix Server Pack HUD sprites. Does not wipe the base kit."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

import numpy as np
from PIL import Image

import importlib.util

spec = importlib.util.spec_from_file_location(
    "process_ui_sprites", Path("/workspace/scripts/process-ui-sprites.py")
)
mod = importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)  # type: ignore

chroma_magenta = mod.chroma_magenta
fit_width = mod.fit_width
make_disabled = mod.make_disabled
save = mod.save

SRC = Path("/workspace/artifacts/imagine_images")
OUT = Path("/workspace/public/pack/mix-hud")
ADD = Path("/workspace/public/pack/addons")

ICONS = {
    "heli": "fdb0c0aa-fc6c-4a9c-854b-b1949d061460.jpg",
    "brad": "fabd86fe-2273-4e41-bcd4-cd94e20b168c.jpg",
    "cargo": "e74f9432-09e0-466f-8171-1c1283921a4a.jpg",
    "drop": "e1cc7415-4c68-4710-a366-11c4c25d0bd8.jpg",
    "ch47": "2aa6cd6a-51d8-40aa-9925-7981f92604ef.jpg",
    "home": "fec83e6e-b5ac-4483-b27e-d422bce3c05e.jpg",
    "guide": "da57614e-1ec8-430f-b1ee-af52773c9721.jpg",
    "tune": "860c782a-4535-48d0-9784-eb6e353480c3.jpg",
    "gov": "c1294697-a29d-4719-b45a-5439b309d4d8.jpg",
    "shop": "f6915564-e92b-49b2-807b-aca5efcf436d.jpg",
    "world": "795449ea-c437-463f-aa9e-80d746dc280f.jpg",
    "apt": "3798545e-d297-4be1-8b7c-c93bb45a1006.jpg",
    "bases": "9d23607d-25d5-432b-be30-5cda69d61072.jpg",
    "mods": "bc7e7a4e-972c-4bd6-8c73-cd325e011824.jpg",
    "scrap": "cdf3b0bf-be81-41e2-abec-1c7b3c37c4e6.jpg",
    "rp": "62f69470-ffed-4199-ae11-2a580ceb19f2.jpg",
    "players": "f3c6c6ca-cfb4-4fdb-8501-c62839621f49.jpg",
    "admin": "e328ee3a-47ed-41d4-a1a9-203e7e83803e.jpg",
    "menu": "8d30b251-ef9d-44b5-867e-8c0ec50a2818.jpg",
}

TABS = {
    "idle": {
        "normal": "5d3acdb0-56d7-4916-aba0-af431636d628.jpg",
        "hover": "0090020d-d9ad-48e5-939a-6769354b732a.jpg",
        "pressed": "ae1cf125-8e28-449a-82d9-fa026033fb4d.jpg",
    },
    "selected": {
        "normal": "61c80dd2-a28a-43e4-b06e-c81ae142e062.jpg",
    },
}

CHIPS = {
    "normal": "30900f8c-4892-4bd3-9aab-ec119d4092bb.jpg",
    "hover": "16c56d49-4b84-4e8f-a42c-62cabe1c93f1.jpg",
    "pressed": "99055590-2c3f-4740-926b-1a7c682b8f92.jpg",
}

FRAMES = {
    "section": "c27383e9-2d40-4fcf-827d-fc98e8290b8e.jpg",
    "toast": "d61af9d2-3ab1-449a-a890-ccdbeabb839a.jpg",
}

DIVIDER = "109dd5ab-2184-4cc1-9e0d-acd9e4b2c9fd.jpg"


def square(im: Image.Image, size: int) -> Image.Image:
    im = fit_width(im, size)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    ox = (size - im.width) // 2
    oy = (size - im.height) // 2
    canvas.paste(im, (ox, oy), im)
    return canvas


def keyed(name: str) -> Image.Image:
    im = chroma_magenta(Image.open(SRC / name))
    arr = np.array(im).astype(np.float32)
    r, g, b, a = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2], arr[:, :, 3]
    chroma = np.minimum(r, b) - g
    pink = (r > 80) & (b > 80) & (g < 190) & (chroma > 10) & (a > 0)
    a = np.where(pink, 0.0, a)
    pad = np.pad(a, 1, mode="edge")
    eroded = np.minimum.reduce(
        [pad[0:-2, 1:-1], pad[2:, 1:-1], pad[1:-1, 0:-2], pad[1:-1, 2:], pad[1:-1, 1:-1]]
    )
    a = np.where(a < 250, np.minimum(a, eroded), a)
    spill = np.clip((chroma - 4.0) / 70.0, 0.0, 1.0)
    lum = 0.25 * r + 0.6 * g + 0.15 * b
    arr[:, :, 0] = r * (1.0 - spill * 0.95) + lum * spill * 0.95
    arr[:, :, 2] = b * (1.0 - spill * 0.95) + lum * spill * 0.95
    arr[:, :, 3] = np.clip(a, 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def main() -> None:
    manifest: dict = {"icons": {}, "tabs": {}, "chips": {}, "frames": {}, "divider": ""}

    for name, fname in ICONS.items():
        dest = OUT / "sprites" / "icons" / f"{name}.png"
        save(square(keyed(fname), 256), dest)
        manifest["icons"][name] = str(dest.relative_to(OUT))

    for kind, states in TABS.items():
        manifest["tabs"][kind] = {}
        normal = None
        for state, fname in states.items():
            im = fit_width(keyed(fname), 720)
            dest = OUT / "sprites" / "tabs" / kind / f"{state}.png"
            save(im, dest)
            manifest["tabs"][kind][state] = str(dest.relative_to(OUT))
            if state == "normal":
                normal = im
        if normal is not None:
            hover_path = OUT / "sprites" / "tabs" / kind / "hover.png"
            if "hover" not in states:
                save(normal, hover_path)
                manifest["tabs"][kind]["hover"] = f"sprites/tabs/{kind}/hover.png"
            save(make_disabled(normal), OUT / "sprites" / "tabs" / kind / "disabled.png")
            manifest["tabs"][kind]["disabled"] = f"sprites/tabs/{kind}/disabled.png"
            if "pressed" not in states:
                save(normal, OUT / "sprites" / "tabs" / kind / "pressed.png")
                manifest["tabs"][kind]["pressed"] = f"sprites/tabs/{kind}/pressed.png"

    chip_normal = None
    for state, fname in CHIPS.items():
        im = fit_width(keyed(fname), 480)
        dest = OUT / "sprites" / "chips" / f"{state}.png"
        save(im, dest)
        manifest["chips"][state] = str(dest.relative_to(OUT))
        if state == "normal":
            chip_normal = im
    if chip_normal is not None:
        save(make_disabled(chip_normal), OUT / "sprites" / "chips" / "disabled.png")
        manifest["chips"]["disabled"] = "sprites/chips/disabled.png"

    for name, fname in FRAMES.items():
        im = fit_width(keyed(fname), 960)
        dest = OUT / "sprites" / "frames" / f"{name}.png"
        save(im, dest)
        manifest["frames"][name] = str(dest.relative_to(OUT))

    div = fit_width(keyed(DIVIDER), 960)
    save(div, OUT / "sprites" / "divider.png")
    manifest["divider"] = "sprites/divider.png"

    close_src = ADD / "sprites" / "close"
    if close_src.exists():
        dest_close = OUT / "sprites" / "close"
        dest_close.mkdir(parents=True, exist_ok=True)
        for p in close_src.glob("*.png"):
            shutil.copy2(p, dest_close / p.name)
        manifest["close"] = {
            "normal": "sprites/close/normal.png",
            "hover": "sprites/close/hover.png",
            "pressed": "sprites/close/pressed.png",
            "disabled": "sprites/close/disabled.png",
        }

    (OUT / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print("mix-hud written")
    for p in sorted(OUT.rglob("*.png")):
        print(f"  {p.relative_to(OUT)}  {p.stat().st_size // 1024}kb")


if __name__ == "__main__":
    main()
