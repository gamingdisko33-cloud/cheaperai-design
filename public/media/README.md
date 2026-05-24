# Media drop-in

Drop your real generation footage into this directory using these filenames:

```
seedance-pro.mp4      — Plate 01 · text → video (16:9)
seedance-lite.mp4     — Plate 02 · image → video (16:9)
seedream.mp4          — Plate 03 · text → image / animated showcase (4:5)
```

Recommended specs:

- H.264 baseline, AAC dropped (muted playback)
- 4–8 seconds, looping cleanly
- 1280×720 max for plate 01/02, 800×1000 for plate 03
- Under 1.5 MB each (re-encode aggressively)

Until you drop a file in, `VideoPlate` falls back to an animated SVG so the
page never shows a broken-video icon.
