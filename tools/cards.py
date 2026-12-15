"""Single source for the project feed (cards) in both languages.
build_feed(lang) returns the HTML between <!-- FEED:START --> and <!-- FEED:END -->.
Card kinds: 'case' opens the case panel (data in script.js), 'live' links straight to the site."""

SBER = 'https://sber.pro/special/'

CATEGORIES = [
    {
        'id': 'category-digital', 'index': '01', 'title': 'DIGITAL / WEB',
        'feature': ('cover-architecture.webp', 'Designing the Business of the Future cover'),
        'cards': [
            ('case', 'architecture', 'portrait', 'web-business-architecture.webp',
             'DESIGNING THE BUSINESS OF THE FUTURE', '미래 비즈니스 설계',
             'INFORMATION DESIGN · WEB · AI VISUALS', '정보 디자인 · 웹 · AI 비주얼'),
            ('case', 'cdto', 'landscape', 'web-cdto.webp',
             'THE CDTO ROLE', 'CDTO 역할 연구',
             'RESEARCH · DATA · WEB', '리서치 · 데이터 · 웹'),
            ('case', 'succession', 'portrait', 'web-succession.webp',
             'GENERATIONS: FAMILY BUSINESS', '세대: 가업 승계 이야기',
             'EDITORIAL · PHOTO · WEB', '에디토리얼 · 사진 · 웹'),
            ('live', SBER + 'stsenarii-rosta/', 'landscape', 'cover-live-growth.webp',
             'GROWTH SCENARIOS', '성장 시나리오',
             'DATA STORY · INTERACTIVE TEST', '데이터 스토리 · 인터랙티브 테스트'),
            ('live', SBER + 'biblioteka-promptov-dlya-gigachat/', 'landscape', 'cover-live-prompts.webp',
             'GIGACHAT PROMPT LIBRARY', 'GigaChat 프롬프트 라이브러리',
             'INTERACTIVE TOOL · WEB', '인터랙티브 도구 · 웹'),
            ('case', 'protech', 'landscape', 'cover-protech.webp',
             'SBERPRO TECH 2026', 'SberPro Tech 2026',
             'EVENT SITE · KEY VISUAL · LIVESTREAM', '행사 사이트 · 키 비주얼 · 생중계'),
            ('live', SBER + 'kak-proektirovat-vzaimodeistvie-cheloveka-i-ii/', 'landscape', 'cover-live-human-ai.webp',
             'DESIGNING HUMAN–AI INTERACTION', '인간과 AI의 상호작용 설계',
             'EDITORIAL · WEB', '에디토리얼 · 웹'),
            ('live', SBER + 'novie-ii-professii-kak-rukovoditelyu-upravlyat-gibridnimi-komandami/', 'landscape', 'cover-live-ai-roles.webp',
             'NEW AI ROLES &amp; HYBRID TEAMS', '새로운 AI 직무와 하이브리드 팀',
             'EDITORIAL · DATA VIZ · TEST', '에디토리얼 · 데이터 시각화 · 테스트'),
            ('case', 'tsifra#8', 'landscape', 'tsifra-site-s2.webp',
             'TSIFRA V DELE · SEASON SITES', 'TSIFRA V DELE · 시즌 웹사이트',
             'LANDING · EPISODE PAGES · WEB', '랜딩 · 에피소드 페이지 · 웹'),
            ('live', SBER + 'konstruktor-doveriya/', 'landscape', 'cover-live-trust.webp',
             'TRUST BUILDER', '신뢰 구축 도구',
             'INTERACTIVE STORY · WEB', '인터랙티브 스토리 · 웹'),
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
            ('case', 'algorithms', 'landscape', 'cover-algorithms.webp',
             'ALGORITHMS VS CHAOS', '알고리즘 vs 혼돈',
             'EDITORIAL · AI VISUALS · WEB', '에디토리얼 · AI 비주얼 · 웹'),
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
            ('case', 'mortgage', 'landscape', 'motion-mortgage.webp',
             'MORTGAGE LOANS FOR ORGANISATIONS', '법인 모기지 대출',
             '3D VIDEO · CLIENT-SIDE CURATION', '3D 영상 · 클라이언트 측 큐레이션'),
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
    'category-digital': ('13 published SberPro web projects, from content structure to final interface.',
                         'SberPro에서 공개한 웹 프로젝트. 콘텐츠 구조부터 최종 인터페이스까지.'),
    'category-brand': ('Practical guides and an executive presentation system for repeat production.',
                       '반복 제작을 위한 실무형 가이드와 경영진 프레젠테이션 시스템.'),
    'category-art': ('Events, video series and promo films I art-directed.',
                     '아트 디렉션을 맡은 행사, 영상 시리즈, 프로모션 영상.'),
    'category-korea': ('Self-initiated work for the Korean market: concepts and my own product.',
                       '한국 시장을 위한 자체 프로젝트: 콘셉트 작업과 직접 만든 제품.'),
}

KOREA_NOTE = ('Concept work, not client commissions. Made to show how I would approach Korean brands.',
              '클라이언트 의뢰가 아닌 콘셉트 작업입니다. 한국 브랜드라면 어떻게 접근할지 보여주기 위해 만들었습니다.')


COVERS = {'mortgage': 'cover-mortgage.webp', 'credit-card': 'cover-credit-card.webp', 'spasibo': 'cover-spasibo.webp', 'law-115': 'cover-law-115.webp', 'ai-photo-guide': 'cover-ai-photo-guide.webp', 'succession': 'cover-succession.webp', 'architecture': 'cover-architecture.webp', 'cdto': 'cover-cdto.webp', 'protech': 'cover-protech.webp', 'genai': 'cover-genai.webp', 'sustainability': 'cover-sustainability.webp', 'special-covers': 'cover-special-covers.webp', 'zaimi-slot': 'cover-zaimi-slot.webp', 'algorithms': 'cover-algorithms.webp', 'photo-guide': 'cover-photo-guide.webp', 'presentation': 'cover-presentation.webp', 'forum': 'cover-forum-stage.webp', 'treasury': 'cover-treasury.webp', 'telegram-guide': 'cover-telegram-guide.webp', 'video-system': 'cover-video-system.webp'}

ANIM = {'video-system': 'anim-video-system.mp4', 'photo-guide': 'anim-photo-guide.mp4', 
        'succession': 'anim-succession.mp4', 'ai-photo-guide': 'anim-ai-photo-guide.mp4', 'protech': 'anim-protech.mp4'}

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
    'category-art': ['tsifra', 'law-115', 'forum', 'spasibo', 'treasury', 'credit-card', 'mortgage'],
    'category-digital': ['cdto', 'protech', 'genai', 'special-covers', 'sustainability', 'zaimi-slot', 'architecture',
                         'succession', 'algorithms', 'biblioteka-promptov', 'stsenarii-rosta',
                         'novie-ii-professii', 'vzaimodeistvie-cheloveka', 'tsifra#8', 'konstruktor-doveriya'],
    'category-brand': ['video-system', 'telegram-guide', 'ai-photo-guide', 'presentation', 'photo-guide'],
    'category-korea': ['korea-ai-photo', 'concept-product', 'anu-day1'],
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
