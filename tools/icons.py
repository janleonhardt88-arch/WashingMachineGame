"""Render the launcher artwork with resvg_py, from any working directory."""
from pathlib import Path
from resvg_py import svg_to_bytes

root = Path(__file__).resolve().parents[1]
art = (root / 'assets/washer.svg').read_text(encoding='utf-8-sig')
body = art.split('>', 1)[1].split('</svg>')[0]

for size, mask in [(180, False), (192, False), (512, False), (512, True)]:
    # Keep the entire washer inside the centered 40% radius on masked launchers.
    scale = .68 if mask else 1
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="{size}" height="{size}" viewBox="0 0 512 512">
      <rect width="512" height="512" fill="#2b2d42"/>
      <g transform="translate(256 256) scale({scale}) translate(-256 -256)">{body}</g>
    </svg>'''
    slug = 'washer-maskable' if mask else 'washer'
    (root / f'icons/{slug}-{size}.png').write_bytes(svg_to_bytes(svg_string=svg))
