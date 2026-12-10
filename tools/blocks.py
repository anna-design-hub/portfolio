"""Behance-style case feeds: list of (layout, [images], caption_en, caption_ko). layout: full | half."""
B = {
 'tsifra': [
  ('full', ['tsifra-s2-cover.webp'], 'Season 2 landing: the studio table and quotes from the episodes as the first screen.', '시즌 2 랜딩: 스튜디오 테이블과 에피소드 속 인용문으로 만든 첫 화면.'),
  ('half', ['tsifra-studio-lamps.webp', 'tsifra-studio-palette.webp'], 'Studio concept: vertical light lines and a soft four-colour palette that every frame keeps.', '스튜디오 콘셉트: 세로 조명 라인과 부드러운 4색 팔레트가 모든 장면을 하나로 묶습니다.'),
  ('full', ['tsifra-titles.webp'], 'Speaker title: a frosted-glass plate that names the guest without covering the shot.', '출연자 자막: 화면을 가리지 않는 반투명 유리 플레이트.'),
  ('full', ['tsifra-graphics.webp'], 'On-screen graphics: big numbers, data dashboards and topic plates in one system.', '화면 그래픽: 큰 숫자, 데이터 대시보드, 주제 플레이트가 하나의 시스템으로.'),
  ('full', ['tsifra-storyboard.webp'], 'Opening storyboard: from the SberPro logo through the player interface to the series title.', '오프닝 스토리보드: SberPro 로고에서 플레이어 인터페이스를 거쳐 시리즈 타이틀까지.'),
  ('full', ['tsifra-announces.webp'], 'Episode announcements: one template for every guest line-up.', '에피소드 공지: 출연진이 바뀌어도 하나의 템플릿.'),
  ('half', ['tsifra-s2-landing.webp', 'page-tsifra-s1.webp'], 'Landing pages for both seasons carry the same visual system to the web.', '두 시즌의 랜딩페이지가 같은 비주얼 시스템을 웹으로 이어갑니다.'),
 ],
 'law-115': [
  ('full', ['g-115-final.webp'], 'Final frames: short typographic messages over the presenter, one per idea.', '최종 프레임: 진행자 위에 놓인 짧은 타이포 메시지, 장면마다 하나의 메시지.'),
  ('half', ['d-law-115-1.webp', 'd-law-115-2.webp'], 'Storyboards: every scene sketched before the shoot, from framing to title placement.', '스토리보드: 촬영 전 모든 장면을 구도와 자막 위치까지 스케치했습니다.'),
  ('full', ['g-115-concept.webp'], 'Concept board: how the 3D objects, light and titles work together.', '콘셉트 보드: 3D 오브젝트, 빛, 타이틀이 함께 작동하는 방식.'),
  ('half', ['d-law-115-3.webp', 'd-law-115-4.webp'], 'Graphic objects and title frames share one teal palette across nine episodes.', '그래픽 오브젝트와 타이틀 프레임이 9편 내내 같은 청록 팔레트를 공유합니다.'),
  ('full', ['g-115-process.webp'], 'Production board: storyboards, 3D, palette and final frames in one place for the team.', '제작 보드: 스토리보드, 3D, 팔레트, 최종 프레임을 팀을 위해 한곳에.'),
 ],
 'forum': [
  ('full', ['motion-forum.webp'], 'Key visual: a glass ring with knitted 3D textures, the core image of the forum series.', '키비주얼: 니트 질감의 3D 오브젝트와 유리 링, 포럼 시리즈의 핵심 이미지.'),
  ('half', ['d-forum-1.webp', 'd-forum-3.webp'], 'Texture close-up and the broadcast countdown built from the same 3D language.', '질감 디테일과 같은 3D 언어로 만든 방송 카운트다운.'),
  ('full', ['motion-feature.webp'], 'Broadcast package: countdowns, pauses, speaker plates and product screens.', '방송 패키지: 카운트다운, 휴식 화면, 연사 플레이트, 상품 화면.'),
  ('half', ['d-forum-4.webp', 'd-forum-5.webp'], 'Event title and product icons: one system from stage to screen.', '행사 타이틀과 상품 아이콘: 무대부터 화면까지 하나의 시스템.'),
 ],
 'cdto': [
  ('full', ['web-cdto.png'], 'First screen: the study title set over an AI-generated glass visual.', '첫 화면: AI로 만든 유리 비주얼 위에 놓인 연구 타이틀.'),
  ('full', ['d-cdto-1.webp'], 'Typography as the image: the headline lives inside the visual, not on top of it.', '이미지가 된 타이포: 헤드라인이 비주얼 위가 아니라 안에 있습니다.'),
  ('full', ['d-cdto-2.webp'], 'Glass detail: light and material carry the research mood.', '유리 디테일: 빛과 재질이 연구의 분위기를 만듭니다.'),
 ],
 'architecture': [
  ('full', ['web-business-architecture.png'], 'First screen: abstract strategy turned into one calm image and a clear headline.', '첫 화면: 추상적인 전략을 하나의 차분한 이미지와 명확한 헤드라인으로.'),
  ('full', ['d-architecture-1.webp'], 'Headline over AI-generated ribbons: structure as the visual metaphor.', 'AI로 만든 리본 위의 헤드라인: 구조를 시각적 은유로.'),
  ('full', ['d-architecture-2.webp'], 'Detail: light and depth of the hero visual.', '디테일: 메인 비주얼의 빛과 깊이.'),
 ],
 'succession': [
  ('full', ['d-succession-1.webp'], 'Real people first: the founders and heirs from the stories lead the page.', '실제 인물이 먼저: 이야기 속 창업자와 후계자가 페이지를 이끕니다.'),
  ('half', ['web-succession.png', 'd-succession-3.webp'], 'First screen and the editorial lead: photography, data and text in one rhythm.', '첫 화면과 리드 문단: 사진, 데이터, 텍스트가 하나의 리듬으로.'),
 ],
 'video-system': [
  ('full', ['g-video-04.webp'], 'Guide cover: one entry point for every video format.', '가이드 표지: 모든 영상 포맷의 하나의 입구.'),
  ('full', ['g-video-03.webp'], 'Product video standard: close-ups, wide shots, benefits and calls to action defined in advance.', '제품 영상 기준: 클로즈업, 와이드, 혜택, 콜투액션을 미리 정의했습니다.'),
  ('full', ['g-video-01.webp'], 'System map: formats, graphics, sound and reusable assets in one browsable file.', '시스템 맵: 포맷, 그래픽, 사운드, 재사용 에셋을 하나의 파일에.'),
  ('full', ['g-video-02.webp'], 'Design layer: titles, packshots and logo animations ready to reuse.', '디자인 레이어: 바로 재사용할 수 있는 타이틀, 팩샷, 로고 애니메이션.'),
 ],
 'telegram-guide': [
  ('full', ['d-telegram-guide-1.webp'], 'Main object: glass, metal and light define the channel’s look.', '메인 오브젝트: 유리, 금속, 빛이 채널의 룩을 정합니다.'),
  ('half', ['d-telegram-guide-2.webp', 'd-telegram-guide-6.webp'], 'Dark and light scenes with exact material ratios, so any maker can repeat them.', '재질 비율까지 정한 어두운 장면과 밝은 장면, 누구나 반복할 수 있도록.'),
  ('half', ['d-telegram-guide-3.webp', 'd-telegram-guide-4.webp'], 'Posts built from the system: photo, 3D and type in one frame.', '시스템으로 만든 게시물: 사진, 3D, 타이포가 한 프레임에.'),
  ('full', ['g-tg-03.webp'], 'Applications: banners and covers for different topics, one recognisable style.', '적용 사례: 주제는 달라도 알아볼 수 있는 하나의 스타일.'),
 ],
 'ai-photo-guide': [
  ('full', ['g-ai-03.webp'], 'Result: a business scene generated to the guide’s rules for light, people and space.', '결과물: 빛, 인물, 공간 규칙에 맞춰 생성한 비즈니스 장면.'),
  ('full', ['g-ai-04.webp'], 'Same rules, different scene: consistency across makers.', '같은 규칙, 다른 장면: 제작자가 달라도 일관성 유지.'),
  ('full', ['g-ai-01.webp'], 'Prompt structure: the guide explains each part of the prompt and why it is there.', '프롬프트 구조: 각 요소가 왜 필요한지 설명합니다.'),
  ('full', ['g-ai-02.webp'], 'Variations: settings, actions and camera angles to choose from.', '변형 기준: 공간, 행동, 카메라 앵글 선택지.'),
 ],
 'photo-guide': [
  ('full', ['g-photo-01.webp'], 'Overview: light, colour, people and space as the four selection criteria.', '개요: 빛, 색, 인물, 공간 네 가지 선택 기준.'),
  ('half', ['g-photo-02.webp', 'g-photo-03.webp'], 'Sections on people and technology imagery with good and bad examples.', '인물과 기술 이미지 섹션, 적합·부적합 사례와 함께.'),
 ],
 'presentation': [
  ('half', ['g-deck-01.webp', 'g-deck-05.webp'], 'Strategy and metrics: one key message per slide, numbers as the hero.', '전략과 지표: 슬라이드마다 하나의 메시지, 숫자가 주인공.'),
  ('half', ['g-deck-04.webp', 'g-deck-07.webp'], 'Dark and light templates for different audiences.', '청중에 따라 고르는 어두운 템플릿과 밝은 템플릿.'),
  ('half', ['g-deck-08.webp', 'g-deck-10.webp'], 'Research and effectiveness decks: data storytelling with charts and diagrams.', '리서치와 성과 자료: 차트와 다이어그램으로 하는 데이터 스토리텔링.'),
  ('half', ['g-deck-03.webp', 'g-deck-06.webp'], 'Discussion and media slides built from the same grid.', '같은 그리드로 만든 토론·미디어 슬라이드.'),
 ],
 'spasibo': [('full', ['motion-spasibo.png'], 'Frames from the film. The full video is on Behance.', '영상의 프레임. 전체 영상은 Behance에서 볼 수 있습니다.')],
 'treasury': [('full', ['motion-treasury.png'], 'Frames from the film. The full video is on Behance.', '영상의 프레임. 전체 영상은 Behance에서 볼 수 있습니다.')],
 'credit-card': [('full', ['motion-credit-card.png'], 'Frames from the 3D film. The full video is on Behance.', '3D 영상의 프레임. 전체 영상은 Behance에서 볼 수 있습니다.')],
 'mortgage': [('full', ['motion-mortgage.png'], 'Frames from the 3D film. The full video is on Behance.', '3D 영상의 프레임. 전체 영상은 Behance에서 볼 수 있습니다.')],
 'korea-ai-photo': [
  ('full', ['korea-ai-office.webp'], 'Office scene: daylight, real gestures and believable Korean workplaces.', '오피스 장면: 자연광, 실제 같은 제스처, 현실적인 한국 업무 공간.'),
  ('half', ['korea-ai-portrait-01.webp', 'korea-ai-portrait-03.webp'], 'Portraits: character, clothing and gaze set before the prompt.', '인물: 프롬프트 전에 캐릭터, 의상, 시선을 먼저 정합니다.'),
  ('half', ['korea-ai-team.webp', 'korea-ai-travel.webp'], 'Team and travel scenes from the same direction rules.', '같은 디렉션 규칙으로 만든 팀 장면과 여행 장면.'),
  ('half', ['korea-ai-editorial.webp', 'korea-ai-portrait-04.webp'], 'Editorial frames: light and framing do the storytelling.', '에디토리얼 프레임: 빛과 프레이밍이 이야기를 만듭니다.'),
 ],
 'concept-product': [
  ('half', ['concept-product-05.webp', 'concept-product-01.webp'], 'One idea per frame: speed, texture, calm.', '프레임마다 하나의 아이디어: 속도, 질감, 고요함.'),
  ('half', ['concept-product-11.webp', 'concept-product-12.webp'], 'The product keeps its real shape and label inside the scene.', '장면 안에서도 제품의 실제 형태와 라벨을 유지합니다.'),
  ('half', ['concept-product-04.webp', 'concept-product-09.webp'], 'Light and material studies for beauty and tech.', '뷰티와 테크를 위한 빛과 재질 연구.'),
 ],
 'anu-day1': [
  ('full', ['anu-day1-final.webp'], 'The product page: a first-day route for travellers landing in Korea.', '제품 페이지: 한국에 도착한 여행자를 위한 첫날 경로.'),
  ('full', ['anu-day1.webp'], 'Inside the guide: step-by-step routes instead of articles.', '가이드 내부: 글 대신 단계별 경로.'),
  ('full', ['anu-day1-design.webp'], 'Design system for the mobile-first guide.', '모바일 퍼스트 가이드의 디자인 시스템.'),
 ],
}
LIVE = {'live-growth': ('page-growth.webp', 'cover-live-growth.webp'), 'live-prompts': ('page-prompts.webp', 'cover-live-prompts.webp'),
        'live-tech2026': ('page-tech2026.webp', 'cover-live-tech2026.webp'), 'live-human-ai': ('page-human-ai.webp', 'cover-live-human-ai.webp'),
        'live-ai-roles': ('page-ai-roles.webp', 'cover-live-ai-roles.webp'), 'live-safe-deals': ('page-safe-deals.webp', 'cover-live-safe-deals.webp'),
        'live-trust': ('page-trust.webp', 'cover-live-trust.webp'), 'live-sustainability': ('page-sustainability.webp', 'cover-live-sustainability.webp')}
for k, (page, cover) in LIVE.items():
    B[k] = [('full', [page], 'The live page: first screen as it is published on sber.pro.', '공개된 페이지: sber.pro에 게시된 첫 화면 그대로.')]
