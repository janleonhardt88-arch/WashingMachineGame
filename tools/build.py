# Builds one self-contained page (scripts inlined, no document skeleton) for publishing.
# Usage: python tools/build.py <output.html> [--standalone]
import base64, io, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
s = io.open(os.path.join(root, 'index.html'), encoding='utf-8').read()
with open(os.path.join(root, 'assets/baloo-2-OFL.txt'), encoding='utf-8') as license_file:
    s = s.replace('<style>', '<!--\n' + license_file.read() + '\n-->\n<style>')
def inline(m):
    return '<script>\n' + io.open(os.path.join(root, m.group(1)), encoding='utf-8').read() + '\n</script>'
s = re.sub(r'<script src="([^"]+)"></script>', inline, s)
# Include the painted assets referenced by scripts as well as HTML and CSS.
for name in set(re.findall(r'assets/[a-z0-9-]+\.(?:webp|svg|woff2)', s)):
    mime = {'.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2'}[os.path.splitext(name)[1]]
    with open(os.path.join(root, name), 'rb') as asset:
        s = s.replace(name, 'data:' + mime + ';base64,' + base64.b64encode(asset.read()).decode())
# the published single page has no manifest, icons or service worker next to it
s = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\s*', '', s)
head = re.search(r'<title>[\s\S]*?</head>', s).group(0).replace('</head>', '')
body = re.search(r'<body[^>]*>([\s\S]*)</body>', s).group(1)
page = s if '--standalone' in sys.argv[2:] else head + '\n' + body
io.open(sys.argv[1], 'w', encoding='utf-8', newline='\n').write(page)
print('built', sys.argv[1], len(page.encode('utf-8')), 'bytes')
