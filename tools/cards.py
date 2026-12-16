"""Single source for the project feed (cards) in both languages.
build_feed(lang) returns the HTML between <!-- FEED:START --> and <!-- FEED:END -->.
Card kinds: 'case' opens the case panel (data in script.js), 'live' links straight to the site."""

SBER = 'https://sber.pro/special/'

CATEGORIES = [
    {
        'id': 'category-digital', 'index': '01', 'title': 'DIGITAL / WEB',
        'feature': ('cover-architecture.webp', 'Designing the Business of the Future cover'),
        'cards': [
            ('case', 'cdto', 'landscape', 'web-cdto.webp',
             'THE CDTO ROLE', 'CDTO 역할 연구',
             'RESEARCH · DATA · WEB', '리서치 · 데이터 · 웹'),
            ('case', 'succession', 'portrait', 'web-succession.webp',
             'GENERATIONS: FAMILY BUSINESS', '세대: 가업 승계 이야기',
             'EDITORIAL · PHOTO · WEB', '에디토리얼 · 사진 · 웹'),
            ('case', 'protech', 'landscape', 'cover-protech.webp',
             'SBERPRO TECH 2026', 'SberPro Tech 2026',
             'EVENT SITE · KEY VISUAL · LIVESTREAM', '행사 사이트 · 키 비주얼 · 생중계'),
            ('case', 'tsifra-sites', 'landscape', 'cover-tsifra-sites.webp',
             'TSIFRA V DELE · SEASON SITES', 'TSIFRA V DELE · 시즌 웹사이트',
             'PODCAST SITES · GRAPHICS · WEB', '팟캐스트 사이트 · 그래픽 · 웹'),
            ('case', 'genai', 'landscape', 'cover-genai.webp',
             'GENERATIVE AI FOR BUSINESS', '기업을 위한 생성형 AI',
             'B2B LANDING · KEY VISUAL · WEB', 'B2B 랜딩 · 키 비주얼 · 웹'),
            ('case', 'sustainability', 'landscape', 'cover-sustainability.webp',
             'AI FOR SUSTAINABLE DEVELOPMENT', '지속가능한 발전을 위한 AI',
             'PRODUCT SITE · 3D · MODULAR', '제품 사이트 · 3D · 모듈형'),
            ('case', 'special-covers', 'landscape', 'cover-special-covers.webp',
             'SPECIAL PROJECTS COVER SYSTEM', '스페셜 프로젝트 커버 시스템',
             'COVER SYSTEM · 3D · ART DIRECTION', '커버 시스템 · 3D · 아트 디렉션'),
            ('case', 'zaimi-slot', 'landscape', 'cover-zaimi-slot.webp',
             'TAKE A SLOT · LEADERSHIP PODCAST', 'ZAIMI SLOT · 리더십 팟캐스트',
             'PODCAST · KEY VISUAL · WEB · TELEGRAM', '팟캐스트 · 키 비주얼 · 웹 · 텔레그램'),
            ('case', 'editorial', 'landscape', 'cover-live-growth.webp',
             'EDITORIAL SPECIAL PROJECTS', '에디토리얼 스페셜 프로젝트',
             'DATA STORY · INTERACTIVE · WEB', '데이터 스토리 · 인터랙티브 · 웹'),
        ],
    },
    {
        'id': 'category-brand', 'index': '02', 'title': 'BRAND SYSTEMS',
        'feature': ('cover-telegram-guide.webp', 'Telegram channel visual system cover'),
        'cards': [
            ('case', 'video-system', 'portrait', 'video-system.webp',
             'VIDEO CONTENT PRODUCTION SYSTEM', '영상 콘텐츠 제작 시스템',
             'PRODUCTION SYSTEM · GUIDE', '제작 시스템 · 가이드'),
            ('case', 'telegram-guide', 'landscape', 'guide-telegram.webp',
             'TELEGRAM CHANNEL VISUAL SYSTEM', '텔레그램 채널 비주얼 시스템',
             '3D · VISUAL SYSTEM', '3D · 비주얼 시스템'),
            ('case', 'ai-photo-guide', 'portrait', 'guide-ai-photo.webp',
             'AI PHOTO GENERATION GUIDE', 'AI 비주얼 제작 가이드',
             'AI · PROMPT SYSTEM', 'AI · 프롬프트 체계'),
            ('case', 'photo-guide', 'landscape', 'guide-photo-selection.webp',
             'PHOTO SELECTION GUIDE', '에디토리얼 사진 선택 가이드',
             'PHOTO DIRECTION · GUIDE', '포토 디렉션 · 가이드'),
            ('case', 'presentation', 'portrait', 'presentation-strategy.webp',
             'EXECUTIVE PRESENTATIONS', '경영진 프레젠테이션',
             'EXECUTIVE DECKS · DATA STORY', '경영진 자료 · 데이터 스토리'),
        ],
    },
    {
        'id': 'category-art', 'index': '03', 'title': 'ART DIRECTION &amp; MOTION',
        'feature': ('cover-forum.webp', 'SberBusiness Forums 2023 cover'),
        'cards': [
            ('case', 'forum', 'landscape', 'motion-forum.webp',
             'SBERBUSINESS FORUMS 2023', 'SberBusiness 포럼 2023',
             'EVENT IDENTITY · BROADCAST', '행사 아이덴티티 · 방송 그래픽'),
            ('case', 'law-115', 'portrait', 'motion-115.webp',
             '115-FZ EDUCATIONAL VIDEO SERIES', '115-FZ 교육 영상 시리즈',
             '9 EPISODES · ON-SET DIRECTION', '9편 · 현장 디렉션'),
            ('case', 'tsifra', 'landscape', 'cover-live-tsifra-s2.webp',
             'TSIFRA V DELE · SEASONS 1–2', 'TSIFRA V DELE · 시즌 1–2',
             'STUDIO · SHOOT · GRAPHICS · WEB', '스튜디오 · 촬영 · 그래픽 · 웹'),
            ('case', 'credit-card', 'portrait', 'motion-credit-card.webp',
             'SBERBUSINESS CREDIT CARD', 'SberBusiness 신용카드',
             '3D VIDEO · CREATIVE LEAD', '3D 영상 · 크리에이티브 리드'),
            ('case', 'treasury', 'landscape', 'motion-treasury.webp',
             'SBERTREASURY', 'SberTreasury',
             'PROMO FILM · CREATIVE DIRECTION', '프로모션 영상 · 크리에이티브 디렉션'),
            ('case', 'spasibo', 'portrait', 'motion-spasibo.webp',
             'SBER BUSINESS SPASIBO', 'Sber Business Spasibo',
             'BRAND MOTION · CREATIVE DIRECTION', '브랜드 모션 · 크리에이티브 디렉션'),
        ],
    },
    {
        'id': 'category-korea', 'index': '04', 'title': 'KOREA / SELF-INITIATED',
        'feature': None,
        'cards': [
            ('case', 'korea-ai-photo', 'portrait', 'korea-ai-business.webp',
             'AI PHOTOGRAPHY FOR THE KOREAN MARKET', '한국 시장을 위한 AI 포토그래피',
             'CONCEPT · VISUAL DIRECTION · AI', '콘셉트 · 비주얼 디렉션 · AI'),
            ('case', 'concept-product', 'landscape', 'concept-product-08.webp',
             'AI PRODUCT CAMPAIGNS', 'AI 제품 캠페인',
             'CONCEPT · PRODUCT · AI', '콘셉트 · 제품 · AI'),
            ('case', 'anu-day1', 'landscape', 'anu-day1-final.webp',
             'ANU · DAY 1 SURVIVAL OS', 'ANU · DAY 1 SURVIVAL OS',
             'OWN PRODUCT · UX WRITING · LAUNCH', '자체 제품 · UX 라이팅 · 출시'),
        ],
    },
]

DESC = {
    'category-digital': ('100+ SberPro web pages and landings, about 40 of them unique designs, from content structure to final interface.',
                         'SberPro 웹페이지·랜딩 100개 이상, 그중 고유 디자인 약 40개. 콘텐츠 구조부터 최종 인터페이스까지.'),
    'category-brand': ('Practical guides and an executive presentation system for repeat production.',
                       '반복 제작을 위한 실무형 가이드와 경영진 프레젠테이션 시스템.'),
    'category-art': ('Events, video series and promo films I art-directed.',
                     '아트 디렉션을 맡은 행사, 영상 시리즈, 프로모션 영상.'),
    'category-korea': ('Self-initiated projects for the Korean market: a digital product I planned and launched myself, and concept work for Korean brands.',
                       '한국 시장을 위한 자체 프로젝트입니다. 직접 기획하고 출시한 디지털 제품과 한국 브랜드를 위한 콘셉트 작업을 소개합니다.'),
}

KOREA_NOTE = ('ANU is my own launched product (16K followers in 4 months). The other two are concepts for Korean brands.',
              'ANU는 직접 출시한 제품입니다(4개월 만에 팔로워 1.6만 명). 나머지 두 작업은 한국 브랜드를 위한 콘셉트입니다.')


COVERS = {'mortgage': 'cover-mortgage.webp', 'credit-card': 'cover-credit-card.webp', 'spasibo': 'cover-spasibo.webp', 'law-115': 'cover-law-115.webp', 'ai-photo-guide': 'cover-ai-photo-guide.webp', 'succession': 'cover-succession.webp', 'architecture': 'cover-architecture.webp', 'cdto': 'cover-cdto.webp', 'protech': 'cover-protech.webp', 'tsifra-sites': 'cover-tsifra-sites.webp', 'editorial': 'cover-live-growth.webp', 'genai': 'cover-genai.webp', 'sustainability': 'cover-sustainability.webp', 'special-covers': 'cover-special-covers.webp', 'zaimi-slot': 'cover-zaimi-slot.webp', 'algorithms': 'cover-algorithms.webp', 'photo-guide': 'cover-photo-guide.webp', 'presentation': 'cover-presentation.webp', 'forum': 'cover-forum-stage.webp', 'treasury': 'cover-treasury.webp', 'telegram-guide': 'cover-telegram-guide.webp', 'video-system': 'cover-video-system.webp'}

ANIM = {'video-system': 'anim-video-system.mp4', 'photo-guide': 'anim-photo-guide.mp4', 
        'succession': 'anim-succession.mp4', 'ai-photo-guide': 'anim-ai-photo-guide.mp4', 'protech': 'anim-protech.mp4', 'tsifra-sites': 'anim-tsifra-sites.mp4', 'spasibo': 'v-sp-g1.mp4', 'treasury': 'v-tr-s02-hd.mp4', 'credit-card': 'v-cc-g1.mp4'}

LIVE_KEYS = {'stsenarii-rosta': 'live-growth', 'biblioteka-promptov': 'live-prompts', 'sberprotech-2026': 'live-tech2026',
             'vzaimodeistvie-cheloveka': 'live-human-ai', 'novie-ii-professii': 'live-ai-roles',
             'bezopasnie-sdelki': 'live-safe-deals', 'konstruktor-doveriya': 'live-trust',
             'ustoichivogo-razvitiya': 'live-sustainability', 'tsifra-v-dele-episode-1': 'live-tsifra-s1',
             'tsifra-v-dele-2-sezon': 'live-tsifra-s2'}


def live_key(url):
    for frag, key in LIVE_KEYS.items():
        if frag in url:
            return key
    raise KeyError(url)



import pathlib
ROOT = pathlib.Path(__file__).resolve().parent.parent

FEATURE_ALT_KO = {
    'cover-architecture.webp': '미래의 비즈니스 설계 커버',
    'cover-telegram-guide.webp': '텔레그램 채널 비주얼 시스템 커버',
    'cover-forum.webp': 'SberBusiness 포럼 2023 커버',
}


def srcset(a, img, sizes):
    """Responsive attributes for covers that have -720/-1080 versions."""
    stem = img[:-5]
    if not img.startswith('cover-') or not (ROOT / 'assets' / f'{stem}-720.webp').exists():
        return ''
    return f' srcset="{a}{stem}-720.webp 720w, {a}{stem}-1080.webp 1080w, {a}{img} 1400w" sizes="{sizes}"'

def build_feed(lang):
    ko = lang == 'ko'
    a = '../assets/' if ko else './assets/'
    out = []
    for cat in CATEGORIES:
        out.append(f'        <article class="category-panel" id="{cat["id"]}" data-index="{cat["index"]}" data-title="{cat["title"]}">')
        out.append(f'          <header class="category-panel__header"><h2>{cat["title"]}</h2><span>{cat["index"]}</span></header>')
        if cat['feature']:
            img, alt = cat['feature']
            if ko:
                alt = FEATURE_ALT_KO.get(img, alt)
            rs = srcset(a, img, '(max-width: 900px) 100vw, 75vw')
            out.append(f'          <figure class="project-feature" tabindex="0"><img src="{a}{img}"{rs} alt="{alt}" loading="lazy" decoding="async" /></figure>')
        if cat['id'] == 'category-korea':
            out.append(f'          <p class="category-panel__note">{KOREA_NOTE[1 if ko else 0]}</p>')
        out.append(f'          <div class="project-grid" aria-label="{cat["title"]}">')
        for i, (kind, ref, shape, img, t_en, t_ko, g_en, g_ko) in enumerate(cat['cards']):
            title, tags = (t_ko, g_ko) if ko else (t_en, g_en)
            if kind == 'case' and ref in COVERS:
                img = COVERS[ref]
            meta = f'<div class="project-card__meta"><h3>{title}</h3><p class="project-card__tags">{tags}</p></div>'
            rs = srcset(a, img, '(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 30vw')
            pic = f'<img src="{a}{img}"{rs} alt="{title}" loading="lazy" decoding="async" />'
            block = ''
            if kind == 'case' and '#' in ref:
                ref, blk = ref.split('#'); block = f' data-block="{blk}"'
            key = ref if kind == 'case' else live_key(ref)
            if key in ANIM:
                pic = (f'<video src="{a}{ANIM[key]}" data-poster="{a}{img}" muted loop playsinline preload="none" '
                       f'aria-label="{title}"></video>')
            if kind == 'case':
                out.append(f'            <div class="project-card project-card--{shape}" data-case="{key}"{block} tabindex="0" style="--card-index: {i}">{meta}{pic}</div>')
            else:
                live = '<span class="project-card__live">LIVE</span>'
                out.append(f'            <div class="project-card project-card--{shape} project-card--live" data-case="{key}" tabindex="0" style="--card-index: {i}">{meta.replace("</p></div>", live + "</p></div>", 1)}{pic}</div>')
        out.append('          </div>')
        out.append('        </article>')
        out.append('')
    return '\n'.join(out).rstrip() + '\n'


def nav_links(lang):
    ko = lang == 'ko'
    rows = []
    for n, cat in enumerate(CATEGORIES):
        desc = DESC[cat['id']][1 if ko else 0]
        active = ' class="is-active"' if n == 0 else ''
        rows.append(f'          <a{active} href="#{cat["id"]}" data-description="{desc}"><span>{cat["title"]}</span><b>{cat["index"]}</b></a>')
    return '\n'.join(rows) + '\n'


# ---- Ordering by importance (strongest first). Keys: case id, or a unique part of a live URL.
SECTION_ORDER = ['category-art', 'category-digital', 'category-brand', 'category-korea']
CARD_ORDER = {
    'category-art': ['tsifra', 'law-115', 'forum', 'spasibo', 'treasury', 'credit-card'],
    'category-digital': ['cdto', 'protech', 'tsifra-sites', 'special-covers', 'succession', 'genai',
                         'zaimi-slot', 'sustainability', 'editorial'],
    'category-brand': ['video-system', 'telegram-guide', 'ai-photo-guide', 'presentation', 'photo-guide'],
    'category-korea': ['anu-day1', 'korea-ai-photo', 'concept-product'],
}


def _key_rank(cat_id, card):
    keys = CARD_ORDER[cat_id]
    ref = card[1]
    for i, k in enumerate(keys):
        if ref == k or (card[0] == 'live' and k in ref):
            return i
    raise KeyError(f'{cat_id}: no order for {ref}')


CATEGORIES.sort(key=lambda c: SECTION_ORDER.index(c['id']))
for _n, _cat in enumerate(CATEGORIES, 1):
    _cat['index'] = f'{_n:02d}'
    _cat['cards'].sort(key=lambda card, cid=_cat['id']: _key_rank(cid, card))
