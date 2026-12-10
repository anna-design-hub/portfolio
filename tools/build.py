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
