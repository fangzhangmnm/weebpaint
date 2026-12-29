<!-- rewritten by Claude Fable 5 · 2026-08-28 -->

# WeebPaint

![WeebPaint banner](README.files/banner-960x200.png)

WeebPaint is an open-source painting and illustration app that runs in the browser — on iPad, Android tablets, and desktops. Brush feel and fill tools are tuned on anime workflows; pixel art, hand-painted textures, and light image editing use the same toolset. No account, no installation, no server — and a cloud-synced gallery you control.

- **Use it:** https://weebpaint.com/
- **User guide:** [English](https://weebpaint.com/manual/) · [简体中文](https://weebpaint.com/manual/zh/)
- **Single-file version:** one .html file that runs from a double-click — [GitHub Releases](https://github.com/fangzhangmnm/weebpaint/releases) or [itch.io](https://fangzhangmnm.itch.io/weebpaint).
- **Videos:** [YouTube @weebpaint-channel](https://www.youtube.com/@weebpaint-channel)

> Guide and feature notes checked against v0.14.94 · 2026-12-29

![WeebPaint on an iPad: cel-shading workspace with reference window and layer groups](README.files/screenshot-ipad-cel-20260826.jpg)

<img src="README.files/timelapse-cel-320.gif" width="320" alt="Time-lapse of a cel-shaded piece, recorded by the built-in time-lapse feature">


## Features

Painting

- Pressure-sensitive brushes with stroke smoothing / stabilization; pen tablet, Apple Pencil, mouse, and touch input.
- Custom brushes; brush libraries can be imported and exported.
- Shape brushes; stamp workflow (transform a shape and stamp it repeatedly).
- Pixel brushes (integer-aligned, no anti-aliasing) and nearest-neighbor / RotSprite transforms.
- Smear paint with the Finger tool.
- Exchange textures with Blender through the Blender Texture Protocol (BTP) plugin.
- Liquify (push, pinch, bloat, twirl, restore).
- Color adjustments (hue / saturation and others).
- Time-lapse recording with mp4 export.

Layers

- Layer groups (nestable), clipping masks, layer masks, blend modes, opacity, merge.
- Reference layer: fill and magic wand read line art from one layer while you paint on another.
- Reference window to keep a source image on screen.

Selection and fill

- Freehand / rectangle / polygon lasso; magic wand; select all / invert / deselect.
- Transform: free, uniform, and perspective; arrow-key pixel nudge.
- Fill with line-art gap closing; fills extend under the line to avoid white edges.

Files

- Projects are standard OpenRaster .ora files: rename to .zip and every layer is a PNG inside. GIMP and Krita open them.
- PSD and PNG export, clipboard copy / paste to and from other apps.
- Gallery with thumbnails, renaming and image import. You can also work directly with a local .ora file.
- Optional artwork encryption. You can choose to remember the gallery password on this device for up to 30 days.

Platform

- Installable PWA with offline drawing.
- UI languages include English, 日本語, 中文 and toki pona.
- Optional sync through your own OneDrive gallery. The app requests access to its own `Apps/WeebPaint/` folder. See [cloud sync and troubleshooting](docs/cloud-sync.md).

## If OneDrive sign-in fails

You can keep drawing without signing in. Save a local .ora file to keep the layers. In August 2026 we observed a [OneDrive issue with newly granted permissions](docs/cloud-sync.md#august-2026-sign-in-issue). If you see `403 serviceReadOnly`, keep a local copy until you can verify sync.

## Shortcuts and gestures

See [shortcuts and touch gestures](https://weebpaint.com/manual/#keys) or [中文快捷键和手势](https://weebpaint.com/manual/zh/#keys). The tables use the same bindings as the in-app **Shortcuts** panel. A [generated English copy](docs/shortcuts.md) is also available in this repository.

Basics: `B` brush, `E` eraser, two-finger tap undo, three-finger tap redo, pinch to zoom / rotate, `Ctrl+S` save (also pushes to the cloud when signed in).

## Install as an app (PWA)

Open https://weebpaint.com/ in the browser, then:

- **iPad / iPhone (Safari):** Share → "Add to Home Screen".
- **Windows / Mac (Chrome / Edge):** install icon in the address bar, or menu → "Install WeebPaint".
- **Mac (Safari 17+):** File → "Add to Dock".

## FAQ

- **No pen pressure on Windows:** enable **Windows Ink** in your tablet driver (Huion / XP-Pen / Wacom panel), then fully restart the browser — browsers only receive pen pressure through Windows Ink. This doesn't conflict with Clip Studio or Photoshop: they can keep using WinTab.

## Roadmap

Planned, in no particular order:

- Optional AI tools (line-art cleanup, upscaling) with a user-supplied API key, stored locally.
- Painting directly on 3D models.
- Color-mixing brushes and textured brushes.
- Seamless-tile preview for texture work.
- Storage providers and mirrors usable in mainland China.

## Self-hosting

The site is fully static; a fork can be built and hosted anywhere. Build and deployment: [docs/self-hosting.md](docs/self-hosting.md). OneDrive sync on your own deployment (your own Azure client id): [docs/onedrive-client-id.md](docs/onedrive-client-id.md).

## Technical notes

- Rendering uses WebGL2. Every mainstream browser since about 2021 has it (on iPhone / iPad: iOS 15 or later); there is nothing to install. Unsupported browsers get an error message.
- The `/dev/` path on weebpaint.com serves the development branch. It is a working area — sometimes deliberately broken mid-change — and it shares local data and the OneDrive folder with the release channel. It is not a nightly channel.

## License

[MITNC-1.0](LICENSE) (https://github.com/the-shop/mitnc). Commercial use and closed-source forks are permitted. Most of the code was written with Claude Code.
