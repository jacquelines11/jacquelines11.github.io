"""Build "Sapon Pixel Serif", the pixel serif display font used for headings.

It rasterizes Liberation Serif (SIL OFL 1.1) at a small pixel size with
monochrome hinting, then rebuilds every glyph out of square "pixels".
The result looks like a classic bitmap serif but scales cleanly.

Usage:
    pip install fonttools freetype-py brotli
    python3 tools/build-pixel-font.py /path/to/LiberationSerif-Regular.ttf

Writes assets/fonts/sapon-pixel-serif.woff2. Per the OFL, the derivative
must not use the reserved names "Liberation" or "Tinos".
"""
import sys
from pathlib import Path

import freetype
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen

PX = 26          # pixel grid: the font is drawn at this many pixels per em
UNIT = 40        # font units per pixel, so unitsPerEm = PX * UNIT
UPM = PX * UNIT
CHARS = (
    [chr(c) for c in range(0x20, 0x7F)]
    + list("áéíóúñüÁÉÍÓÚÑÜ’‘“”–—·•©")
)
# Hand-tuned advance widths (in pixels) where the bitmap looks too loose.
ADVANCE_OVERRIDES = {"’": 7, "‘": 7}
OUT = Path(__file__).resolve().parent.parent / "assets/fonts/sapon-pixel-serif.woff2"


def glyph_rows(face):
    """Yield (row, start_col, end_col) runs of filled pixels, in pixel units."""
    bmp = face.glyph.bitmap
    for r in range(bmp.rows):
        c = 0
        while c < bmp.width:
            if bmp.buffer[r * bmp.pitch + c // 8] & (0x80 >> (c % 8)):
                start = c
                while c < bmp.width and bmp.buffer[r * bmp.pitch + c // 8] & (0x80 >> (c % 8)):
                    c += 1
                yield r, start, c
            else:
                c += 1


def main(src):
    face = freetype.Face(src)
    face.set_pixel_sizes(0, PX)
    asc = face.size.ascender >> 6
    desc = -(face.size.descender >> 6)

    order, cmap, glyphs, metrics = [".notdef"], {}, {}, {}
    glyphs[".notdef"] = TTGlyphPen(None).glyph()
    metrics[".notdef"] = (PX // 2 * UNIT, 0)

    for ch in CHARS:
        face.load_char(ch, freetype.FT_LOAD_RENDER | freetype.FT_LOAD_TARGET_MONO)
        g = face.glyph
        name = f"uni{ord(ch):04X}"
        pen = TTGlyphPen(None)
        for r, c0, c1 in glyph_rows(face):
            x0 = (g.bitmap_left + c0) * UNIT
            x1 = (g.bitmap_left + c1) * UNIT
            top = (g.bitmap_top - r) * UNIT
            bottom = top - UNIT
            # clockwise rectangle (TrueType outer contour)
            pen.moveTo((x0, bottom))
            pen.lineTo((x0, top))
            pen.lineTo((x1, top))
            pen.lineTo((x1, bottom))
            pen.closePath()
        glyphs[name] = pen.glyph()
        advance = ADVANCE_OVERRIDES.get(ch, g.advance.x >> 6)
        metrics[name] = (advance * UNIT, 0)
        order.append(name)
        cmap[ord(ch)] = name

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(metrics)
    fb.setupHorizontalHeader(ascent=asc * UNIT, descent=-desc * UNIT)
    fb.setupNameTable({
        "familyName": "Sapon Pixel Serif",
        "styleName": "Regular",
        "copyright": "Derived from Liberation Serif. Digitized data copyright (c) 2010 "
                     "Google Corporation. Copyright (c) 2012 Red Hat, Inc.",
        "licenseDescription": "Licensed under the SIL Open Font License, Version 1.1",
        "licenseInfoURL": "https://openfontlicense.org",
    })
    fb.setupOS2(sTypoAscender=asc * UNIT, sTypoDescender=-desc * UNIT,
                usWinAscent=asc * UNIT, usWinDescent=desc * UNIT)
    fb.setupPost()
    fb.font.flavor = "woff2"
    OUT.parent.mkdir(parents=True, exist_ok=True)
    fb.save(OUT)
    print(f"wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else
         "/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf")
