"""Rebuild the feed + category nav in index.html, then ko/index.html.
   python3 tools/build.py"""
import pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
from cards import build_feed, nav_links
root = pathlib.Path(__file__).resolve().parent.parent

def fill(s, name, body):
    pat = re.compile(rf'(<!-- {name}:START -->\n).*?(<!-- {name}:END -->)', re.S)
    assert pat.search(s), name
    return pat.sub(lambda m: m.group(1) + body + m.group(2), s)

p = root / 'index.html'
s = p.read_text(encoding='utf-8')
s = fill(s, 'FEED', build_feed('en'))
s = fill(s, 'NAV', nav_links('en'))
p.write_text(s, encoding='utf-8')
import make_ko
make_ko.main(build_feed('ko'), nav_links('ko'), fill)

# tiny thumbnails for the index minimap (one per card image)
from PIL import Image
thumbs = root / 'assets' / 'thumbs'
thumbs.mkdir(exist_ok=True)
feed = s.split('<!-- FEED:START -->')[1].split('<!-- FEED:END -->')[0]
for src in set(re.findall(r'(?:data-poster|<img src)="\./assets/([^"]+\.webp)"', feed)):
    out = thumbs / src
    if out.exists():
        continue
    im = Image.open(root / 'assets' / src).convert('RGB')
    w, h = im.size
    t = 16 / 9
    if w / h > t:
        nw = int(h * t); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / t); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    im.resize((192, 108), Image.LANCZOS).save(out, 'WEBP', quality=74, method=6)

