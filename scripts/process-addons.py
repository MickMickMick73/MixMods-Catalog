#!/usr/bin/env python3
"""Process addon plates without wiping the base kit."""

from __future__ import annotations

import json
from pathlib import Path

from PIL import Image, ImageEnhance, ImageOps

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
PACK = Path("/workspace/public/pack")
ADD = PACK / "addons"

CLOSE = {
    "normal": "b310521d-c09b-4ec6-b013-86c00058cc7e.jpg",
    "hover": "a964beb0-e6cc-45a1-b212-990c57d7896b.jpg",
    "pressed": "3a45d74b-2d9b-49b4-a9d0-b18c0bc695f0.jpg",
}
PILLS = {
    "ok": {
        "normal": "374abe16-3478-424b-b7b0-0c03a9f114fd.jpg",
        "pressed": "6ad7ecea-0d77-47b5-95c2-60bbb5acadb2.jpg",
    },
    "bad": {
        "normal": "f64dc760-14be-4cfe-80c8-55675ad0475f.jpg",
        "pressed": "c09a9172-8c8e-4bbd-9261-b980627bcc70.jpg",
    },
}
DIVIDER = "2b05f74f-8661-4f6c-ad40-e683b448362f.jpg"
TRACK = "c09ab30e-9ab2-4dca-a352-52f91d4b8101.jpg"
FILL = "24d4775c-9375-4420-af8c-b0f0fead387a.jpg"
ICONS = {
    "coin": "99c05544-bd6d-40d5-820f-44fa9d94662c.jpg",
    "teleport": "43087190-4235-4ec1-9eb6-837cb1dcd7b5.jpg",
    "raid": "55f03e31-fdd0-4208-b17b-39aeb1dfb53f.jpg",
}
PANEL_TEX = "ce8bf2d0-421d-44d8-b51e-8d030951714b.jpg"


def keyed(name: str, width: int) -> Image.Image:
    return fit_width(chroma_magenta(Image.open(SRC / name)), width)


def main() -> None:
    manifest: dict = {
        "close": {},
        "pills": {},
        "bar": {},
        "icons": {},
        "textures": {},
        "divider": "",
    }

    for state, fname in CLOSE.items():
        im = keyed(fname, 256)
        dest = ADD / "sprites" / "close" / f"{state}.png"
        save(im, dest)
        manifest["close"][state] = str(dest.relative_to(ADD))
        if state == "normal":
            save(make_disabled(im), ADD / "sprites" / "close" / "disabled.png")
            manifest["close"]["disabled"] = "sprites/close/disabled.png"

    for kind, states in PILLS.items():
        manifest["pills"][kind] = {}
        normal = None
        for state, fname in states.items():
            im = keyed(fname, 360)
            dest = ADD / "sprites" / "pills" / kind / f"{state}.png"
            save(im, dest)
            manifest["pills"][kind][state] = str(dest.relative_to(ADD))
            if state == "normal":
                normal = im
        if normal is not None:
            save(normal, ADD / "sprites" / "pills" / kind / "hover.png")
            save(make_disabled(normal), ADD / "sprites" / "pills" / kind / "disabled.png")
            manifest["pills"][kind]["hover"] = f"sprites/pills/{kind}/hover.png"
            manifest["pills"][kind]["disabled"] = f"sprites/pills/{kind}/disabled.png"

    div = keyed(DIVIDER, 720)
    save(div, ADD / "sprites" / "divider.png")
    manifest["divider"] = "sprites/divider.png"

    track = keyed(TRACK, 720)
    save(track, ADD / "sprites" / "bar" / "track.png")
    fill = keyed(FILL, 720)
    save(fill, ADD / "sprites" / "bar" / "fill.png")
    manifest["bar"]["track"] = "sprites/bar/track.png"
    manifest["bar"]["fill"] = "sprites/bar/fill.png"

    for name, fname in ICONS.items():
        im = keyed(fname, 256)
        dest = ADD / "sprites" / "icons" / f"{name}.png"
        save(im, dest)
        # also drop into the main icon drawer
        save(im, PACK / "sprites" / "icons" / f"{name}.png")
        manifest["icons"][name] = str(dest.relative_to(ADD))

    tex = Image.open(SRC / PANEL_TEX).convert("RGB").resize((512, 512), Image.Resampling.LANCZOS)
    save(tex.convert("RGBA"), ADD / "textures" / "panel.png")
    save(tex.convert("RGBA"), PACK / "textures" / "panel.png")
    # 2x2 tile check
    tile = Image.new("RGB", (512, 512))
    half = tex.resize((256, 256), Image.Resampling.LANCZOS)
    for y in (0, 256):
        for x in (0, 256):
            tile.paste(half, (x, y))
    save(tile.convert("RGBA"), ADD / "textures" / "panel-tile2x2.png")
    manifest["textures"]["panel"] = "textures/panel.png"

    (ADD / "manifest.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    print("addons written")
    for p in sorted(ADD.rglob("*.png")):
        print(f"  {p.relative_to(ADD)}  {p.stat().st_size // 1024}kb")


if __name__ == "__main__":
    main()
