"""Behance-style case feeds: list of (layout, [images], caption_en, caption_ko). layout: full | half."""
B = {
 'tsifra': [
  ('full', ['tsifra-prep-board.webp'], 'Preparation: glass panels and lamps marked on the frame, a light-angle check, lighting style, composition, palette, guest wardrobe and props. Every detail of the set was chosen before the shoot.', '준비: 화면 위에 유리 패널과 조명 위치를 표시하고, 조명 각도·조명 스타일·화면 구성·컬러 팔레트·출연자 의상·소품까지 촬영 전에 모두 정했습니다.'),
  ('full', ['tsifra-set-check.webp'], 'Set check with the crew before the guests arrive.', '출연자가 오기 전, 촬영팀과 함께 세트를 점검하는 모습.'),
  ('full', ['tsifra-shot-sketches.webp'], 'Shot plan: a sketch for every camera angle in the discussion and case-interview formats, next to the frame we shot.', '촬영 계획: 토론과 케이스 인터뷰 포맷의 모든 카메라 앵글을 스케치하고, 실제 촬영 화면과 나란히 놓았습니다.'),
  ('full', ['tsifra-on-set.webp'], 'On set: makeup, multicam, the camera monitor and the crew.', '촬영 현장: 메이크업, 멀티캠, 카메라 모니터, 촬영팀.'),
  ('full', ['tsifra-titles.webp'], 'Speaker title: a frosted-glass plate that names the guest without covering the shot.', '출연자 자막: 화면을 가리지 않는 반투명 유리 플레이트.'),
  ('full', ['tsifra-graphics-before-after.webp'], 'Graphics, before and after: definitions and data sit beside the speaker in the same glass style.', '그래픽 적용 전 → 후: 용어 설명과 데이터를 같은 유리 스타일로 화자 옆에 배치했습니다.'),
  ('full', ['tsifra-opening-s1.webp'], 'Season 1 opening storyboard: from the SberPro logo through the player interface to the series title.', '시즌 1 오프닝 스토리보드: SberPro 로고에서 플레이어 인터페이스를 거쳐 시리즈 타이틀까지.'),
  ('full', ['tsifra-opening-s2.webp'], 'Season 2 opening: a darker, deeper version of the same palette.', '시즌 2 오프닝: 같은 팔레트를 더 깊고 어둡게 확장했습니다.'),
  ('half', ['tsifra-site-s2.webp', 'tsifra-site-episodes.webp'], 'Live pages: the season 2 landing and the episode list carry the studio look to the web.', '실제 페이지: 시즌 2 랜딩과 에피소드 목록이 스튜디오의 룩을 웹으로 이어갑니다.'),
 ],
 'law-115': [
  ('full', ['law115-location.webp'], 'Location from scratch: the room layout, presenter wardrobe and branded hoodie, rented and bought furniture, and the props table.', '로케이션을 처음부터 구성: 공간 배치, 진행자 의상과 브랜드 후디, 렌탈·구매 가구, 소품 리스트까지 직접 정했습니다.'),
  ('half', ['d-law-115-1.webp', 'd-law-115-2.webp'], 'Storyboards: every scene sketched before the shoot, from framing to title placement.', '스토리보드: 촬영 전 모든 장면을 구도와 자막 위치까지 스케치했습니다.'),
  ('full', ['law115-casting-set.webp'], 'Presenter casting and the shoot: a self-tape, the set with the camera team, a color check and the multicam monitor.', '진행자 캐스팅과 촬영: 셀프 테이프, 촬영팀과 함께한 세트, 컬러 체크, 멀티캠 모니터.'),
  ('full', ['law115-final-frames.webp'], 'Final frames: one short typographic message per scene, placed in the space left for it in the storyboard.', '최종 장면: 장면마다 하나의 짧은 타이포 메시지를, 스토리보드에서 미리 비워 둔 자리에 놓았습니다.'),
  ('full', ['law115-3d-ui.webp'], '3D and interface graphics: soft teal objects, fabric and glass UI cards that explain the rules between the presenter scenes.', '3D와 인터페이스 그래픽: 부드러운 청록 오브젝트, 패브릭, 유리 UI 카드가 진행자 장면 사이에서 규정을 설명합니다.'),
  ('full', ['g-115-process.webp'], 'Production board: storyboards, 3D, palette and final frames in one place for the team.', '제작 보드: 스토리보드, 3D, 팔레트, 최종 프레임을 팀을 위해 한곳에.'),
 ],
 'forum': [
  ('full', ['motion-forum.webp'], 'Key visual: a glass ring with knitted 3D textures, the core image of the forum series.', '키비주얼: 니트 질감의 3D 오브젝트와 유리 링, 포럼 시리즈의 핵심 이미지.'),
  ('full', ['forum-on-site.webp'], 'On site: the stage screens, panel discussions and full halls in several cities.', '행사 현장: 여러 도시에서 열린 포럼의 무대 스크린, 패널 토론, 가득 찬 객석.'),
  ('full', ['forum-broadcast.webp'], 'Broadcast package: opening title, countdown, technical pause, speaker plates and session screens in one system.', '방송 그래픽: 오프닝 타이틀, 카운트다운, 휴식 화면, 연사 플레이트, 세션 화면을 하나의 시스템으로.'),
  ('full', ['forum-identity-print.webp'], 'Identity and print: city posters and press walls, the invitation with the programme, and social banners for every session.', '행사 아이덴티티와 인쇄물: 도시별 포스터와 포토월, 프로그램이 담긴 초대장, 세션별 SNS 배너.'),
  ('full', ['forum-3d-opening.webp'], '3D opening film. Creative lead: Anna Kuzina. Animation and production: Multiways.', '3D 오프닝 영상. 크리에이티브 리드: 안나 쿠지나, 애니메이션·제작: Multiways.'),
  ('full', ['motion-feature.webp'], 'Broadcast package for the forum series: countdowns, pauses, speaker plates and product screens.', '포럼 시리즈 방송 패키지: 카운트다운, 휴식 화면, 연사 플레이트, 상품 화면.'),
 ],
 'cdto': [
  ('full', ['web-cdto-hero.webp'], 'First screen and method: the study title over a custom glass visual, then the three research methods in one row.', '첫 화면과 연구 방법: 직접 만든 유리 비주얼 위의 타이틀, 그 아래 세 가지 연구 방법을 한 줄로.'),
  ('full', ['web-cdto-numbers.webp'], 'Data as objects: age, background and experience turned into 3D infographics instead of a table.', '오브젝트가 된 데이터: 나이, 전공, 경력을 표 대신 3D 인포그래픽으로 보여 줍니다.'),
  ('full', ['web-cdto-quotes.webp'], 'Expert quotes in a slider, and the study\'s conclusion set as one large statement.', '슬라이더로 넘기는 전문가 인용과, 큰 문장 하나로 정리한 연구 결론.'),
  ('half', ['web-cdto-70.webp', 'web-cdto-gigachat.webp'], 'The key number set like a headline, and a GigaChat summary for readers short on time.', '헤드라인처럼 놓은 핵심 수치, 시간이 없는 독자를 위한 GigaChat 요약.'),
  ('full', ['web-cdto-mobile.webp'], 'Mobile: the same hierarchy rebuilt for one column.', '모바일: 같은 위계를 한 열로 다시 구성했습니다.'),
 ],
 'architecture': [
  ('full', ['web-business-architecture.webp'], 'First screen: abstract strategy turned into one calm image and a clear headline.', '첫 화면: 추상적인 전략을 하나의 차분한 이미지와 명확한 헤드라인으로.'),
  ('full', ['d-architecture-1.webp'], 'Headline over AI-generated ribbons: structure as the visual metaphor.', 'AI로 만든 리본 위의 헤드라인: 구조를 시각적 은유로.'),
  ('full', ['d-architecture-2.webp'], 'Detail: light and depth of the hero visual.', '디테일: 메인 비주얼의 빛과 깊이.'),
 ],
 'succession': [
  ('full', ['d-succession-1.webp'], 'Real people first: the founders and heirs from the stories lead the page.', '실제 인물이 먼저: 이야기 속 창업자와 후계자가 페이지를 이끕니다.'),
  ('half', ['web-succession.webp', 'd-succession-3.webp'], 'First screen and the editorial lead: photography, data and text in one rhythm.', '첫 화면과 리드 문단: 사진, 데이터, 텍스트가 하나의 리듬으로.'),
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
  ('full', ['g-tg-03.webp'], 'Applications: banners and covers for different topics, one recognizable style.', '적용 사례: 주제는 달라도 알아볼 수 있는 하나의 스타일.'),
 ],
 'ai-photo-guide': [
  ('full', ['g-ai-03.webp'], 'Result: a business scene generated to the guide’s rules for light, people and space.', '결과물: 빛, 인물, 공간 규칙에 맞춰 생성한 비즈니스 장면.'),
  ('full', ['g-ai-04.webp'], 'Same rules, different scene: consistency across makers.', '같은 규칙, 다른 장면: 제작자가 달라도 일관성 유지.'),
  ('full', ['g-ai-01.webp'], 'Prompt structure: the guide explains each part of the prompt and why it is there.', '프롬프트 구조: 각 요소가 왜 필요한지 설명합니다.'),
  ('full', ['g-ai-02.webp'], 'Variations: settings, actions and camera angles to choose from.', '변형 기준: 공간, 행동, 카메라 앵글 선택지.'),
 ],
 'photo-guide': [
  ('full', ['g-photo-01.webp'], 'Overview: light, color, people and space as the four selection criteria.', '개요: 빛, 색, 인물, 공간 네 가지 선택 기준.'),
  ('half', ['g-photo-02.webp', 'g-photo-03.webp'], 'Sections on people and technology imagery with good and bad examples.', '인물과 기술 이미지 섹션, 적합·부적합 사례와 함께.'),
 ],
 'presentation': [
  ('half', ['g-deck-01.webp', 'g-deck-05.webp'], 'Strategy and metrics: one key message per slide, numbers as the hero.', '전략과 지표: 슬라이드마다 하나의 메시지, 숫자가 주인공.'),
  ('half', ['g-deck-04.webp', 'g-deck-07.webp'], 'Dark and light templates for different audiences.', '청중에 따라 고르는 어두운 템플릿과 밝은 템플릿.'),
  ('half', ['g-deck-08.webp', 'g-deck-10.webp'], 'Research and effectiveness decks: data storytelling with charts and diagrams.', '리서치와 성과 자료: 차트와 다이어그램으로 하는 데이터 스토리텔링.'),
  ('half', ['g-deck-03.webp', 'g-deck-06.webp'], 'Discussion and media slides built from the same grid.', '같은 그리드로 만든 토론·미디어 슬라이드.'),
 ],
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
  ('full', ['anu-day1-final.webp'], 'The product page: a first-day route for travelers landing in Korea.', '제품 페이지: 한국에 도착한 여행자를 위한 첫날 경로.'),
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
