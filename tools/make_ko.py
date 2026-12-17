"""Builds ko/index.html from index.html. Run after editing the English page:
   python3 tools/make_ko.py
Every English string must be found exactly once, so a changed EN text fails loudly."""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent

def main(feed_ko, nav_ko, fill):
  s = (root / 'index.html').read_text(encoding='utf-8')
  T = [
 ('<html lang="en">', '<html lang="ko">'),
 ('content="Anna Kuzina — art director based in Korea. Visual systems, key visuals, motion and web for B2B and tech brands."',
  'content="안나 쿠지나 — 한국에서 활동하는 아트 디렉터. B2B·테크 브랜드를 위한 비주얼 시스템, 키비주얼, 모션, 웹."'),
 ('<meta property="og:title" content="Anna Kuzina — Art Director, Korea" />', '<meta property="og:title" content="Anna Kuzina — 아트 디렉터 포트폴리오" />'),
 ('content="Visual systems, key visuals, motion and web for B2B and tech brands. Open to project work."',
  'content="B2B·테크 브랜드를 위한 비주얼 시스템, 키비주얼, 모션, 웹. 프로젝트 협업 가능."'),
 ('<title>Anna Kuzina — Art Director</title>', '<title>Anna Kuzina — 아트 디렉터</title>'),
 ('<link rel="stylesheet" href="./styles.css?v=61" />',
  '<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin />\n    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css" />\n    <link rel="stylesheet" href="../styles.css?v=61" />'),
 ('<link rel="canonical" href="https://anna-design-hub.github.io/portfolio/" />', '<link rel="canonical" href="https://anna-design-hub.github.io/portfolio/ko/" />'),
 ('<meta property="og:url" content="https://anna-design-hub.github.io/portfolio/" />', '<meta property="og:url" content="https://anna-design-hub.github.io/portfolio/ko/" />'),
 ('<a href="#about">ABOUT</a>', '<a href="#about">소개</a>'),
 ('<a href="./assets/Anna_Kuzina_Resume_EN.pdf" target="_blank" rel="noreferrer">CV</a>',
  '<a href="../assets/Anna_Kuzina_Resume_KO.pdf" target="_blank" rel="noreferrer">이력서</a>'),
 ('<a href="mailto:kyzia0002@gmail.com">EMAIL</a>', '<a href="mailto:kyzia0002@gmail.com">이메일</a>'),
 ('<a href="./" lang="en" hreflang="en" aria-current="page">EN</a>\n            <a href="./ko/" lang="ko" hreflang="ko">KO</a>',
  '<a href="../" lang="en" hreflang="en">EN</a>\n            <a href="./" lang="ko" hreflang="ko" aria-current="page">KO</a>'),
 ('<nav class="lang" aria-label="Language">', '<nav class="lang" aria-label="언어">'),
 ('Art director based in Korea. 100+ projects in 8 years, turning complex business and tech into clear visuals. I design and direct web, video, campaigns and brand systems myself.<br><span class="index__note">Remote collaboration · Meetings in Seoul</span>',
  '한국에서 활동하는 아트 디렉터 안나 쿠지나입니다. 8년간 100개 이상의 프로젝트를 진행하며 복잡한 비즈니스와 기술을 명확한 비주얼로 풀어왔습니다. 웹부터 영상, 캠페인, 브랜드 시스템까지 직접 디자인하고 디렉팅합니다.<br><span class="index__note">원격 협업 가능 · 서울 미팅 가능</span>'),
 ('OPEN TO PROJECT WORK →', '프로젝트 협업 가능 →'),
 ('SCROLL FOR WORK ↓', '작업 보기 ↓'),
 # about
 ('<h2 id="about-title">I turn <em data-step="1">complex business and tech content</em> into <em data-step="2">visual systems</em> <em data-step="3">teams can keep using</em>.</h2>',
  '<h2 id="about-title"><em data-step="1">복잡한 비즈니스·테크 콘텐츠</em>를 <em data-step="3">팀이 계속 쓸 수 있는</em> <em data-step="2">비주얼 시스템</em>으로 만듭니다.</h2>'),
 ('<li data-step="1"><b>01 / INPUT</b><span>Laws, research, data, interviews</span></li>', '<li data-step="1"><b>01 / 입력</b><span>법률, 리서치, 데이터, 인터뷰</span></li>'),
 ('<li data-step="2"><b>02 / SYSTEM</b><span>Grid, type, color, 3D, rules</span></li>', '<li data-step="2"><b>02 / 시스템</b><span>그리드, 타이포, 컬러, 3D, 규칙</span></li>'),
 ('<li data-step="3"><b>03 / IN USE</b><span>100+ projects, many makers, one look</span></li>', '<li data-step="3"><b>03 / 활용</b><span>100개 이상의 프로젝트, 여러 팀이 공유하는 일관된 비주얼</span></li>'),
 ('<span>PROJECTS</span></p>', '<span>프로젝트</span></p>'),
 ('<p class="project-index__map-label"><span>IN VIEW</span>', '<p class="project-index__map-label"><span>지금 보는 작업</span>'),
 ('<p>Since 2020 I have worked across the Sber ecosystem (SberBusiness, SberPro and SberMarketing), growing from designer to art director and design lead. More than 100 web, editorial and campaign projects, including 100+ SberPro web pages and landings (about 40 unique designs), a multi-city forum identity and a nine-episode video series.</p>',
  '<p>2020년부터 SberBusiness, SberPro, SberMarketing 등 Sber 생태계에서 일하며 디자이너에서 아트 디렉터, 비주얼 디렉션 리드로 성장했습니다. 100개 이상의 웹·에디토리얼·캠페인 프로젝트를 진행했고, 그중에는 SberPro 웹페이지·랜딩 100개 이상(고유 디자인 약 40개), 여러 도시에서 열린 포럼의 아이덴티티, 9편의 교육 영상 시리즈가 있습니다.</p>'),
 ('<p>I direct the idea, the visual language and the production behind it: shoots, motion, 3D and AI imagery. I work hands-on with editors, motion designers, developers and external studios, running 2–3 productions in parallel and leading a team of two designers and a motion designer. Now based in Korea, I work remotely and am open to projects with Korean and international teams.</p>',
  '<p>아이디어와 비주얼 언어, 그리고 이를 구현하는 촬영·모션·3D·AI 이미지 제작까지 디렉팅하며, 에디터, 모션 디자이너, 개발자, 외부 제작사와 직접 협업합니다. 2–3개의 프로덕션을 동시에 운영하며 디자이너 2명과 모션 디자이너 1명으로 구성된 팀을 이끌었습니다. 현재 한국에 거주하며 원격으로 일하고 있고, 한국 및 글로벌 팀과의 프로젝트에 열려 있습니다.</p>'),
 ('<dd>South Korea</dd>', '<dd>대한민국</dd>'),
 ('<dd>8+ years in design · 3+ as art director</dd>', '<dd>디자인 8년+ · 아트 디렉션 3년+</dd>'),
 ('RECOGNITION · AWARDS TO SBERPRO, THE MEDIA I DESIGN FOR', '수상 · 디자인을 담당한 SberPro의 주요 수상 이력'),
 ('<dd>Best Corporate Media (AKMR) — Winner, B2B Podcasts (Take a Slot)</dd>', '<dd>Best Corporate Media (AKMR) — B2B 팟캐스트 부문 수상 (Zaimi Slot)</dd>'),
 ('<dd>Digital Leaders — Project of the Year, Media</dd>', '<dd>Digital Leaders — 올해의 프로젝트, 미디어 부문</dd>'),
 ('<dd>Best Corporate Media (AKMR) — Best Technology Media</dd>', '<dd>Best Corporate Media (AKMR) — 최우수 테크 미디어</dd>'),
 ('<dd>Russian Creative Awards — Digital Project of the Year (SberPro Digital Development)</dd>', '<dd>Russian Creative Awards — 올해의 디지털 프로젝트 (SberPro 디지털 전환)</dd>'),
 ('<dd>Tagline Awards — Gold, Best Corporate Media</dd>', '<dd>Tagline Awards — 금상, 최우수 기업 미디어</dd>'),
 ('<dd>Korean (TOPIK 4) · English · Russian</dd>', '<dd>한국어 (TOPIK 4급) · 영어 · 러시아어</dd>'),
 ('<dd>Project work · Long-term collaboration</dd>', '<dd>프로젝트 협업 · 장기 협업</dd>'),
 ('<ul class="about__services" aria-label="What I can take on">', '<ul class="about__services" aria-label="맡을 수 있는 일">'),
 ('<li>Visual &amp; brand systems</li>', '<li>비주얼·브랜드 시스템</li>'),
 ('<li>Key visuals &amp; campaigns</li>', '<li>키비주얼·캠페인</li>'),
 ('<li>Motion &amp; video art direction</li>', '<li>모션·영상 아트 디렉션</li>'),
 ('<li>Web &amp; editorial design</li>', '<li>웹·에디토리얼 디자인</li>'),
 ('<li>AI visual direction</li>', '<li>AI 비주얼 디렉션</li>'),
 ('<li>Executive presentations</li>', '<li>경영진 프레젠테이션</li>'),
 ('<a class="about__button about__button--solid" href="mailto:kyzia0002@gmail.com?subject=Project%20inquiry">EMAIL ME</a>\n          <a class="about__button" href="./assets/Anna_Kuzina_Resume_EN.pdf" target="_blank" rel="noreferrer">CV · EN</a>\n          <a class="about__button" href="./assets/Anna_Kuzina_Resume_KO.pdf" target="_blank" rel="noreferrer">이력서 · KO</a>',
  '<a class="about__button about__button--solid" href="mailto:kyzia0002@gmail.com?subject=%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8%20%EB%AC%B8%EC%9D%98">이메일 보내기</a>\n          <a class="about__button" href="../assets/Anna_Kuzina_Resume_KO.pdf" target="_blank" rel="noreferrer">이력서 · KO</a>\n          <a class="about__button" href="../assets/Anna_Kuzina_Resume_EN.pdf" target="_blank" rel="noreferrer">CV · EN</a>'),
 ('<a href="./ko/" lang="ko" hreflang="ko">한국어 버전</a>', '<a href="../" lang="en" hreflang="en">English version</a>'),
 ('<a href="#top">BACK TO TOP ↑</a>', '<a href="#top">맨 위로 ↑</a>'),
 ('aria-label="Close project details">CLOSE ×</button>', 'aria-label="닫기">닫기 ×</button>'),
 ('VIEW PROJECT ↗</a>', '프로젝트 보기 ↗</a>'),
 ('<script src="./script.js?v=61"></script>', '<script src="../script.js?v=61"></script>'),
]
  T += [
   ('decoding="async" alt="Tsifra v dele studio shoot" />', 'decoding="async" alt="Tsifra v dele 스튜디오 촬영" />'),
   ('decoding="async" alt="The CDTO Role research website" />', 'decoding="async" alt="CDTO 역할 리서치 웹사이트" />'),
   ('decoding="async" alt="SberBusiness Spasibo film" />', 'decoding="async" alt="SberBusiness Spasibo 영상" />'),
   ('decoding="async" alt="Video production system" />', 'decoding="async" alt="영상 제작 시스템" />'),
   ('decoding="async" alt="Generations editorial website" />', 'decoding="async" alt="세대 에디토리얼 웹사이트" />'),
   ('decoding="async" alt="SberBusiness Forums 2023" />', 'decoding="async" alt="SberBusiness 포럼 2023" />'),
   ('decoding="async" alt="SberPro Tech 2026 key visual" />', 'decoding="async" alt="SberPro Tech 2026 키 비주얼" />'),
   ('decoding="async" alt="AI for Sustainable Development site" />', 'decoding="async" alt="지속가능한 발전을 위한 AI 사이트" />'),
   ('decoding="async" alt="Executive presentation system" />', 'decoding="async" alt="경영진 프레젠테이션 시스템" />'),
   ('aria-label="Open Tsifra v dele studio shoot"', 'aria-label="Tsifra v dele 스튜디오 촬영 열기"'),
   ('aria-label="Open The CDTO Role research website"', 'aria-label="CDTO 역할 리서치 웹사이트 열기"'),
   ('aria-label="Open SberBusiness Spasibo film"', 'aria-label="SberBusiness Spasibo 영상 열기"'),
   ('aria-label="Open Video production system"', 'aria-label="영상 제작 시스템 열기"'),
   ('aria-label="Open Generations editorial website"', 'aria-label="세대 에디토리얼 웹사이트 열기"'),
   ('aria-label="Open SberBusiness Forums 2023"', 'aria-label="SberBusiness 포럼 2023 열기"'),
   ('aria-label="Open SberPro Tech 2026 key visual"', 'aria-label="SberPro Tech 2026 키 비주얼 열기"'),
   ('aria-label="Open AI for Sustainable Development site"', 'aria-label="지속가능한 발전을 위한 AI 사이트 열기"'),
   ('aria-label="Open Executive presentation system"', 'aria-label="경영진 프레젠테이션 시스템 열기"'),
  ]
  T += [
   ('<a href="#category-korea" data-category="korea">KOREA / SELF-INITIATED</a>', '<a href="#category-korea" data-category="korea">한국 · 자체 프로젝트</a>'),
   ('<a href="#category-art" data-category="art">ART DIRECTION &amp; MOTION</a>', '<a href="#category-art" data-category="art">아트 디렉션 · 모션</a>'),
   ('<a href="#category-digital" data-category="digital">DIGITAL / WEB</a>', '<a href="#category-digital" data-category="digital">디지털 · 웹</a>'),
   ('<a href="#category-brand" data-category="brand">BRAND SYSTEMS</a>', '<a href="#category-brand" data-category="brand">브랜드 시스템</a>'),
   ('<h1 id="page-title">SELECTED<br />VISUAL WORK</h1>', '<h1 id="page-title">선별한<br />비주얼 작업</h1>'),
   ('<span class="page-loader__label">ANNA KUZINA / SELECTED WORK</span>', '<span class="page-loader__label">안나 쿠지나 / 주요 작업</span>'),
   ('<p class="mark">ANNA KUZINA · ART DIRECTOR · KOREA</p>', '<p class="mark">안나 쿠지나 · 아트 디렉터 · 한국</p>'),
   ('rel="noreferrer">BEHANCE</a>', 'rel="noreferrer">비핸스</a>'),
   ('<span class="sound__label">SOUND ON</span>', '<span class="sound__label">사운드 켜짐</span>'),
   ('<figcaption><span>01</span>TSIFRA V DELE / STUDIO</figcaption>', '<figcaption><span>01</span>TSIFRA V DELE / 스튜디오</figcaption>'),
   ('<figcaption><span>02</span>CDTO / RESEARCH WEB</figcaption>', '<figcaption><span>02</span>CDTO / 리서치 웹</figcaption>'),
   ('<figcaption><span>03</span>SPASIBO / 3D FILM</figcaption>', '<figcaption><span>03</span>SPASIBO / 3D 영상</figcaption>'),
   ('<figcaption><span>04</span>VIDEO / SYSTEM</figcaption>', '<figcaption><span>04</span>영상 / 제작 시스템</figcaption>'),
   ('<figcaption><span>05</span>GENERATIONS / EDITORIAL</figcaption>', '<figcaption><span>05</span>세대 / 에디토리얼</figcaption>'),
   ('<figcaption><span>06</span>FORUM / EVENT</figcaption>', '<figcaption><span>06</span>포럼 / 행사</figcaption>'),
   ('<figcaption><span>07</span>SBERPRO TECH / KEY VISUAL</figcaption>', '<figcaption><span>07</span>SBERPRO TECH / 키 비주얼</figcaption>'),
   ('<figcaption><span>08</span>SUSTAINABILITY / 3D WEB</figcaption>', '<figcaption><span>08</span>지속가능성 / 3D 웹</figcaption>'),
   ('<figcaption><span>09</span>PRESENTATIONS / SYSTEM</figcaption>', '<figcaption><span>09</span>프레젠테이션 / 시스템</figcaption>'),
  ]
  for a, b in T:
    n = s.count(a)
    assert n == 1, f'{n}x: {a[:80]}'
    s = s.replace(a, b)
  s = s.replace('src="./assets/', 'src="../assets/').replace('href="./assets/favicon.svg"', 'href="../assets/favicon.svg"')
  s = fill(s, 'FEED', feed_ko)
  s = fill(s, 'NAV', nav_ko)
  import re
  left = re.findall(r'(?:src|href)="\./(?:assets|script|styles)[^"]*"', s)
  assert not left, left
  out = root / 'ko' / 'index.html'
  out.parent.mkdir(exist_ok=True)
  out.write_text(s, encoding='utf-8')
  print('wrote', out)
