"""Builds ko/index.html from index.html. Run after editing the English page:
   python3 tools/make_ko.py
Every English string must be found exactly once, so a changed EN text fails loudly."""
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'index.html').read_text(encoding='utf-8')

T = [
 ('<html lang="en">', '<html lang="ko">'),
 ('content="Anna Kuzina — art director based in Korea. Visual systems, key visuals, motion and web for B2B and tech brands."',
  'content="안나 쿠지나 — 한국에서 활동하는 아트 디렉터. B2B·테크 브랜드를 위한 비주얼 시스템, 키비주얼, 모션, 웹."'),
 ('<meta property="og:title" content="Anna Kuzina — Art Director, Korea" />', '<meta property="og:title" content="Anna Kuzina — 아트 디렉터 포트폴리오" />'),
 ('content="Visual systems, key visuals, motion and web for B2B and tech brands. Open to project work."',
  'content="B2B·테크 브랜드를 위한 비주얼 시스템, 키비주얼, 모션, 웹. 프로젝트 협업 가능."'),
 ('<title>Anna Kuzina — Art Director</title>', '<title>Anna Kuzina — 아트 디렉터</title>'),
 ('<link rel="stylesheet" href="./styles.css?v=14" />',
  '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css" />\n    <link rel="stylesheet" href="../styles.css?v=14" />'),
 ('<a href="#about">ABOUT</a>', '<a href="#about">소개</a>'),
 ('<a href="./assets/Anna_Kuzina_Resume_EN.pdf" target="_blank" rel="noreferrer">CV</a>',
  '<a href="../assets/Anna_Kuzina_Resume_KO.pdf" target="_blank" rel="noreferrer">이력서</a>'),
 ('<a href="mailto:kyzia0002@gmail.com">EMAIL</a>', '<a href="mailto:kyzia0002@gmail.com">이메일</a>'),
 ('<a href="./" lang="en" hreflang="en" aria-current="page">EN</a>\n            <a href="./ko/" lang="ko" hreflang="ko">KO</a>',
  '<a href="../" lang="en" hreflang="en">EN</a>\n            <a href="./" lang="ko" hreflang="ko" aria-current="page">KO</a>'),
 ('<nav class="lang" aria-label="Language">', '<nav class="lang" aria-label="언어">'),
 ('Art director based in Korea. 8 years in design, 3&nbsp;as&nbsp;AD — visual systems, key visuals and motion for B2B and tech brands.',
  '한국에서 활동하는 아트 디렉터. 디자인 8년, 아트 디렉션 3년 — B2B·테크 브랜드를 위한 비주얼 시스템, 키비주얼, 모션.'),
 ('OPEN TO PROJECT WORK →', '프로젝트 협업 가능 →'),
 ('SCROLL FOR WORK ↓', '작업 보기 ↓'),
 ('data-description="Three of 13 published SberPro web projects, from content structure to final interface."',
  'data-description="SberPro에서 공개한 웹 프로젝트 13개 중 3개 — 콘텐츠 구조부터 최종 인터페이스까지."'),
 ('data-description="Practical guides and an executive presentation system for repeat production."',
  'data-description="반복 제작을 위한 실무형 가이드와 경영진 프레젠테이션 시스템."'),
 ('data-description="Art direction and motion cases for SberBusiness and 115-FZ."',
  'data-description="SberBusiness와 115-FZ 시리즈의 아트 디렉션·모션 케이스."'),
 # cards
 ('<h3>DESIGNING THE BUSINESS OF THE FUTURE</h3><p>A responsive web experience for strategic planning content, with a custom AI hero visual.</p>',
  '<h3>미래 비즈니스 설계</h3><p>전략 기획 콘텐츠를 위한 반응형 웹. 첫 화면 AI 비주얼까지 직접 제작했습니다.</p>'),
 ('<h3>THE CDTO ROLE</h3><p>A research experience for SberPro and TAdviser, from content structure to interface and hero visual.</p>',
  '<h3>CDTO 역할 연구</h3><p>SberPro·TAdviser 공동 연구를 위한 웹 — 콘텐츠 구조부터 인터페이스, 메인 비주얼까지.</p>'),
 ('<h3>BUSINESS SUCCESSION STORIES</h3><p>An editorial digital experience shaped around supplied photography and a clear reading flow.</p>',
  '<h3>비즈니스 승계 이야기</h3><p>실제 인물의 사진과 명확한 읽기 흐름으로 구성한 에디토리얼 웹.</p>'),
 ('<h3>VIDEO CONTENT PRODUCTION SYSTEM</h3><p>One browsable system for filming, graphics, sound, reusable assets and review standards.</p>',
  '<h3>영상 콘텐츠 제작 시스템</h3><p>촬영, 그래픽, 사운드, 재사용 에셋과 검수 기준을 하나로 묶은 시스템.</p>'),
 ('<h3>TELEGRAM CHANNEL VISUAL SYSTEM</h3><p>A repeatable guide for banner layouts, 3D objects, color, materials and lighting.</p>',
  '<h3>텔레그램 채널 비주얼 시스템</h3><p>배너 레이아웃, 3D 오브젝트, 컬러, 재질, 조명을 위한 반복 제작 가이드.</p>'),
 ('<h3>AI PHOTO GENERATION GUIDE</h3><p>Prompt structures and selection criteria for consistent business imagery.</p>',
  '<h3>AI 비주얼 제작 가이드</h3><p>일관된 비즈니스 이미지를 위한 프롬프트 구조와 선택 기준.</p>'),
 ('<h3>PHOTO SELECTION GUIDE</h3><p>A practical framework for judging stock and AI imagery by light, color, people and use.</p>',
  '<h3>에디토리얼 사진 선택 가이드</h3><p>빛, 색감, 인물과 사용 맥락으로 스톡·AI 이미지를 판단하는 기준.</p>'),
 ('<h3>EXECUTIVE PRESENTATIONS</h3><p>Templates and hierarchy rules that make strategy and data readable for leadership.</p>',
  '<h3>경영진 프레젠테이션</h3><p>전략과 데이터가 경영진에게 바로 읽히도록 만든 템플릿과 위계 규칙.</p>'),
 ('<h3>SBERBUSINESS FORUMS 2023</h3><p>A multi-city event identity connecting video, broadcast graphics, print and digital.</p>',
  '<h3>SberBusiness 포럼 2023</h3><p>영상, 방송 그래픽, 인쇄물과 디지털을 하나로 잇는 여러 도시의 행사 아이덴티티.</p>'),
 ('<h3>SBERBUSINESS CREDIT CARD</h3><p>Creative direction for a 3D promotional video and campaign visual language.</p>',
  '<h3>SberBusiness 신용카드</h3><p>3D 프로모션 영상과 캠페인 비주얼 언어의 크리에이티브 디렉션.</p>'),
 ('<h3>SBERTREASURY</h3><p>Creative direction for a promotional film translating a complex financial service into motion.</p>',
  '<h3>SberTreasury</h3><p>복잡한 금융 서비스를 모션으로 풀어낸 프로모션 영상의 크리에이티브 디렉션.</p>'),
 ('<h3>SBER BUSINESS SPASIBO</h3><p>Creative direction for a branded motion story designed for business audiences.</p>',
  '<h3>Sber Business Spasibo</h3><p>비즈니스 고객을 위한 브랜드 모션 스토리의 크리에이티브 디렉션.</p>'),
 ('<h3>MORTGAGE LOANS FOR ORGANISATIONS</h3><p>Client-side curation for a 3D promotional video with a consistent branded finish.</p>',
  '<h3>법인 모기지 대출</h3><p>일관된 브랜드 완성도를 위한 3D 프로모션 영상의 클라이언트 측 큐레이션.</p>'),
 ('<h3>115-FZ EDUCATIONAL VIDEO SERIES</h3><p>A nine-part series directed from crew selection and storyboards through graphics and post.</p>',
  '<h3>115-FZ 교육 영상 시리즈</h3><p>촬영팀 선정과 스토리보드부터 그래픽, 후반 제작까지 디렉팅한 9편의 시리즈.</p>'),
 # live list
 ('MORE LIVE PROJECTS / SBERPRO', 'MORE LIVE PROJECTS / 공개 프로젝트'),
 ('<span>Generations</span><small>Editorial storytelling · Photography · Data</small>', '<span>세대</span><small>에디토리얼 스토리텔링 · 사진 · 데이터</small>'),
 ('<span>SberPro Tech 2026</span><small>Event experience · Content structure · Web design</small>', '<span>SberPro Tech 2026</span><small>이벤트 경험 · 콘텐츠 구조 · 웹 디자인</small>'),
 ('<span>Digital in Business · Season 1</span><small>Video series · Art direction · Web</small>', '<span>비즈니스 인사이트 영상 시리즈 · 시즌 1</span><small>영상 시리즈 · 아트 디렉션 · 웹</small>'),
 ('<span>Digital in Business · Season 2</span><small>Video series · Art direction · Web</small>', '<span>비즈니스 인사이트 영상 시리즈 · 시즌 2</span><small>영상 시리즈 · 아트 디렉션 · 웹</small>'),
 ('<span>GigaChat Prompt Library</span><small>Interactive tool · Content structure · Web design</small>', '<span>GigaChat 프롬프트 라이브러리</span><small>인터랙티브 도구 · 콘텐츠 구조 · 웹 디자인</small>'),
 ('<span>Growth Scenarios</span><small>Data storytelling · Interactive test · Web design</small>', '<span>성장 시나리오</span><small>데이터 스토리텔링 · 인터랙티브 테스트 · 웹 디자인</small>'),
 ('<span>AI for Sustainable Development</span><small>B2B product page · Modular content · Web design</small>', '<span>지속가능한 발전을 위한 AI</span><small>B2B 제품 페이지 · 모듈형 콘텐츠 · 웹 디자인</small>'),
 ('<span>Designing Human–AI Interaction</span><small>Editorial experience · Content structure · Web design</small>', '<span>인간과 AI의 상호작용 설계</span><small>에디토리얼 경험 · 콘텐츠 구조 · 웹 디자인</small>'),
 ('<span>New AI Roles &amp; Hybrid Teams</span><small>Editorial design · Data visualisation · Interactive test</small>', '<span>새로운 AI 직무와 하이브리드 팀</span><small>에디토리얼 디자인 · 데이터 시각화 · 인터랙티브 테스트</small>'),
 ('<span>Sber Safe Deals</span><small>Product storytelling · Web design · Fintech</small>', '<span>Sber 안전 거래 서비스</span><small>제품 스토리텔링 · 웹 디자인 · 핀테크</small>'),
 ('<span>Trust Builder</span><small>Interactive story · Content structure · Web design</small>', '<span>신뢰 구축 도구</span><small>인터랙티브 스토리 · 콘텐츠 구조 · 웹 디자인</small>'),
 # about
 ('<h2 id="about-title">I turn complex business and tech content into visual systems teams can keep using.</h2>',
  '<h2 id="about-title">복잡한 비즈니스·테크 콘텐츠를 팀이 계속 쓸 수 있는 비주얼 시스템으로 만듭니다.</h2>'),
 ('<p>Since 2020 I have worked across the Sber ecosystem — SberBusiness, SberPro and SberMarketing — growing from designer to art director and head of a visual direction: more than 100 web, editorial and campaign projects, 13 published digital experiences, a multi-city forum identity and a nine-episode video series.</p>',
  '<p>2020년부터 SberBusiness, SberPro, SberMarketing 등 Sber 생태계에서 일하며 디자이너에서 아트 디렉터, 비주얼 디렉션 리드로 성장했습니다. 100개 이상의 웹·에디토리얼·캠페인 프로젝트, 13개의 공개 디지털 프로젝트, 여러 도시에서 열린 포럼의 아이덴티티, 9편의 교육 영상 시리즈를 진행했습니다.</p>'),
 ('<p>I direct the idea, the visual language and the production behind it — shoots, motion, 3D and AI imagery — and work hands-on with editors, motion designers, developers and external studios. Now based in Korea, working remotely and open to projects with Korean and international teams.</p>',
  '<p>아이디어와 비주얼 언어, 그리고 이를 구현하는 촬영·모션·3D·AI 이미지 제작까지 디렉팅하며, 에디터, 모션 디자이너, 개발자, 외부 제작사와 직접 협업합니다. 현재 한국에 거주하며 원격으로 일하고 있고, 한국 및 글로벌 팀과의 프로젝트에 열려 있습니다.</p>'),
 ('<dd>South Korea</dd>', '<dd>대한민국</dd>'),
 ('<dd>8+ years in design · 3+ as art director</dd>', '<dd>디자인 8년+ · 아트 디렉션 3년+</dd>'),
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
 ('<script src="./script.js?v=14"></script>', '<script src="../script.js?v=14"></script>'),
]
for a, b in T:
    n = s.count(a)
    assert n == 1, f'{n}x: {a[:80]}'
    s = s.replace(a, b)
s = s.replace('src="./assets/', 'src="../assets/')
import re; left=[m for m in re.findall(r'(?:src|href)="\./(?:assets|script|styles)[^"]*"', s)]; assert not left, left
out = root / 'ko' / 'index.html'
out.parent.mkdir(exist_ok=True)
out.write_text(s, encoding='utf-8')
print('wrote', out)
