const root = document.documentElement;
const stage = document.querySelector('.stage');
const pageLoader = document.querySelector('.page-loader');
const soundButton = document.querySelector('.sound');
const soundLabel = document.querySelector('.sound__label');
const works = [...document.querySelectorAll('.work')];
const categoryLinks = [...document.querySelectorAll('[data-category]')];
const categoryPanels = [...document.querySelectorAll('.category-panel')];
const categoryWorks = [...document.querySelectorAll('.project-feature, .project-card')];
const projectCards = [...document.querySelectorAll('.project-card[data-case]')];
const casePanelGallery = document.querySelector('.case-panel__gallery');
const casePanelDetails = document.querySelector('.case-panel__details');
const assetBase = document.documentElement.lang === 'ko' ? '../assets/' : './assets/';
const projectIndexLinks = [...document.querySelectorAll('.project-index__nav a')];
const contactLinks = [...document.querySelectorAll('.topbar__contacts a')];
const projectIndexCount = document.querySelector('.project-index__count');
const categoriesSection = document.querySelector('.categories');
const casePanel = document.querySelector('.case-panel');
const casePanelClose = document.querySelector('.case-panel__close');
const casePanelScroll = document.querySelector('.case-panel__scroll');
const casePanelEyebrow = document.querySelector('.case-panel__eyebrow');
const casePanelTitle = document.querySelector('#case-panel-title');
const casePanelIntro = document.querySelector('.case-panel__intro');
const casePanelRole = document.querySelector('[data-case-role]');
const casePanelOutput = document.querySelector('[data-case-output]');
const casePanelTask = document.querySelector('[data-case-task]');
const casePanelScale = document.querySelector('[data-case-scale]');
const caseMailLinks = [...document.querySelectorAll('[data-case-mail]')];
const casePanelImage = document.querySelector('.case-panel__visual img');
const casePanelVisual = document.querySelector('.case-panel__visual');
const casePanelStory = [...document.querySelectorAll('.case-panel__story section')];
const casePanelLink = document.querySelector('.case-panel__link');

let audioContext;
let masterGain;
let soundOn = false; // sound OFF by default
let soundReady = false;
let lastToneAt = 0;
let lastKnockAt = 0;
let lastCaseCard;

function finishPageLoad() {
  if (!pageLoader || pageLoader.classList.contains('is-done')) return;
  pageLoader.classList.add('is-progressing');
  window.setTimeout(() => pageLoader.classList.add('is-done'), 620);
}

requestAnimationFrame(() => pageLoader?.classList.add('is-progressing'));
if (document.readyState === 'complete') {
  window.setTimeout(finishPageLoad, 260);
} else {
  window.addEventListener('load', () => window.setTimeout(finishPageLoad, 260), { once: true });
}
window.setTimeout(finishPageLoad, 1500);

const frequencies = [196, 220, 247, 262, 294, 330, 370, 392, 440, 494];
const knockFrequencies = [76, 84, 92, 103];

function initAudio() {
  if (audioContext) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  audioContext = new AudioContext();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0.18;
  masterGain.connect(audioContext.destination);
}

function playTone(frequency, duration = 0.16, volume = 0.055, type = 'sine') {
  if (!soundOn || !audioContext || !masterGain) return;

  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 1.12, now + duration);
  filter.type = 'lowpass';
  filter.frequency.value = 1400;
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
}

function playSoftKnock(frequency = 82, volume = 0.075) {
  if (!soundOn || !soundReady || !audioContext || !masterGain || audioContext.state !== 'running') return;

  const time = performance.now();
  if (time - lastKnockAt < 55) return;
  lastKnockAt = time;

  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  const filter = audioContext.createBiquadFilter();

  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(frequency * 1.35, now);
  oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.72, now + 0.12);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(430, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  oscillator.start(now);
  oscillator.stop(now + 0.15);
}

async function startSound(playFeedback = true) {
  initAudio();
  if (!audioContext) return false;
  await audioContext.resume();
  soundReady = audioContext.state === 'running';
  if (soundReady && playFeedback) playSoftKnock(78, 0.065);
  return soundReady;
}

async function unlockDefaultSound(event) {
  if (!soundOn || soundReady || soundButton.contains(event.target)) return;
  await startSound(true);
}

document.addEventListener('pointerdown', unlockDefaultSound, { capture: true });
document.addEventListener('keydown', unlockDefaultSound, { capture: true });

soundButton.addEventListener('click', async () => {
  soundOn = !soundOn;
  soundButton.setAttribute('aria-pressed', String(soundOn));
  soundButton.setAttribute('aria-label', document.documentElement.lang === 'ko' ? (soundOn ? '사운드 끄기' : '사운드 켜기') : (soundOn ? 'Turn sound off' : 'Turn sound on'));
  soundLabel.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';
  if (soundOn) {
    const started = await startSound(false);
    if (started) {
      playSoftKnock(86, 0.08);
      window.setTimeout(() => playTone(262, 0.12, 0.035, 'sine'), 70);
    }
  } else {
    soundReady = false;
  }
});

works.forEach((work) => {
  work.addEventListener('pointerenter', () => {
    const now = performance.now();
    if (now - lastToneAt < 70) return;
    lastToneAt = now;
    playTone(frequencies[Number(work.dataset.tone) % frequencies.length], 0.13, 0.045, 'triangle');
  });

  work.addEventListener('focus', () => {
    playTone(frequencies[Number(work.dataset.tone) % frequencies.length], 0.13, 0.045, 'triangle');
  });
});

function highlightCategory(category) {
  stage.classList.add('is-filtering');
  works.forEach((work) => {
    const categories = (work.dataset.categories || '').split(' ');
    work.classList.toggle('is-related', categories.includes(category));
  });
}

function clearCategoryHighlight() {
  stage.classList.remove('is-filtering');
  works.forEach((work) => work.classList.remove('is-related'));
}

categoryLinks.forEach((link, index) => {
  link.addEventListener('pointerenter', () => {
    highlightCategory(link.dataset.category);
    playTone(131 * (1 + index * 0.16), 0.11, 0.035, 'sine');
  });
  link.addEventListener('pointerleave', clearCategoryHighlight);
  link.addEventListener('focus', () => highlightCategory(link.dataset.category));
  link.addEventListener('blur', clearCategoryHighlight);
});

categoryWorks.forEach((work, index) => {
  work.addEventListener('pointerenter', () => {
    playTone(frequencies[(index + 3) % frequencies.length], 0.13, 0.045, 'triangle');
  });
});

const caseStudiesEn = {
  handoff: {
    eyebrow: 'SELF-INITIATED / INDEPENDENT CONCEPT',
    intro: 'A concept campaign for a Korean customer support webinar: when should AI hand the conversation to a person? The brand, date and event are fictional.',
    role: 'Visual concept · Copy and layout · AI-assisted imagery',
    output: 'Webinar landing page · Mobile signup screen · Display ad · Feed ad',
    blocks: [{ layout: 'full', images: ['handoff-landing.webp'], caption: 'Webinar landing page, 1440 × 720. Two glass speech bubbles mark the moment of the handoff: violet is AI, orange is the person.' }, { layout: 'half', images: ['handoff-mobile.webp', 'handoff-feed.webp'], caption: 'Mobile signup screen, 390 × 700, and feed ad, 1080 × 1350. The question leads, the signup button follows.' }, { layout: 'full', images: ['handoff-display.webp'], caption: 'Display ad, 1200 × 628: the same image with a shorter headline and a different crop.' }],
    details: [],
    gallery: [],
    story: [
      ['01 / IDEA', 'Show the handoff itself.', 'Show the moment an AI assistant passes a customer to a person, in one image that works across every format.'],
      ['02 / APPROACH', 'Two bubbles, two materials.', 'Two overlapping speech bubbles with different textures stand for AI and the agent. Every format uses the same scene.'],
      ['03 / OUTPUT', 'One question, four screens.', 'The mobile screen leads with the question. Feed and display ads reuse the image in other proportions, so the campaign is recognizable at a glance.']
    ]
  },
  architecture: {
    eyebrow: 'SBERPRO / DIGITAL WEB',
    intro: 'A SberPro long read on how modeling and AI are changing strategic planning.',
    role: 'Information design · Web design · AI visuals',
    output: 'Responsive landing page · Desktop and mobile layouts · AI visuals for the hero and key sections',
    blocks: [{ layout: "full", images: ["web-business-architecture.webp"], caption: "First screen: abstract strategy turned into one calm image and a clear headline." }, { layout: "full", images: ["d-architecture-1.webp"], caption: "Headline over AI-generated ribbons: structure as the visual metaphor." }, { layout: "full", images: ["d-architecture-2.webp"], caption: "Detail: light and depth of the hero visual." }],
    details: ['d-architecture-1.webp', 'd-architecture-2.webp'],
    gallery: ['web-business-architecture.webp', 'g-arch.webp'],
    story: [
      ['01 / BRIEF', 'Make abstract strategy easy to enter.', 'A dense, abstract subject about future business models needed a clear page structure and a strong visual entry point.'],
      ['02 / APPROACH', 'Build the narrative and the visual together.', 'I structured the content into one reading scenario, designed the responsive layouts and created the AI visuals for the first screen and key sections.'],
      ['03 / OUTPUT', 'Text and image designed together.', 'Long-form content, desktop and mobile layouts and the custom AI visuals were built as one piece, not added on top of each other.']
    ]
  },
  'genai': {
    eyebrow: "SBERPRO × GIGACHAT / B2B WEB",
    intro: "A B2B landing page that takes companies from a first GenAI experiment to a working system.",
    role: "Web design · Key visual · Pricing tables · Case layouts",
    output: "B2B landing · Delivery options · Cases · Lead form",
    blocks: [{ layout: "full", images: ["web-genai-board-1.webp"], caption: "Hero: the aurora key visual and the offer in one line." }, { layout: "full", images: ["web-genai-board-2.webp"], caption: "Page structure: delivery options, real cases, podcast and lead form, related stories." }],
    details: [],
    gallery: ['web-genai-board-1.webp', 'web-genai-board-2.webp'],
    link: 'https://sber.pro/special/gen-ai/',
    story: [
      ["01 / BRIEF", "Make an enterprise offer readable.", "GigaChat Business needed one page that explains what you get, how it is delivered and what it changed for real companies."],
      ["02 / APPROACH", "One aurora, many blocks.", "I built the page around a dark aurora key visual and turned dense terms into comparison cards, problem → solution → result cases and a calm lead form."],
      ["03 / OUTPUT", "A launched B2B landing page.", "Desktop and mobile layouts, the key visual and every content block designed as one piece."]
    ]
  },
  'sustainability': {
    eyebrow: "SBERPRO / PRODUCT WEB",
    intro: "A product site for AI tools in climate and social adaptation: five modules, one visual world.",
    role: "Web design · 3D key visuals · Module system",
    output: "Product page · 5 module visuals · Video block · Lead form",
    blocks: [{ layout: "full", images: ["web-sustainability-board-1.webp"], caption: "Hero: the moss panorama and the product picker." }, { layout: "full", images: ["web-sustainability-board-2.webp"], caption: "Page structure: video, one 3D object per module, lead form." }, { layout: "full", images: ["web-sustainability-board-3.webp"], caption: "Five modules, five 3D objects in one world of glass and moss." }],
    details: [],
    gallery: ['web-sustainability-board-1.webp', 'web-sustainability-board-2.webp', 'web-sustainability-board-3.webp'],
    link: 'https://sber.pro/special/ii-resheniya-dlya-ustoichivogo-razvitiya/',
    story: [
      ["01 / BRIEF", "Many products, one page.", "Several AI products for sustainable development had to sit side by side without the page turning into a catalogue."],
      ["02 / APPROACH", "One world, one object per product.", "I created a world of glass and living moss and gave every module its own 3D object, with the same layout for facts and numbers."],
      ["03 / OUTPUT", "A launched product site.", "Hero, product picker, five module sections, video, FAQ and lead form in one system."]
    ]
  },
  'special-covers': {
    eyebrow: "SBERPRO / VISUAL SYSTEM",
    intro: "One cover language for the whole SberPro special-projects catalogue.",
    role: "Art direction · Cover system · 3D visuals",
    output: "Unified catalogue · Cover rules · 3D glass covers",
    blocks: [{ layout: "full", images: ["web-special-covers-board-1.webp"], caption: "After: the catalogue covers in one language. Before: 2020–2022 covers in mixed styles." }, { layout: "full", images: ["web-special-covers-board-2.webp"], caption: "The live catalogue on sber.pro." }],
    details: [],
    gallery: ['web-special-covers-board-1.webp', 'web-special-covers-board-2.webp'],
    link: 'https://sber.pro/special/',
    story: [
      ["01 / BRIEF", "A catalogue that looked like many brands.", "Special projects were made at different times by different people, so the catalogue page looked random."],
      ["02 / APPROACH", "One language for every cover.", "I defined the cover language, glass objects in teal light with one clear subject per story, and brought the covers into it."],
      ["03 / OUTPUT", "A catalogue that reads as one media.", "New and existing special projects now share one recognizable look."]
    ]
  },
  'zaimi-slot': {
    eyebrow: "SBERPRO × SBERUNIVERSITY / PODCAST",
    intro: "The site and visual identity for a leadership podcast by SberPro and SberUniversity.",
    role: "Key visual · Web design · Telegram cards",
    output: "Season site · Episode pages · 3D glass key visuals · Social cards",
    blocks: [{ layout: "full", images: ["web-zaimi-slot-board-1.webp"], caption: "Hero: the glass microphone key visual." }, { layout: "full", images: ["web-zaimi-slot-board-2.webp"], caption: "Page structure: episode switcher, season story, season archive." }, { layout: "full", images: ["web-zaimi-slot-board-3.webp"], caption: "Details: key visual, 3D glass season numerals, guest card, photo collage." }],
    details: [],
    gallery: ['web-zaimi-slot-board-1.webp', 'web-zaimi-slot-board-2.webp', 'web-zaimi-slot-board-3.webp'],
    link: 'https://sber.pro/special/zaymi-slot-podkast-dlya-tekh-kto-tsenit-vremya/',
    story: [
      ["01 / BRIEF", "A podcast that needs to be seen.", "Audio content had to stand out on a business media site and in Telegram, season after season."],
      ["02 / APPROACH", "One glass object per season.", "I made the glass microphone key visual and 3D season numerals, the site layouts and the Telegram cards in the same language."],
      ["03 / OUTPUT", "A season site and a recognizable series.", "Site, episode pages and Telegram cards carry one look across seasons."]
    ]
  },
  'algorithms': {
    eyebrow: "SBERPRO / EDITORIAL WEB",
    intro: "An editorial special project on how businesses use technology to survive the holiday peak.",
    role: "Web design · AI visuals · Editorial layout",
    output: "Special project page · Data cards · Quote slider · Article grid",
    blocks: [{ layout: "full", images: ["web-algorithms-board-1.webp"], caption: "Hero: a glass sphere among daisies and moss." }, { layout: "full", images: ["web-algorithms-board-2.webp"], caption: "Page structure: data cards, expert quotes, article grid." }],
    details: [],
    gallery: ['web-algorithms-board-1.webp', 'web-algorithms-board-2.webp'],
    link: 'https://sber.pro/special/algoritmi-protiv-haosa/',
    story: [
      ["01 / BRIEF", "Make a seasonal topic feel calm.", "The holiday rush is chaos for retail, HoReCa and logistics; the page had to show technology as the calm answer."],
      ["02 / APPROACH", "Glass, stone and flowers.", "I built the visual idea on clean glass objects among living nature and used it for the hero, data cards and every article."],
      ["03 / OUTPUT", "A launched editorial special project.", "Hero, data cards, expert quotes and an article grid in one visual language."]
    ]
  },
  editorial: {
    eyebrow: 'SBERPRO / EDITORIAL WEB',
    intro: 'SberPro editorial special projects: data stories, interactive tools, tests and long reads, each with its own key visual inside one system.',
    role: 'Web design · Key visuals · Interactive layouts',
    output: '5 live special projects · Data story · Prompt library · Interactive tests',
    blocks: [{ layout: "full", images: ["web-editorial-board-1.webp"], caption: "Five editorial special projects in one system." }, { layout: "full", images: ["web-algorithms-board-1.webp"], caption: "Hero: a glass sphere among daisies and moss." }, { layout: "full", images: ["web-algorithms-board-2.webp"], caption: "Page structure: data cards, expert quotes, article grid." }, { layout: "full", images: ["web-business-architecture.webp"], caption: "First screen: abstract strategy turned into one calm image and a clear headline." }, { layout: "full", images: ["d-architecture-1.webp"], caption: "Headline over AI-generated ribbons: structure as the visual metaphor." }, { layout: "full", images: ["d-architecture-2.webp"], caption: "Detail: light and depth of the hero visual." }],
    details: [],
    gallery: ['web-editorial-board-1.webp', 'web-algorithms-board-1.webp', 'web-algorithms-board-2.webp', 'web-business-architecture.webp', 'd-architecture-1.webp', 'd-architecture-2.webp'],
    link: 'https://sber.pro/special/',
    story: [
      ['01 / BRIEF', 'Many topics, one media.', 'Growth scenarios, a GigaChat prompt library, human–AI interaction, new AI roles and a trust builder each needed their own page.'],
      ['02 / APPROACH', 'One system, own key visual.', 'I designed every page and its key visual in the same glass-and-light language, so different formats still read as SberPro.'],
      ['03 / OUTPUT', 'Five launched special projects.', 'Data stories, an interactive tool and tests, live on sber.pro.']
    ]
  },
  'tsifra-sites': {
    eyebrow: 'SBERPRO × KOD DUROVA / PODCAST WEB',
    intro: 'Two season sites for the Tsifra v dele video podcast: episodes, speakers, myths & cases, and a path from every episode to a full SberPro article.',
    role: 'Web design · Series graphics · Site structure',
    output: '2 season sites · Episode pages · Speaker cards · Article covers',
    blocks: [{ layout: "full", images: ["web-tsifra-sites-board-1.webp"], caption: "Two seasons, one system: a bright green studio look for season 1, darker glass for season 2." }, { layout: "full", images: ["web-tsifra-sites-board-2.webp"], caption: "Season 2: discussion episodes, myths & cases, lead form." }, { layout: "full", images: ["web-tsifra-sites-board-3.webp"], caption: "Season 1: episode switcher, speakers, the video and a GigaChat summary." }, { layout: "full", images: ["web-tsifra-sites-board-4.webp"], caption: "Every episode leads to a SberPro article (PR and depth); myths & cases are separate videos and articles." }],
    details: [],
    gallery: ['web-tsifra-sites-board-1.webp', 'web-tsifra-sites-board-2.webp', 'web-tsifra-sites-board-3.webp', 'web-tsifra-sites-board-4.webp'],
    link: 'https://sber.pro/special/tsifra-v-dele-2-sezon/',
    story: [
      ['01 / BRIEF', 'A podcast needs a home.', 'The video series needed sites that hold episodes and speakers and bring viewers to SberPro.'],
      ['02 / APPROACH', 'One system for video, web and articles.', 'I designed both season sites and all the graphics: episode and speaker cards, myths & cases, and covers for the articles each episode leads to.'],
      ['03 / OUTPUT', 'Two season sites and a content loop.', 'Episodes drive traffic to full SberPro articles, so the podcast works as PR and as depth.']
    ]
  },
  protech: {
    eyebrow: 'SBERPRO / EVENT WEB',
    intro: 'The website for SberPro Tech 2026, the fifth SberPro conference on digital business transformation.',
    role: 'Key visual · Web design · Livestream page · Speaker cards',
    output: 'Event landing page · Livestream player · Programme · Responsive interface',
    blocks: [{ layout: "full", images: ["web-protech-board-1.webp"], caption: "Desktop: the key visual, one line of light through the dark, and the formats and speakers block." }, { layout: "full", images: ["web-protech-board-2.webp"], caption: "Mobile: first screen, focus tracks with the livestream player, speaker cards." }, { layout: "full", images: ["web-protech-board-3.webp"], caption: "Key visual system: the title slide, a clean background for screens, the stream player and glass topic cards." }],
    details: [],
    gallery: ['web-protech-board-1.webp', 'web-protech-board-2.webp', 'web-protech-board-3.webp'],
    link: 'https://sber.pro/events/sberprotech-2026-online/',
    story: [
      ['01 / BRIEF', 'One page for the whole conference.', 'The online conference needed a single page for registration, the livestream, the programme and the speakers.'],
      ['02 / APPROACH', 'A key visual first, then the system.', 'I made the key visual, a line of light through the dark, and carried it into the livestream player, the focus-track cards and the speaker cards.'],
      ['03 / OUTPUT', 'A launched event site.', 'Desktop and mobile layouts, the player screen and the programme in one visual language.']
    ]
  },
  cdto: {
    eyebrow: 'SBERPRO × TADVISER / DIGITAL WEB',
    intro: 'A website for the SberPro × TAdviser study on the role of the CDTO.',
    role: 'Content structure · Web design · 3D infographics · AI visuals',
    output: 'Research landing page · Responsive interface · Hero image',
    blocks: [{ layout: "full", images: ["web-cdto-board-1.webp"], caption: "First screen on desktop and mobile: a custom glass visual carries the study title." }, { layout: "full", images: ["web-cdto-board-2.webp"], caption: "Page structure: research methods, data as 3D glass objects, expert quotes, the key number and a GigaChat summary." }, { layout: "full", images: ["web-cdto-board-3.webp"], caption: "Detail: each stat is its own 3D glass object — IT background 76%, age 30–50, 10+ years in the field." }],
    details: [],
    gallery: ['web-cdto-board-1.webp', 'web-cdto-board-2.webp', 'web-cdto-board-3.webp'],
    link: 'https://sber.pro/special/portret-cdto/',
    story: [
      ['01 / BRIEF', 'Make a heavy study easy to read.', 'The joint SberPro and TAdviser study needed a digital structure that could hold expert material without feeling heavy.'],
      ['02 / APPROACH', 'Shape the hierarchy before styling.', 'I restructured the study into a data-led long-page flow, set the information hierarchy, designed the interface and created the AI visual for the first screen.'],
      ['03 / OUTPUT', 'A launched research site.', 'Expert material keeps one editorial rhythm, from the first screen down to the detailed data.']
    ]
  },
  succession: {
    eyebrow: 'SBERPRO / EDITORIAL WEB',
    intro: 'An editorial site about family businesses passing from founders to heirs.',
    role: 'Content flow · Web design · Editorial layout',
    output: 'Responsive editorial pages · Supplied photography integration',
    blocks: [{ layout: "full", images: ["web-succession-board-1.webp"], caption: "Desktop: a photo-led first screen, the numbers set large on dark, and hero stories with quotes." }, { layout: "full", images: ["web-succession-board-2.webp"], caption: "Mobile: the same editorial rhythm in one column." }, { layout: "full", images: ["web-succession-board-3.webp"], caption: "Typography: the number as the headline, a legal guide card, quote cards and a rules list that fades in rhythm." }],
    details: [],
    gallery: ['web-succession-board-1.webp', 'web-succession-board-2.webp', 'web-succession-board-3.webp'],
    link: 'https://sber.pro/generation/',
    story: [
      ['01 / BRIEF', 'Give a human story a clear digital rhythm.', 'The project needed to present business succession through long-form editorial content and photography.'],
      ['02 / APPROACH', 'Let real people and real numbers lead.', 'I structured the long read, designed the web layouts around photographs of the real people in the stories, and connected their stories with data.'],
      ['03 / OUTPUT', 'Stories with faces and numbers.', 'Text, supplied photography and data share one responsive layout system across the whole long read.']
    ]
  },
  'video-system': {
    eyebrow: 'SBER / PRODUCTION SYSTEM',
    intro: 'A content system that turns many video formats into one set of production principles, templates and references.',
    role: 'Art direction · Visual system design · Interactive guide · Team and partner leadership',
    output: '2023 · Approx. 6 months · Production system · Reusable assets · Filming, graphics and sound standards',
    blocks: [{ layout: "full", images: ["video-system-hero.webp"], caption: "Overview: the guide as a system, from the map to the product video standard." }, { layout: "full", images: ["video-system-board.webp"], caption: "The system on one board: cover, system map, product video standard and design layer." }],
    gallery: ['video-system.webp', 'g-video-04.webp', 'g-video-01.webp', 'g-video-03.webp', 'g-video-02.webp'],
    galleryGrid: true,
    story: [
      ['01 / CHALLENGE', 'Many makers, inconsistent interpretation.', 'Managers, designers, internal production and external partners interpreted intros, filming, subtitles, graphics and sound differently, so quality varied by project.'],
      ['02 / APPROACH', 'Build one browsable production system.', 'I consolidated the visual language, format-specific color, lighting, music and graphic standards, plus reusable assets from logos to a packshot.'],
      ['03 / RESULT', 'One shared standard for production.', 'One editor, two graphic designers, one motion designer, two managers and external production teams could work from the same standards. I owned the ideas, storyboards, style and final result.']
    ]
  },
  'telegram-guide': {
    eyebrow: 'SBER / VISUAL SYSTEM',
    intro: 'A reusable visual system for consistent Telegram content production.',
    role: 'Visual system design · Art direction · Documentation',
    output: 'Banner layouts · 3D object rules · Color, material and lighting principles',
    blocks: [{ layout: "full", images: ["telegram-guide-hero.webp"], caption: "Overview: one look for a channel made by many people." }, { layout: "full", images: ["telegram-guide-board.webp"], caption: "Main object, dark and light scenes with exact material ratios, posts and applications." }, { layout: "full", images: ["telegram-guide-phones.webp?v=2"], caption: "Posts in the channel: wide covers, square cards and portrait posts." }, { layout: "full", images: ["telegram-guide-posts.webp?v=2"], caption: "Three years of the channel: 2024, 2025 and 2026, uncropped." }],
    details: ['d-telegram-guide-1.webp', 'd-telegram-guide-2.webp', 'd-telegram-guide-3.webp', 'd-telegram-guide-4.webp', 'd-telegram-guide-5.webp', 'd-telegram-guide-6.webp'],
    gallery: ['telegram-guide-hero.webp', 'telegram-guide-board.webp', 'telegram-guide-posts.webp'],
    story: [
      ['01 / NEED', 'Make fast content feel like one brand.', 'Recurring channel content needed a system that could stay recognizable across changing topics and makers.'],
      ['02 / SYSTEM', 'Define the repeatable visual decisions.', 'I documented 3D object form, materials, lighting, color, banner composition and rules for adapting them to new topics.'],
      ['03 / OUTPUT', 'A practical production guide.', 'New topics can be produced quickly and still look like the same channel.']
    ]
  },
  'ai-photo-guide': {
    eyebrow: 'SBER / VISUAL GUIDE',
    intro: 'A guide that lets internal teams and external partners generate business imagery with AI to one shared standard.',
    role: 'AI visual direction · Prompt system design · Image curation',
    output: 'Prompt structure · People, space, action and angle variations · Selection criteria',
    blocks: [{ layout: "full", images: ["ai-photo-guide-hero.webp"], caption: "Overview: a prompt system for on-brand business scenes." }, { layout: "full", images: ["ai-photo-guide-board.webp"], caption: "Results, the prompt structure and the variation blocks that keep every maker consistent." }],
    gallery: ['guide-ai-photo.webp', 'g-ai-01.webp', 'g-ai-03.webp', 'g-ai-04.webp', 'g-ai-02.webp'],
    story: [
      ['01 / NEED', 'Move from random prompts to repeatable results.', 'The team needed a shared way to generate business imagery across different people, spaces, actions and camera angles.'],
      ['02 / SYSTEM', 'Document both generation and selection.', 'I structured prompt components, useful variations and review criteria for keeping the visual tone consistent.'],
      ['03 / OUTPUT', 'A reusable AI photography guide.', 'Different makers, inside the team and outside it, could produce images to the same standard.']
    ]
  },
  'photo-guide': {
    eyebrow: 'SBER / VISUAL GUIDE',
    intro: 'A framework for judging stock and AI imagery by light, color, people, spaces and real usage criteria.',
    role: 'Photo direction · Image curation · Documentation',
    output: 'Selection criteria · Style references · Good and bad examples',
    blocks: [{ layout: "full", images: ["photo-guide-hero.webp"], caption: "Overview: four criteria and examples for every topic." }, { layout: "full", images: ["photo-guide-board.webp"], caption: "Four selection criteria and good/bad examples for people and technology imagery." }],
    gallery: ['guide-photo-selection.webp', 'g-photo-01.webp', 'g-photo-02.webp', 'g-photo-03.webp'],
    galleryGrid: true,
    story: [
      ['01 / NEED', 'Make image selection less subjective.', 'Teams needed a faster shared way to judge whether an image matched the desired quality and tone.'],
      ['02 / SYSTEM', 'Turn visual taste into explicit criteria.', 'I organized the guide around light, color, people’s expressions and actions, space, composition, technology imagery and the use of AI photos.'],
      ['03 / OUTPUT', 'A clear photo selection standard.', 'Editors and designers got clear criteria for choosing and judging photos.']
    ]
  },
  presentation: {
    eyebrow: 'B2B / EXECUTIVE PRESENTATIONS',
    intro: 'A presentation framework that helps executives and key stakeholders read strategy, research and data quickly.',
    role: 'Information architecture · Data storytelling · Presentation design',
    output: 'Reusable slide templates · Layout rules · Narrative structure',
    blocks: [{ layout: "full", images: ["presentation-hero.webp"], caption: "Overview: decks for top management on one grid." }, { layout: "full", images: ["presentation-board.webp"], caption: "Strategy, metrics, research and media decks built on one grid, in dark and light." }],
    gallery: ['presentation-strategy.webp', 'g-deck-01.webp', 'g-deck-05.webp', 'g-deck-04.webp', 'g-deck-07.webp', 'g-deck-08.webp', 'g-deck-10.webp', 'g-deck-03.webp', 'g-deck-06.webp'],
    galleryGrid: true,
    story: [
      ['01 / NEED', 'Keep complex decks clear and consistent.', 'Decks for leadership mixed strategy, research, data and technical detail. The key message and the important numbers had to read in minutes.'],
      ['02 / SYSTEM', 'Design the rules behind the slides.', 'I set priorities around the key message and connected text, data, charts and diagrams into one logical flow, with reusable layouts and visual rules.'],
      ['03 / OUTPUT', 'One adaptable presentation system.', 'Templates and information-design principles that work across strategy, research and performance reporting.']
    ]
  },
  forum: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A unified visual system for a series of business forums held across multiple cities and channels.',
    role: 'Art direction · Event identity · Video production leadership · Team direction',
    output: 'Approx. 6 months · Multiple cities · Broadcast package · Print · Digital campaign',
    blocks: [{ layout: "full", images: ["motion-forum.webp"], caption: "Key visual: a glass ring with knitted 3D textures, the core image of the forum series." }, { layout: "full", images: ["forum-on-site.webp"], caption: "On site: the stage screens, panel discussions and full halls in several cities." }, { layout: "full", images: ["forum-broadcast.webp"], caption: "Broadcast package: opening title, countdown, technical pause, speaker plates and session screens in one system." }, { layout: "full", images: ["forum-identity-print.webp"], caption: "Identity and print: city posters and press walls, the invitation with the programme, and social banners for every session." }, { layout: "full", images: ["forum-3d-opening.webp"], caption: "3D opening film. Creative lead: Anna Kuzina. Animation and production: Multiways." }, { layout: "full", images: ["motion-feature.webp"], caption: "Broadcast package for the forum series: countdowns, pauses, speaker plates and product screens." }],
    details: [],
    gallery: ['motion-forum.webp', 'forum-on-site.webp', 'forum-broadcast.webp', 'forum-identity-print.webp', 'forum-3d-opening.webp', 'motion-feature.webp'],
    link: 'https://www.behance.net/gallery/180906977/Promo-for-live-event',
    story: [
      ['01 / CHALLENGE', 'One brand across cities and channels.', 'Connect a business forum running across several cities and channels into one distinctive brand.'],
      ['02 / APPROACH', 'One direction for every channel.', 'I set the visual direction and connected video, broadcast graphics, digital communications and print into one system, keeping it consistent from city to city.'],
      ['03 / RESULT', 'One forum brand, offline and online.', 'The key visual carried through the broadcast package, print and the digital campaign.']
    ]
  },
  'credit-card': {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A 3D promotional video for the SberBusiness Credit Card.',
    role: 'Creative lead · Rebuilt the project from scratch · Concept, sketches and color',
    output: '3D promotional video · Campaign frames',
    blocks: [{ layout: "full", images: ["v-cc-g1.mp4"], caption: "Final film: the card in a world of soft green objects." }, { layout: "full", images: ["credit-card-process.webp"], caption: "The project came to me broken. Moodboard, storyboard, motion thumbnails, notes on the studio blockout, screen design and final colour." }, { layout: "third", images: ["v-cc-g2.mp4", "v-cc-g3.mp4", "v-cc-g4.mp4"], caption: "Motion details: grace period dial, terms on glass, cashback." }, { layout: "full", images: ["credit-card-board-2.webp"], caption: "Final frames." }],
    gallery: ['credit-card-process.webp', 'credit-card-board-2.webp'],
    link: 'https://www.behance.net/gallery/180911795/SberBusiness-Credit-Card',
    story: [
      ['01 / ROLE', 'Creative lead.', 'I led the concept and the visual direction of the film.'],
      ['02 / DIRECTION', 'The card is the hero.', 'Product-focused 3D imagery and a clean branded composition keep the attention on the card.'],
      ['03 / RESULT', '5K+ views, 320+ appreciations.', 'The full film and campaign frames are in the Behance case.']
    ]
  },
  treasury: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A promotional video for SberTreasury.',
    role: 'Creative lead · Concept, sketches and color · Led the team',
    output: 'Promotional video · Visual and motion direction',
    blocks: [{ layout: "full", images: ["v-tr-s02-hd.mp4"], caption: "Final film, scene 02: data moving as light through glass." }, { layout: "full", images: ["treasury-process.webp"], caption: "How I led it: idea sketch, blockout and camera, product route, grey styleframes, the early purple look, glass tests and the final teal system." }, { layout: "half", images: ["v-tr-early.mp4", "v-tr-s07.mp4"], caption: "Before and after: the studio’s first look, and the glass test that set the direction." }, { layout: "third", images: ["v-tr-g1.mp4", "v-tr-g2.mp4", "v-tr-g3.mp4"], caption: "Final motion: the city of data, the interface scene and the logo reveal." }, { layout: "full", images: ["treasury-board-2.webp"], caption: "Final frames and the film’s world on the product page." }],
    gallery: ['treasury-process.webp', 'treasury-board-2.webp'],
    link: 'https://www.behance.net/gallery/197925245/SberTreasury-promotional-video',
    story: [
      ['01 / ROLE', 'Creative direction.', 'I directed the visual approach of a promo film about a complex financial service.'],
      ['02 / DIRECTION', 'One step per scene.', 'A clear sequence of graphic scenes explains the service step by step.'],
      ['03 / RESULT', '7K+ views, 850 appreciations.', 'The full film and its visual system are in the Behance case.']
    ]
  },
  spasibo: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A branded motion project for Sber Business Spasibo.',
    role: 'Brand-side art direction · Style references · Voice and music selection · Edit review',
    output: 'Branded promotional video · Motion direction',
    blocks: [{ layout: "full", images: ["v-sp-g1.mp4"], caption: "Final film: glass bonus coins." }, { layout: "full", images: ["spasibo-board-1.webp"], caption: "Style references with the studio and the final key frame: I steered the look from references to glass and teal light." }, { layout: "phones", images: ["v-sp-g2.mp4", "v-sp-g3.mp4"], caption: "Vertical cuts for social and app stories." }, { layout: "full", images: ["spasibo-board-2.webp"], caption: "Key frames from storyboard to final." }],
    gallery: ['spasibo-board-1.webp', 'spasibo-board-2.webp'],
    link: 'https://www.behance.net/gallery/199125553/Sber-Business-Spasibo',
    story: [
      ['01 / ROLE', 'Creative direction.', 'I was responsible for the creative direction of the film.'],
      ['02 / DIRECTION', 'Short message, strong motion.', 'Branded 3D graphics carry a short promotional story.'],
      ['03 / RESULT', '9.8K views, 1,000+ appreciations.', 'The full film and selected frames are in the Behance case.']
    ]
  },
  mortgage: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A 3D promo film for Sber mortgage loans for organizations.',
    role: 'Client-side curation',
    output: '3D promotional video · Client-side creative review',
    blocks: [],
    gallery: [],
    link: 'https://www.behance.net/gallery/206036515/SBER-Mortgage-loans-for-organisations',
    story: [
      ['01 / ROLE', 'Client-side curation.', 'I guided and reviewed the project as the creative curator on the client side.'],
      ['02 / DIRECTION', 'Keep it on brand.', 'My focus was a coherent 3D story, correct brand assets and a clean final finish.'],
      ['03 / RESULT', 'Delivered film.', 'The full film is in the Behance case.']
    ]
  },
  'law-115': {
    eyebrow: 'SBERBUSINESS / 9-EPISODE SERIES',
    intro: 'A nine-part educational video series about 115-FZ.',
    role: "Art direction · Location & set · Wardrobe & props · Presenter casting · Storyboards · On-set direction · Video graphics · 3D",
    output: '9 videos · Concept · Storyboards · Filming · Graphics · Post-production',
    blocks: [{ layout: "full", images: ["law115-location.webp"], caption: "Location from scratch: the room layout, presenter wardrobe and branded hoodie, rented and bought furniture, and the props table." }, { layout: "half", images: ["d-law-115-1.webp", "d-law-115-2.webp"], caption: "Storyboards: every scene sketched before the shoot, from framing to title placement." }, { layout: "full", images: ["law115-casting-set.webp"], caption: "Presenter casting and the shoot: a self-tape, the set with the camera team, a color check and the multicam monitor." }, { layout: "full", images: ["law115-final-frames.webp"], caption: "Final frames: one short typographic message per scene, placed in the space left for it in the storyboard." }, { layout: "full", images: ["law115-3d-ui.webp"], caption: "3D and interface graphics: soft teal objects, fabric and glass UI cards that explain the rules between the presenter scenes." }, { layout: "full", images: ["g-115-process.webp"], caption: "Production board: storyboards, 3D, palette and final frames in one place for the team." }],
    details: [],
    gallery: ['law115-location.webp', 'd-law-115-1.webp', 'd-law-115-2.webp', 'law115-casting-set.webp', 'law115-final-frames.webp', 'law115-3d-ui.webp', 'g-115-process.webp'],
    link: 'https://sberbusiness.live/spetsproekty/video-115-fz',
    story: [
      ['01 / CHALLENGE', 'Make a sensitive subject clear and trustworthy.', 'Turn complex financial regulation into a video series that a non-specialist audience could understand.'],
      ['02 / APPROACH', 'Direct the process end to end.', 'I selected the film crew, developed the concept and storyboards, art-directed the shoot, designed the video graphics and reviewed post-production.'],
      ['03 / RESULT', 'One coherent nine-episode series.', 'The finished series made a difficult subject easier to navigate through one consistent visual language.']
    ]
  },
  'korea-ai-photo': {
    galleryGrid: true,
    eyebrow: 'SELF-INITIATED / KOREA',
    intro: 'An AI photography series for the Korean market: B2B, editorial, lifestyle and travel. The visual direction comes first, the prompt comes last.',
    role: 'Concept · Visual direction · Prompt direction · Curation',
    output: 'Image series · Character, light and camera rules · Repeatable direction system',
    blocks: [{ layout: "full", images: ["korea-ai-office.webp"], caption: "Office scene: daylight, real gestures and believable Korean workplaces." }, { layout: "half", images: ["korea-ai-portrait-01.webp", "korea-ai-portrait-03.webp"], caption: "Portraits: character, clothing and gaze set before the prompt." }, { layout: "half", images: ["korea-ai-team.webp", "korea-ai-travel.webp"], caption: "Team and travel scenes from the same direction rules." }, { layout: "half", images: ["korea-ai-editorial.webp", "korea-ai-portrait-04.webp"], caption: "Editorial frames: light and framing do the storytelling." }],
    gallery: ['korea-ai-office.webp', 'korea-ai-team.webp', 'korea-ai-editorial.webp', 'korea-ai-travel.webp', 'korea-ai-portrait-01.webp', 'korea-ai-portrait-02.webp', 'korea-ai-portrait-03.webp', 'korea-ai-portrait-04.webp'],
    story: [
      ['01 / IDEA', 'Define why the image works before making it.', 'I start with who is in the frame, what situation they are in and what the viewer should feel, then set each character’s age, profession, style, clothing and behavior.'],
      ['02 / DIRECTION', 'Direct it like a shoot.', 'I set the light, camera height and distance, framing and depth, and check materials, shadows, proportions and realism. The prompt only translates a finished direction into the model’s language.'],
      ['03 / RESULT', 'Rules that repeat.', 'Fixed rules for character, light and camera keep the series consistent across different people and situations.']
    ]
  },
  'concept-product': {
    galleryGrid: true,
    eyebrow: 'SELF-INITIATED / CONCEPT',
    intro: 'Concept campaign images for beauty, drinks, tech and home products, made to test how far AI visuals can go while keeping the product true to shape.',
    role: 'Concept · Art direction · AI visuals · Curation',
    output: '12 campaign frames · Product preservation · Light and material studies',
    blocks: [{ layout: "half", images: ["concept-product-05.webp", "concept-product-01.webp"], caption: "One idea per frame: speed, texture, calm." }, { layout: "half", images: ["concept-product-11.webp", "concept-product-12.webp"], caption: "The product keeps its real shape and label inside the scene." }, { layout: "half", images: ["concept-product-04.webp", "concept-product-09.webp"], caption: "Light and material studies for beauty and tech." }],
    gallery: ['concept-product-05.webp', 'concept-product-01.webp', 'concept-product-11.webp', 'concept-product-12.webp', 'concept-product-04.webp', 'concept-product-09.webp', 'concept-product-03.webp', 'concept-product-10.webp'],
    story: [
      ['01 / IDEA', 'One product, one clear idea.', 'Each frame starts from a single campaign thought rather than from a pretty picture.'],
      ['02 / DIRECTION', 'Keep the product true.', 'I control the product’s shape and label, the light, materials and composition so the item stays believable inside the scene.'],
      ['03 / RESULT', 'A pilot for real briefs.', 'The series shows the kind of product imagery I can direct for Korean beauty, food and tech brands.']
    ]
  },
  'anu-day1': {
    eyebrow: 'OWN PRODUCT / ANU',
    intro: 'A mobile-first guide that gets travelers through their first 24 hours in Korea, launched in English under my own brand, ANU.',
    role: 'Research · Content strategy · UX writing · Visual identity · Launch',
    output: 'Launched product · Interactive Figma guide · Clickable PDF · Notion version',
    blocks: [{ layout: "full", images: ["anu-day1-final.webp"], caption: "The product page: a first-day route for travelers landing in Korea." }, { layout: "full", images: ["anu-day1.webp"], caption: "Inside the guide: step-by-step routes instead of articles." }, { layout: "full", images: ["anu-day1-design.webp"], caption: "Design system for the mobile-first guide." }],
    link: 'https://anukorea.gumroad.com/l/day1',
    gallery: ['anu-day1.webp', 'anu-day1-design.webp'],
    story: [
      ['01 / PROBLEM', 'Day one without overload.', 'People landing in Korea need to sort out the airport exit, transport, payment and a first meal fast, without reading a whole travel blog.'],
      ['02 / SYSTEM', 'Routes you can follow.', 'I designed step-by-step routes, options for different levels of social energy and an emergency section, all in a mobile-first structure.'],
      ['03 / RESULT', 'A product on sale.', 'Research, content, UX writing, identity and three formats were made end to end. The guide is sold on Gumroad.']
    ]
  },
  'live-growth': {
    eyebrow: "SBERPRO / DIGITAL WEB",
    intro: "A SberPro page on how AI solves real business tasks, with key numbers and an interactive test.",
    role: "Data storytelling · Interactive test · Web design",
    output: "Live web page · Interactive test · Responsive layouts",
    blocks: [{ layout: "full", images: ["page-growth.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/stsenarii-rosta/',
    gallery: ['page-growth.webp'],
    story: [
      ["01 / TASK", "Make business logic easy to follow.", "The page had to turn how AI solves real business tasks into a scenario a reader can walk through."],
      ["02 / APPROACH", "Data first, then a test.", "I built the story around key numbers and added an interactive test so readers apply the ideas to their own business."],
      ["03 / RESULT", "A page you can walk through.", "Numbers, explanation and the test follow one scenario from start to finish."]
    ]
  },
  'live-prompts': {
    eyebrow: "SBERPRO / INTERACTIVE TOOL",
    intro: "A prompt library for GigaChat that turns an information base into a working tool.",
    role: "Content structure · Interactive tool · Web design",
    output: "Live interactive tool · Responsive interface",
    blocks: [{ layout: "full", images: ["page-prompts.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/biblioteka-promptov-dlya-gigachat/',
    gallery: ['page-prompts.webp'],
    story: [
      ["01 / TASK", "From a list to a product.", "A large set of prompts needed a structure people could actually use at work."],
      ["02 / APPROACH", "Structure the base, design the tool.", "I organized the content into clear categories and designed the interface of the interactive library."],
      ["03 / RESULT", "A library for daily work.", "Prompts sorted into clear categories, inside an interface built to be opened every day."]
    ]
  },
  'live-tech2026': {
    eyebrow: "SBERPRO / EVENT WEB",
    intro: "The website of SberPro Tech 2026, a conference on digital business transformation.",
    role: "Content structure · Web design · Event communication",
    output: "Live event website · Responsive layouts",
    blocks: [{ layout: "full", images: ["page-tech2026.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/events/sberprotech-2026-online/',
    gallery: ['page-tech2026.webp'],
    story: [
      ["01 / TASK", "One page for information and the event.", "The site had to hold the program and practical details while working as event communication."],
      ["02 / APPROACH", "Structure plus atmosphere.", "I structured the content and designed the site around a strong first screen."],
      ["03 / RESULT", "Program and promo in one place.", "Practical details and event communication share one site."]
    ]
  },
  'live-human-ai': {
    eyebrow: "SBERPRO / EDITORIAL WEB",
    intro: "A long read on how to design interaction between people and AI.",
    role: "Information structure · Editorial design · Web design",
    output: "Live editorial page · Responsive layouts",
    blocks: [{ layout: "full", images: ["page-human-ai.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/kak-proektirovat-vzaimodeistvie-cheloveka-i-ii/',
    gallery: ['page-human-ai.webp'],
    story: [
      ["01 / TASK", "Explain a complex topic simply.", "Designing human–AI interaction is abstract; readers needed a clear path through it."],
      ["02 / APPROACH", "Step by step.", "I built the information structure as a step-by-step scenario and designed the editorial layouts."],
      ["03 / RESULT", "An abstract topic made readable.", "Readers move through the subject one step at a time, with layouts built around the text."]
    ]
  },
  'live-ai-roles': {
    eyebrow: "SBERPRO / EDITORIAL WEB",
    intro: "A study on new AI professions and how leaders can manage hybrid teams.",
    role: "Editorial design · Data visualization · Interactive test",
    output: "Live research page · Data graphics · Interactive test",
    blocks: [{ layout: "full", images: ["page-ai-roles.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/novie-ii-professii-kak-rukovoditelyu-upravlyat-gibridnimi-komandami/',
    gallery: ['page-ai-roles.webp'],
    story: [
      ["01 / TASK", "Turn research into a story.", "The study combined new roles, data and management advice."],
      ["02 / APPROACH", "Structure, data, interaction.", "I structured the research, designed the data visualization and an interactive test for leaders."],
      ["03 / RESULT", "Research leaders can use.", "New roles, data and management advice in one editorial flow, plus a test for leaders."]
    ]
  },
  'live-safe-deals': {
    eyebrow: "SBERPRO / FINTECH WEB",
    intro: "A product page for Sber Safe Deals, a payment platform built on nominee accounts.",
    role: "Product storytelling · Web design · Fintech",
    output: "Live product page · Responsive layouts",
    blocks: [{ layout: "full", images: ["page-safe-deals.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/servis-bezopasnie-sdelki-sbera/',
    gallery: ['page-safe-deals.webp'],
    story: [
      ["01 / TASK", "Make a complex fintech service clear.", "Nominee accounts with several beneficiaries are hard to explain."],
      ["02 / APPROACH", "Tell it as a product story.", "I built the page as a product story: the problem, how the service solves it, and what the business gains."],
      ["03 / RESULT", "Explained on one page.", "Nominee accounts, beneficiaries and the value for business fit on a single page."]
    ]
  },
  'live-trust': {
    eyebrow: "SBERPRO / INTERACTIVE STORY",
    intro: "Trust Builder: an interactive story about the client as a partner.",
    role: "Interactive story · Content structure · Web design",
    output: "Live interactive page · Responsive layouts",
    blocks: [{ layout: "full", images: ["page-trust.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/konstruktor-doveriya/',
    gallery: ['page-trust.webp'],
    story: [
      ["01 / TASK", "Make a soft topic tangible.", "Trust between business and clients is hard to show without clichés."],
      ["02 / APPROACH", "Let the reader build it.", "I structured the content as an interactive story the reader moves through."],
      ["03 / RESULT", "An interactive editorial page.", "A business idea turned into a story people take part in."]
    ]
  },
  'live-sustainability': {
    eyebrow: "SBERPRO / B2B PRODUCT PAGE",
    intro: "A B2B page for AI solutions in climate and social adaptation.",
    role: "Modular content · B2B product page · Web design",
    output: "Live B2B page · Modular layouts",
    blocks: [{ layout: "full", images: ["page-sustainability.webp"], caption: "The live page: first screen as it is published on sber.pro." }],
    link: 'https://sber.pro/special/ii-resheniya-dlya-ustoichivogo-razvitiya/',
    gallery: ['page-sustainability.webp'],
    story: [
      ["01 / TASK", "Many products, one page.", "Several AI products for sustainable development had to sit side by side."],
      ["02 / APPROACH", "A modular system.", "I designed a modular content structure so each solution reads on its own and together."],
      ["03 / RESULT", "A scalable product page.", "New solutions can be added without redesigning the page."]
    ]
  },
  'live-tsifra-s1': {
    eyebrow: "SBERPRO / VIDEO SERIES",
    intro: "Tsifra v dele, season 1: a video podcast on how technology changes big business.",
    role: "Art direction · Shoot style · Graphic system · Opening",
    output: "Video podcast season · Opening · Promo materials · Web page",
    link: 'https://sber.pro/special/tsifra-v-dele-episode-1/',
    gallery: ['page-tsifra-s1.webp'],
    story: [
      ["01 / TASK", "A media format with its own look.", "The podcast needed a look that works on camera, in graphics and on the web."],
      ["02 / APPROACH", "Direct the whole system.", "I set the visual style of the shoot, framing and quality, built the graphic system and the opening, and worked with the internal team and external production."],
      ["03 / RESULT", "One media system.", "Shoot, graphics, motion and web promotion worked as one."]
    ]
  },
  'live-tsifra-s2': {
    eyebrow: "SBERPRO / VIDEO SERIES",
    intro: "Tsifra v dele, season 2: how artificial intelligence changes business.",
    role: "Art direction · Shoot style · Graphic system · Promo",
    output: "Video series season · Promo materials · Web page",
    link: 'https://sber.pro/special/tsifra-v-dele-2-sezon/',
    gallery: ['page-tsifra-s2.webp'],
    story: [
      ["01 / TASK", "Evolve the format for a new season.", "Season two moved to AI and needed a fresh look that still belonged to the series."],
      ["02 / APPROACH", "Keep the system, renew the look.", "I art-directed the shoot style, the graphic system and the promo materials, from set to web page."],
      ["03 / RESULT", "A season with its own identity.", "Two seasons share one system and each has its own character."]
    ]
  },
  tsifra: {
    eyebrow: "SBERPRO / VIDEO SERIES · 2 SEASONS",
    intro: "A two-season video series for SberPro on how technology and AI change big business, art-directed end to end, from the studio set to the website.",
    role: "Art direction · Studio set & light · Wardrobe & props · Shot plan & storyboards · On-set direction · Video graphics · Openings · Web",
    output: "2 seasons · Studio set · Opening · Graphics for every episode · Landing pages · Announcement banners",
    blocks: [{ layout: "full", images: ["tsifra-prep-board.webp"], caption: "Preparation: glass panels and lamps marked on the frame, a light-angle check, lighting style, composition, palette, guest wardrobe and props. Every detail of the set was chosen before the shoot." }, { layout: "full", images: ["tsifra-set-check.webp"], caption: "Set check with the crew before the guests arrive." }, { layout: "full", images: ["tsifra-shot-sketches.webp"], caption: "Shot plan: a sketch for every camera angle in the discussion and case-interview formats, next to the frame we shot." }, { layout: "full", images: ["tsifra-on-set.webp"], caption: "On set: makeup, multicam, the camera monitor and the crew." }, { layout: "full", images: ["tsifra-titles.webp"], caption: "Speaker title: a frosted-glass plate that names the guest without covering the shot." }, { layout: "full", images: ["tsifra-graphics-before-after.webp"], caption: "Graphics, before and after: definitions and data sit beside the speaker in the same glass style." }, { layout: "full", images: ["tsifra-opening-s1.webp"], caption: "Season 1 opening storyboard: from the SberPro logo through the player interface to the series title." }, { layout: "full", images: ["tsifra-opening-s2.webp"], caption: "Season 2 opening: a darker, deeper version of the same palette." }, { layout: "half", images: ["tsifra-site-s2.webp", "tsifra-site-episodes.webp"], caption: "Live pages: the season 2 landing and the episode list carry the studio look to the web." }],
    gallery: ['tsifra-prep-board.webp', 'tsifra-set-check.webp', 'tsifra-shot-sketches.webp', 'tsifra-on-set.webp', 'tsifra-titles.webp', 'tsifra-graphics-before-after.webp', 'tsifra-opening-s1.webp', 'tsifra-opening-s2.webp', 'tsifra-site-s2.webp', 'tsifra-site-episodes.webp'],
    details: [],
    links: [{ label: 'SEASON 1 ↗', href: 'https://sber.pro/special/tsifra-v-dele-episode-1/' }, { label: 'SEASON 2 ↗', href: 'https://sber.pro/special/tsifra-v-dele-2-sezon/' }],
    story: [
      ["01 / SET", "Design the studio first.", "I developed the studio concept (light lines, color palette, table and props) so every frame of the series looks the same, whoever is on camera."],
      ["02 / SHOOT & GRAPHICS", "Direct the shoot, build the graphics.", "I controlled framing and light on set, storyboarded the opening and designed all on-screen graphics for both seasons: speaker titles, numbers, data charts and transitions."],
      ["03 / WEB", "Carry it to the web.", "Landing pages for both seasons, episode announcements and banners continue the same visual system, so shoot, motion and web read as one media product."]
    ]
  }
};

const caseStudiesKo = {
  handoff: {
    eyebrow: '자체 프로젝트 / 독립 콘셉트',
    intro: '‘AI 상담, 언제 사람에게 넘겨야 할까?’를 주제로 한 고객 상담 웨비나 캠페인 콘셉트입니다. 브랜드와 행사, 일정은 모두 가상입니다.',
    role: '비주얼 콘셉트 · 카피 및 레이아웃 · 생성형 AI 이미지 활용',
    output: '웨비나 랜딩페이지 · 모바일 신청 화면 · 디스플레이 배너 · 피드 광고',
    blocks: [{ layout: 'full', images: ['handoff-landing.webp'], caption: '웨비나 랜딩페이지, 1440 × 720. 유리 질감의 말풍선 두 개로 상담이 넘어가는 순간을 표현했습니다. 보라색은 AI, 주황색은 상담사입니다.' }, { layout: 'half', images: ['handoff-mobile.webp', 'handoff-feed.webp'], caption: '모바일 신청 화면 390 × 700, 피드 광고 1080 × 1350. 질문을 먼저 읽고 바로 신청할 수 있게 했습니다.' }, { layout: 'full', images: ['handoff-display.webp'], caption: '디스플레이 배너, 1200 × 628. 같은 이미지에 더 짧은 헤드라인과 다른 크롭을 적용했습니다.' }],
    details: [],
    gallery: [],
    story: [
      ['01 / 아이디어', '대화가 넘어가는 순간.', 'AI가 고객을 상담사에게 넘기는 순간을, 모든 매체에서 통하는 하나의 이미지로 보여주고자 했습니다.'],
      ['02 / 접근', '말풍선 두 개, 두 가지 질감.', '서로 다른 질감의 말풍선이 살짝 겹치는 장면으로 AI와 상담사를 표현하고, 모든 매체에 같은 장면을 사용했습니다.'],
      ['03 / 결과', '한 가지 질문, 네 가지 화면.', '모바일은 질문이 먼저 보이고, 피드와 배너는 같은 소재를 다른 비율로 배치해 짧게 봐도 같은 캠페인으로 읽힙니다.']
    ]
  },
  architecture: {
    eyebrow: 'SBERPRO / DIGITAL WEB',
    intro: '모델링과 AI가 전략 기획을 어떻게 바꾸는지 다룬 SberPro 롱리드입니다.',
    role: '정보 디자인 · 웹 디자인 · AI 비주얼',
    output: '반응형 랜딩페이지 · 데스크톱·모바일 레이아웃 · 첫 화면과 주요 섹션의 AI 비주얼',
    blocks: [{ layout: "full", images: ["web-business-architecture.webp"], caption: "첫 화면: 추상적인 전략을 하나의 차분한 이미지와 명확한 헤드라인으로." }, { layout: "full", images: ["d-architecture-1.webp"], caption: "AI로 만든 리본 위의 헤드라인: 구조를 시각적 은유로." }, { layout: "full", images: ["d-architecture-2.webp"], caption: "디테일: 메인 비주얼의 빛과 깊이." }],
    details: ['d-architecture-1.webp', 'd-architecture-2.webp'],
    gallery: ['web-business-architecture.webp', 'g-arch.webp'],
    story: [
      ['01 / 과제', '추상적인 전략을 쉽게 읽히도록.', '밀도 높고 추상적인 주제를 사용자가 빠르게 이해할 수 있는 페이지 구조와 강한 첫인상이 필요했습니다.'],
      ['02 / 접근', '구조와 비주얼을 함께 설계.', '콘텐츠를 하나의 읽기 시나리오로 재구성하고 반응형 레이아웃을 설계했습니다. 첫 화면과 주요 섹션의 AI 비주얼도 직접 제작했습니다.'],
      ['03 / 결과', '텍스트와 이미지를 함께 설계.', '긴 원고, 데스크톱·모바일 레이아웃, AI 비주얼을 따로 덧붙이지 않고 처음부터 하나로 만들었습니다.']
    ]
  },
  'genai': {
    eyebrow: "SBERPRO × GIGACHAT / B2B 웹",
    intro: "기업이 생성형 AI를 첫 실험에서 실제 시스템으로 옮기도록 돕는 B2B 랜딩 페이지.",
    role: "웹 디자인 · 키 비주얼 · 요금제 표 · 사례 레이아웃",
    output: "B2B 랜딩 · 도입 방식 · 사례 · 상담 신청 폼",
    blocks: [{ layout: "full", images: ["web-genai-board-1.webp"], caption: "첫 화면: 오로라 키 비주얼과 한 줄 제안." }, { layout: "full", images: ["web-genai-board-2.webp"], caption: "페이지 구조: 도입 방식, 실제 사례, 팟캐스트와 상담 폼, 관련 콘텐츠." }],
    details: [],
    gallery: ['web-genai-board-1.webp', 'web-genai-board-2.webp'],
    link: 'https://sber.pro/special/gen-ai/',
    story: [
      ["01 / 과제", "복잡한 기업용 제안을 읽기 쉽게.", "GigaChat Business가 무엇을, 어떤 방식으로 제공하고 실제 기업에 어떤 변화를 만들었는지 한 페이지에 담아야 했습니다."],
      ["02 / 접근", "하나의 오로라, 여러 블록.", "다크 오로라 키 비주얼을 중심으로 페이지를 만들고, 어려운 조건을 비교 카드와 문제 → 해결 → 결과 사례, 차분한 상담 폼으로 풀었습니다."],
      ["03 / 결과", "공개된 B2B 랜딩 페이지.", "데스크톱·모바일 레이아웃, 키 비주얼, 모든 콘텐츠 블록을 하나로 디자인했습니다."]
    ]
  },
  'sustainability': {
    eyebrow: "SBERPRO / 제품 웹",
    intro: "기후·사회 적응을 위한 AI 제품 사이트: 다섯 개의 모듈, 하나의 비주얼 세계.",
    role: "웹 디자인 · 3D 키 비주얼 · 모듈 시스템",
    output: "제품 페이지 · 모듈 비주얼 5종 · 영상 블록 · 상담 폼",
    blocks: [{ layout: "full", images: ["web-sustainability-board-1.webp"], caption: "첫 화면: 이끼 파노라마와 제품 선택." }, { layout: "full", images: ["web-sustainability-board-2.webp"], caption: "페이지 구조: 영상, 모듈마다 하나의 3D 오브젝트, 상담 폼." }, { layout: "full", images: ["web-sustainability-board-3.webp"], caption: "다섯 개의 모듈, 유리와 이끼로 만든 하나의 세계." }],
    details: [],
    gallery: ['web-sustainability-board-1.webp', 'web-sustainability-board-2.webp', 'web-sustainability-board-3.webp'],
    link: 'https://sber.pro/special/ii-resheniya-dlya-ustoichivogo-razvitiya/',
    story: [
      ["01 / 과제", "여러 제품을 한 페이지에.", "지속가능한 발전을 위한 여러 AI 제품을 카탈로그처럼 보이지 않게 나란히 보여 줘야 했습니다."],
      ["02 / 접근", "하나의 세계, 제품마다 하나의 오브젝트.", "유리와 살아 있는 이끼의 세계를 만들고 모듈마다 고유한 3D 오브젝트를 주었으며, 사실과 수치는 같은 레이아웃으로 정리했습니다."],
      ["03 / 결과", "공개된 제품 사이트.", "첫 화면, 제품 선택, 다섯 개의 모듈 섹션, 영상, FAQ, 상담 폼을 하나의 시스템으로."]
    ]
  },
  'special-covers': {
    eyebrow: "SBERPRO / 비주얼 시스템",
    intro: "SberPro 스페셜 프로젝트 카탈로그 전체를 위한 하나의 커버 언어.",
    role: "아트 디렉션 · 커버 시스템 · 3D 비주얼",
    output: "통일된 카탈로그 · 커버 규칙 · 3D 유리 커버",
    blocks: [{ layout: "full", images: ["web-special-covers-board-1.webp"], caption: "이후: 하나의 언어로 정리된 커버. 이전: 2020–2022년, 제각각인 스타일." }, { layout: "full", images: ["web-special-covers-board-2.webp"], caption: "sber.pro에 공개된 카탈로그." }],
    details: [],
    gallery: ['web-special-covers-board-1.webp', 'web-special-covers-board-2.webp'],
    link: 'https://sber.pro/special/',
    story: [
      ["01 / 과제", "여러 브랜드처럼 보이던 카탈로그.", "스페셜 프로젝트가 서로 다른 시기에 다른 사람에 의해 만들어져 카탈로그가 산만해 보였습니다."],
      ["02 / 접근", "모든 커버에 하나의 언어.", "청록빛 속 유리 오브젝트, 이야기마다 하나의 명확한 주제라는 커버 언어를 정하고 기존 커버를 그 안으로 정리했습니다."],
      ["03 / 결과", "하나의 미디어로 읽히는 카탈로그.", "새 프로젝트와 기존 프로젝트가 하나의 알아볼 수 있는 룩을 공유합니다."]
    ]
  },
  'zaimi-slot': {
    eyebrow: "SBERPRO × SBERUNIVERSITY / 팟캐스트",
    intro: "SberPro와 SberUniversity의 리더십 팟캐스트를 위한 사이트와 비주얼 아이덴티티.",
    role: "키 비주얼 · 웹 디자인 · 텔레그램 카드",
    output: "시즌 사이트 · 에피소드 페이지 · 3D 유리 키 비주얼 · 소셜 카드",
    blocks: [{ layout: "full", images: ["web-zaimi-slot-board-1.webp"], caption: "첫 화면: 유리 마이크 키 비주얼." }, { layout: "full", images: ["web-zaimi-slot-board-2.webp"], caption: "페이지 구조: 에피소드 선택, 시즌 소개, 시즌 아카이브." }, { layout: "full", images: ["web-zaimi-slot-board-3.webp"], caption: "디테일: 키 비주얼, 3D 유리 시즌 숫자, 게스트 카드, 사진 콜라주." }],
    details: [],
    gallery: ['web-zaimi-slot-board-1.webp', 'web-zaimi-slot-board-2.webp', 'web-zaimi-slot-board-3.webp'],
    link: 'https://sber.pro/special/zaymi-slot-podkast-dlya-tekh-kto-tsenit-vremya/',
    story: [
      ["01 / 과제", "보이는 팟캐스트.", "오디오 콘텐츠가 비즈니스 미디어 사이트와 텔레그램에서 시즌마다 눈에 띄어야 했습니다."],
      ["02 / 접근", "시즌마다 하나의 유리 오브젝트.", "유리 마이크 키 비주얼과 3D 시즌 숫자, 사이트 레이아웃, 텔레그램 카드를 같은 언어로 만들었습니다."],
      ["03 / 결과", "시즌 사이트와 알아볼 수 있는 시리즈.", "사이트, 에피소드 페이지, 텔레그램 카드가 시즌 내내 하나의 룩을 유지합니다."]
    ]
  },
  'algorithms': {
    eyebrow: "SBERPRO / 에디토리얼 웹",
    intro: "연말 성수기를 기술로 이겨 내는 기업들에 관한 에디토리얼 스페셜 프로젝트.",
    role: "웹 디자인 · AI 비주얼 · 에디토리얼 레이아웃",
    output: "스페셜 프로젝트 페이지 · 데이터 카드 · 인용 슬라이더 · 아티클 그리드",
    blocks: [{ layout: "full", images: ["web-algorithms-board-1.webp"], caption: "첫 화면: 데이지와 이끼 사이의 유리 구." }, { layout: "full", images: ["web-algorithms-board-2.webp"], caption: "페이지 구조: 데이터 카드, 전문가 인용, 아티클 그리드." }],
    details: [],
    gallery: ['web-algorithms-board-1.webp', 'web-algorithms-board-2.webp'],
    link: 'https://sber.pro/special/algoritmi-protiv-haosa/',
    story: [
      ["01 / 과제", "시즌 주제를 차분하게.", "연말 성수기는 리테일, 외식, 물류에 혼돈입니다. 페이지는 기술을 차분한 해답으로 보여 줘야 했습니다."],
      ["02 / 접근", "유리, 돌, 꽃.", "살아 있는 자연 속 깨끗한 유리 오브젝트로 비주얼 아이디어를 만들고 첫 화면, 데이터 카드, 모든 아티클에 적용했습니다."],
      ["03 / 결과", "공개된 에디토리얼 스페셜 프로젝트.", "첫 화면, 데이터 카드, 전문가 인용, 아티클 그리드를 하나의 비주얼 언어로."]
    ]
  },
  editorial: {
    eyebrow: 'SBERPRO / 에디토리얼 웹',
    intro: 'SberPro의 에디토리얼 스페셜 프로젝트: 데이터 스토리, 인터랙티브 도구, 테스트, 롱리드, 각자의 키 비주얼을 하나의 시스템 안에서.',
    role: '웹 디자인 · 키 비주얼 · 인터랙티브 레이아웃',
    output: '공개된 스페셜 프로젝트 5종 · 데이터 스토리 · 프롬프트 라이브러리 · 인터랙티브 테스트',
    blocks: [{ layout: "full", images: ["web-editorial-board-1.webp"], caption: "다섯 개의 에디토리얼 스페셜 프로젝트, 하나의 시스템." }, { layout: "full", images: ["web-algorithms-board-1.webp"], caption: "첫 화면: 데이지와 이끼 사이의 유리 구." }, { layout: "full", images: ["web-algorithms-board-2.webp"], caption: "페이지 구조: 데이터 카드, 전문가 인용, 아티클 그리드." }, { layout: "full", images: ["web-business-architecture.webp"], caption: "첫 화면: 추상적인 전략을 하나의 차분한 이미지와 명확한 헤드라인으로." }, { layout: "full", images: ["d-architecture-1.webp"], caption: "AI로 만든 리본 위의 헤드라인: 구조를 시각적 은유로." }, { layout: "full", images: ["d-architecture-2.webp"], caption: "디테일: 메인 비주얼의 빛과 깊이." }],
    details: [],
    gallery: ['web-editorial-board-1.webp', 'web-algorithms-board-1.webp', 'web-algorithms-board-2.webp', 'web-business-architecture.webp', 'd-architecture-1.webp', 'd-architecture-2.webp'],
    link: 'https://sber.pro/special/',
    story: [
      ['01 / 과제', '여러 주제, 하나의 미디어.', '성장 시나리오, GigaChat 프롬프트 라이브러리, 인간과 AI의 상호작용, 새로운 AI 직무, 신뢰 구축 도구가 각자의 페이지를 필요로 했습니다.'],
      ['02 / 접근', '하나의 시스템, 각자의 키 비주얼.', '모든 페이지와 키 비주얼을 같은 유리와 빛의 언어로 디자인해 서로 다른 포맷도 SberPro로 읽히게 했습니다.'],
      ['03 / 결과', '공개된 스페셜 프로젝트 5종.', '데이터 스토리, 인터랙티브 도구와 테스트가 sber.pro에 공개되어 있습니다.']
    ]
  },
  'tsifra-sites': {
    eyebrow: 'SBERPRO × KOD DUROVA / 팟캐스트 웹',
    intro: '영상 팟캐스트 Tsifra v dele의 두 시즌 사이트: 에피소드, 스피커, 오해와 실제 사례, 그리고 모든 에피소드에서 SberPro 아티클로 이어지는 흐름.',
    role: '웹 디자인 · 시리즈 그래픽 · 사이트 구조',
    output: '시즌 사이트 2종 · 에피소드 페이지 · 스피커 카드 · 아티클 커버',
    blocks: [{ layout: "full", images: ["web-tsifra-sites-board-1.webp"], caption: "두 시즌, 같은 비주얼 원칙: 시즌 1은 밝은 그린 스튜디오, 시즌 2는 더 깊은 유리." }, { layout: "full", images: ["web-tsifra-sites-board-2.webp"], caption: "시즌 2: 토론 에피소드, 오해와 실제 사례, 상담 신청 폼." }, { layout: "full", images: ["web-tsifra-sites-board-3.webp"], caption: "시즌 1: 에피소드 선택, 스피커, 영상과 GigaChat 요약." }, { layout: "full", images: ["web-tsifra-sites-board-4.webp"], caption: "모든 에피소드는 SberPro 아티클로 이어집니다(홍보와 깊이). 오해와 실제 사례는 별도의 영상과 아티클." }],
    details: [],
    gallery: ['web-tsifra-sites-board-1.webp', 'web-tsifra-sites-board-2.webp', 'web-tsifra-sites-board-3.webp', 'web-tsifra-sites-board-4.webp'],
    link: 'https://sber.pro/special/tsifra-v-dele-2-sezon/',
    story: [
      ['01 / 과제', '팟캐스트 전용 웹사이트 구축', '영상 시리즈의 에피소드와 스피커를 담고 시청자를 SberPro로 데려올 사이트가 필요했습니다.'],
      ['02 / 접근', '영상, 웹, 아티클을 잇는 구조', '두 시즌 사이트와 모든 그래픽을 디자인했습니다: 에피소드·스피커 카드, 오해와 실제 사례, 각 에피소드가 이어지는 아티클 커버.'],
      ['03 / 결과', '두 시즌 사이트와 콘텐츠 순환.', '에피소드가 SberPro 아티클로 트래픽을 보내, 팟캐스트가 홍보이자 깊이 있는 콘텐츠로 작동합니다.']
    ]
  },
  protech: {
    eyebrow: 'SBERPRO / EVENT WEB',
    intro: 'SberPro의 다섯 번째 디지털 전환 콘퍼런스 SberPro Tech 2026의 웹사이트입니다.',
    role: '키 비주얼 · 웹 디자인 · 생중계 페이지 · 연사 카드',
    output: '행사 랜딩페이지 · 생중계 플레이어 · 프로그램 · 반응형 인터페이스',
    blocks: [{ layout: "full", images: ["web-protech-board-1.webp"], caption: "데스크톱: 어둠을 가르는 빛의 선을 담은 키 비주얼과 행사 구성·연사 블록." }, { layout: "full", images: ["web-protech-board-2.webp"], caption: "모바일: 첫 화면, 주요 주제와 생중계 플레이어, 연사 카드." }, { layout: "full", images: ["web-protech-board-3.webp"], caption: "키 비주얼 시스템: 타이틀 슬라이드, 화면용 배경, 생중계 플레이어, 글래스 주제 카드." }],
    details: [],
    gallery: ['web-protech-board-1.webp', 'web-protech-board-2.webp', 'web-protech-board-3.webp'],
    link: 'https://sber.pro/events/sberprotech-2026-online/',
    story: [
      ['01 / 과제', '콘퍼런스 전체를 한 페이지에.', '온라인 콘퍼런스의 등록, 생중계, 프로그램, 연사를 한 페이지에 담아야 했습니다.'],
      ['02 / 접근', '키 비주얼부터, 그다음 시스템.', '어둠을 가르는 빛의 선을 키 비주얼로 만들고, 생중계 플레이어와 주제 카드, 연사 카드까지 같은 언어로 확장했습니다.'],
      ['03 / 결과', '공개된 행사 웹사이트.', '데스크톱·모바일 레이아웃, 플레이어 화면, 프로그램을 하나의 비주얼 언어로 완성했습니다.']
    ]
  },
  cdto: {
    eyebrow: 'SBERPRO × TADVISER / DIGITAL WEB',
    intro: 'SberPro와 TAdviser가 함께 진행한 CDTO 역할 연구의 웹사이트입니다.',
    role: '콘텐츠 구조 · 웹 디자인 · 3D 인포그래픽 · AI 비주얼',
    output: '리서치 랜딩페이지 · 반응형 인터페이스 · 첫 화면 비주얼',
    blocks: [{ layout: "full", images: ["web-cdto-board-1.webp"], caption: "데스크톱과 모바일 첫 화면: 직접 만든 유리 비주얼이 연구 타이틀을 받쳐 줍니다." }, { layout: "full", images: ["web-cdto-board-2.webp"], caption: "페이지 구조: 연구 방법, 3D 유리 오브젝트로 만든 데이터, 전문가 인용, 핵심 수치, GigaChat 요약." }, { layout: "full", images: ["web-cdto-board-3.webp"], caption: "디테일: 각 수치를 하나의 3D 유리 오브젝트로 — IT 배경 76%, 나이 30–50세, 경력 10년 이상." }],
    details: [],
    gallery: ['web-cdto-board-1.webp', 'web-cdto-board-2.webp', 'web-cdto-board-3.webp'],
    link: 'https://sber.pro/special/portret-cdto/',
    story: [
      ['01 / 과제', '무거운 연구를 읽기 쉽게.', '정보량이 많고 구조가 복잡한 연구를 무겁지 않게, 처음부터 끝까지 자연스럽게 탐색할 수 있는 구조로 바꿔야 했습니다.'],
      ['02 / 접근', '스타일보다 위계를 먼저.', '긴 연구 내용을 데이터 중심의 흐름으로 재구성하고 정보 위계와 인터페이스를 설계했습니다. 첫 화면의 AI 비주얼도 직접 제작했습니다.'],
      ['03 / 결과', '공개된 리서치 웹사이트.', '첫 화면부터 상세 내용까지 하나의 에디토리얼 리듬으로 이어지는 반응형 리서치 페이지를 완성했습니다.']
    ]
  },
  succession: {
    eyebrow: 'SBERPRO / EDITORIAL WEB',
    intro: '창업자에서 후계자로 이어지는 가족 기업 이야기를 다룬 에디토리얼 사이트입니다.',
    role: '콘텐츠 흐름 · 웹 디자인 · 에디토리얼 레이아웃',
    output: '반응형 에디토리얼 페이지 · 제공된 사진 활용',
    blocks: [{ layout: "full", images: ["web-succession-board-1.webp"], caption: "데스크톱: 사진이 이끄는 첫 화면, 어두운 배경 위의 큰 숫자, 인용과 함께하는 주인공 이야기." }, { layout: "full", images: ["web-succession-board-2.webp"], caption: "모바일: 같은 에디토리얼 리듬을 한 열로." }, { layout: "full", images: ["web-succession-board-3.webp"], caption: "타이포그래피: 헤드라인이 된 숫자, 법률 가이드 카드, 인용 카드, 리듬감 있게 흐려지는 규칙 리스트." }],
    details: [],
    gallery: ['web-succession-board-1.webp', 'web-succession-board-2.webp', 'web-succession-board-3.webp'],
    link: 'https://sber.pro/generation/',
    story: [
      ['01 / 과제', '사람의 이야기에 명확한 리듬을.', '기업 승계라는 복잡한 주제를 긴 에디토리얼 콘텐츠와 사진으로 전달해야 했습니다.'],
      ['02 / 접근', '실제 인물과 숫자가 이끄는 구성.', '긴 원고를 명확한 흐름으로 재구성하고, 실제 주인공들의 사진을 중심으로 레이아웃을 설계해 인물의 이야기와 데이터를 연결했습니다.'],
      ['03 / 결과', '얼굴과 숫자가 있는 이야기.', '텍스트, 제공받은 사진, 데이터가 롱리드 전체에서 하나의 반응형 레이아웃 체계를 공유합니다.']
    ]
  },
  'video-system': {
    eyebrow: 'SBER / PRODUCTION SYSTEM',
    intro: '다양한 영상 포맷을 하나의 제작 원칙, 템플릿, 레퍼런스 체계로 정리한 콘텐츠 시스템입니다.',
    role: '아트 디렉션 · 비주얼 시스템 설계 · 인터랙티브 가이드 · 팀·외부 프로덕션 총괄',
    output: '2023 · 약 6개월 · 영상 제작 시스템 · 재사용 에셋 · 촬영·그래픽·사운드 기준',
    blocks: [{ layout: "full", images: ["video-system-hero.webp"], caption: "개요: 시스템 맵부터 제품 영상 기준까지, 하나의 시스템으로 본 가이드." }, { layout: "full", images: ["video-system-board.webp"], caption: "하나의 보드로 본 시스템: 표지, 시스템 맵, 제품 영상 기준, 디자인 레이어." }],
    gallery: ['video-system.webp', 'g-video-04.webp', 'g-video-01.webp', 'g-video-03.webp', 'g-video-02.webp'],
    galleryGrid: true,
    story: [
      ['01 / 과제', '같은 요청, 서로 다른 해석.', '매니저, 디자이너, 내부 프로덕션과 외부 제작사마다 오프닝, 촬영, 자막, 그래픽과 사운드를 다르게 해석해 프로젝트마다 품질이 달라졌습니다.'],
      ['02 / 접근', '하나의 탐색형 제작 시스템.', '포맷별 컬러·조명·음악·그래픽 기준과 로고·팩샷 같은 재사용 에셋을 하나의 인터랙티브 가이드로 정리했습니다.'],
      ['03 / 결과', '모두가 같은 기준으로.', '에디터 1명, 그래픽 디자이너 2명, 모션 디자이너 1명, 매니저 2명과 외부 제작팀이 같은 기준으로 작업하게 됐습니다. 아이디어, 스토리보드, 스타일과 최종 결과는 제가 총괄했습니다.']
    ]
  },
  'telegram-guide': {
    eyebrow: 'SBER / VISUAL SYSTEM',
    intro: '반복 제작되는 텔레그램 콘텐츠를 위한 비주얼 시스템입니다.',
    role: '비주얼 시스템 설계 · 아트 디렉션 · 문서화',
    output: '배너 레이아웃 · 3D 오브젝트 규칙 · 컬러·재질·조명 원칙',
    blocks: [{ layout: "full", images: ["telegram-guide-hero.webp"], caption: "개요: 여러 사람이 만드는 채널을 위한 하나의 룩." }, { layout: "full", images: ["telegram-guide-board.webp"], caption: "메인 오브젝트, 정확한 재질 비율의 다크·라이트 씬, 포스트와 적용 사례." }, { layout: "full", images: ["telegram-guide-phones.webp?v=2"], caption: "채널 속 포스트: 와이드 커버, 정사각 카드, 세로 포스트." }, { layout: "full", images: ["telegram-guide-posts.webp?v=2"], caption: "채널의 3년: 2024·2025·2026, 원본 비율 그대로." }],
    details: ['d-telegram-guide-1.webp', 'd-telegram-guide-2.webp', 'd-telegram-guide-3.webp', 'd-telegram-guide-4.webp', 'd-telegram-guide-5.webp', 'd-telegram-guide-6.webp'],
    gallery: ['telegram-guide-hero.webp', 'telegram-guide-board.webp', 'telegram-guide-posts.webp'],
    story: [
      ['01 / 과제', '빠르게 만들어도 하나의 브랜드처럼.', '주제와 제작자가 계속 바뀌는 채널 콘텐츠에서도 같은 인상을 유지할 수 있는 시스템이 필요했습니다.'],
      ['02 / 시스템', '반복되는 결정을 규칙으로.', '3D 오브젝트의 형태, 재질, 조명, 컬러와 배너 구성, 그리고 새로운 주제에 맞게 변형하는 원칙을 정리했습니다.'],
      ['03 / 결과', '실무형 제작 가이드.', '새로운 주제도 채널의 인상을 잃지 않고 빠르게 제작할 수 있게 됐습니다.']
    ]
  },
  'ai-photo-guide': {
    eyebrow: 'SBER / VISUAL GUIDE',
    intro: '내부 팀과 외부 파트너가 같은 기준으로 AI 비즈니스 이미지를 만들 수 있도록 정리한 가이드입니다.',
    role: 'AI 비주얼 디렉션 · 프롬프트 체계 설계 · 이미지 큐레이션',
    output: '프롬프트 구조 · 인물·공간·행동·앵글 기준 · 검수 원칙',
    blocks: [{ layout: "full", images: ["ai-photo-guide-hero.webp"], caption: "개요: 브랜드에 맞는 비즈니스 장면을 위한 프롬프트 시스템." }, { layout: "full", images: ["ai-photo-guide-board.webp"], caption: "결과 이미지, 프롬프트 구조, 누가 만들어도 일관되게 하는 변형 블록." }],
    gallery: ['guide-ai-photo.webp', 'g-ai-01.webp', 'g-ai-03.webp', 'g-ai-04.webp', 'g-ai-02.webp'],
    story: [
      ['01 / 과제', '즉흥적인 프롬프트에서 일관된 결과로.', 'AI 이미지를 만드는 사람마다 결과물의 품질과 스타일이 달라지는 문제가 있었습니다.'],
      ['02 / 시스템', '생성과 선택을 함께 문서화.', '프롬프트 구조, 비주얼 스타일, 인물·공간·행동·앵글 선택 기준과 검수 원칙을 정리했습니다.'],
      ['03 / 결과', '함께 쓰는 제작 기준.', '내부 팀과 외부 파트너가 같은 기준으로 이미지를 만들 수 있게 됐습니다.']
    ]
  },
  'photo-guide': {
    eyebrow: 'SBER / VISUAL GUIDE',
    intro: '빛, 색감, 인물, 공간과 실제 사용 맥락으로 스톡·AI 이미지를 판단하는 에디토리얼 사진 선택 가이드입니다.',
    role: '포토 디렉션 · 이미지 큐레이션 · 문서화',
    output: '선택 기준 · 스타일 레퍼런스 · 적합·부적합 사례',
    blocks: [{ layout: "full", images: ["photo-guide-hero.webp"], caption: "개요: 네 가지 기준과 주제별 예시." }, { layout: "full", images: ["photo-guide-board.webp"], caption: "네 가지 선택 기준과 사람·기술 이미지의 좋은 예와 나쁜 예." }],
    gallery: ['guide-photo-selection.webp', 'g-photo-01.webp', 'g-photo-02.webp', 'g-photo-03.webp'],
    galleryGrid: true,
    story: [
      ['01 / 과제', '이미지 선택을 덜 주관적으로.', '사진의 출처와 제작 방식이 달라도 하나의 에디토리얼 톤을 유지할 수 있는 공통 기준이 필요했습니다.'],
      ['02 / 시스템', '감각을 명확한 기준으로.', '빛, 색감, 인물의 표정과 행동, 공간, 구도, 기술 이미지와 AI 사진 사용 기준을 정리하고 적합·부적합 사례를 비교했습니다.'],
      ['03 / 결과', '명확한 사진 선택 기준.', '에디터와 디자이너가 사진을 빠르게 고르고 품질을 판단할 수 있게 됐습니다.']
    ]
  },
  presentation: {
    eyebrow: 'B2B / EXECUTIVE PRESENTATIONS',
    intro: '전략, 리서치, 데이터를 경영진과 주요 이해관계자가 빠르게 이해할 수 있도록 설계한 B2B 프레젠테이션 체계입니다.',
    role: '정보 구조 · 데이터 스토리텔링 · 프레젠테이션 디자인',
    output: '재사용 템플릿 · 레이아웃 규칙 · 내러티브 구조',
    blocks: [{ layout: "full", images: ["presentation-hero.webp"], caption: "개요: 하나의 그리드로 만든 경영진용 덱." }, { layout: "full", images: ["presentation-board.webp"], caption: "하나의 그리드로 만든 전략·지표·리서치·미디어 덱, 다크와 라이트." }],
    gallery: ['presentation-strategy.webp', 'g-deck-01.webp', 'g-deck-05.webp', 'g-deck-04.webp', 'g-deck-07.webp', 'g-deck-08.webp', 'g-deck-10.webp', 'g-deck-03.webp', 'g-deck-06.webp'],
    galleryGrid: true,
    story: [
      ['01 / 과제', '짧은 시간 안에 핵심을.', '전략, 리서치, 데이터와 기술 정보가 한꺼번에 담긴 자료에서 핵심 메시지와 중요한 숫자가 바로 읽혀야 했습니다.'],
      ['02 / 시스템', '슬라이드 뒤의 규칙을 설계.', '핵심 메시지를 중심으로 우선순위를 정리하고 텍스트, 데이터, 그래프와 다이어그램을 하나의 논리적 흐름으로 연결했습니다. 반복해서 쓸 수 있는 레이아웃과 시각 원칙도 만들었습니다.'],
      ['03 / 결과', '여러 주제에 쓰는 하나의 체계.', '전략, 리서치, 성과 보고 등 다양한 B2B 주제에 적용할 수 있는 템플릿과 정보 디자인 원칙입니다.']
    ]
  },
  forum: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: '여러 도시에서 열린 비즈니스 포럼 시리즈를 하나의 비주얼 시스템으로 연결한 프로젝트입니다.',
    role: '아트 디렉션 · 이벤트 아이덴티티 · 영상 프로덕션 총괄 · 팀 리드',
    output: '약 6개월 · 여러 도시 · 방송 패키지 · 인쇄물 · 디지털 캠페인',
    blocks: [{ layout: "full", images: ["motion-forum.webp"], caption: "키비주얼: 니트 질감의 3D 오브젝트와 유리 링, 포럼 시리즈의 핵심 이미지." }, { layout: "full", images: ["forum-on-site.webp"], caption: "행사 현장: 여러 도시에서 열린 포럼의 무대 스크린, 패널 토론, 가득 찬 객석." }, { layout: "full", images: ["forum-broadcast.webp"], caption: "방송 그래픽: 오프닝 타이틀, 카운트다운, 휴식 화면, 연사 플레이트, 세션 화면을 하나의 시스템으로." }, { layout: "full", images: ["forum-identity-print.webp"], caption: "행사 아이덴티티와 인쇄물: 도시별 포스터와 포토월, 프로그램이 담긴 초대장, 세션별 SNS 배너." }, { layout: "full", images: ["forum-3d-opening.webp"], caption: "3D 오프닝 영상. 크리에이티브 리드: 안나 쿠지나, 애니메이션·제작: Multiways." }, { layout: "full", images: ["motion-feature.webp"], caption: "포럼 시리즈 방송 패키지: 카운트다운, 휴식 화면, 연사 플레이트, 상품 화면." }],
    details: [],
    gallery: ['motion-forum.webp', 'forum-on-site.webp', 'forum-broadcast.webp', 'forum-identity-print.webp', 'forum-3d-opening.webp', 'motion-feature.webp'],
    link: 'https://www.behance.net/gallery/180906977/Promo-for-live-event',
    story: [
      ['01 / 과제', '여러 도시, 하나의 브랜드.', '여러 도시와 채널에서 열리는 포럼을 하나의 행사 브랜드 경험으로 묶어야 했습니다.'],
      ['02 / 접근', '모든 채널에 하나의 방향.', '행사의 비주얼 방향을 정하고 영상, 방송 그래픽, 디지털 커뮤니케이션과 인쇄물을 하나의 시스템으로 연결했습니다. 도시가 바뀌어도 시스템이 흔들리지 않도록 관리했습니다.'],
      ['03 / 결과', '온·오프라인에서 하나의 포럼 브랜드.', '키비주얼이 방송 패키지, 인쇄물, 디지털 캠페인까지 이어졌습니다.']
    ]
  },
  'credit-card': {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'SberBusiness 신용카드를 위한 3D 프로모션 영상입니다.',
    role: '크리에이티브 리드 · 프로젝트 전면 재구성 · 콘셉트·스케치·컬러',
    output: '3D 프로모션 영상 · 캠페인 프레임',
    blocks: [{ layout: "full", images: ["v-cc-g1.mp4"], caption: "최종 영상: 부드러운 그린 오브젝트 속 카드." }, { layout: "full", images: ["credit-card-process.webp"], caption: "기존 프로젝트의 방향을 전면 재설계했습니다. 무드보드, 스토리보드, 모션 썸네일, 블록아웃 피드백, 화면 디자인, 최종 컬러." }, { layout: "third", images: ["v-cc-g2.mp4", "v-cc-g3.mp4", "v-cc-g4.mp4"], caption: "모션 디테일: 유예 기간 다이얼, 유리 위 조건, 캐시백." }, { layout: "full", images: ["credit-card-board-2.webp"], caption: "최종 프레임." }],
    gallery: ['credit-card-process.webp', 'credit-card-board-2.webp'],
    link: 'https://www.behance.net/gallery/180911795/SberBusiness-Credit-Card',
    story: [
      ['01 / 역할', '크리에이티브 리드.', '영상의 콘셉트와 비주얼 방향을 이끌었습니다.'],
      ['02 / 디렉션', '주인공은 카드.', '제품 중심의 3D 이미지와 깔끔한 브랜드 구도로 시선을 카드에 모았습니다.'],
      ['03 / 결과', '조회 5K+, 추천 320+.', '전체 영상과 캠페인 프레임은 Behance 케이스에서 볼 수 있습니다.']
    ]
  },
  treasury: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'SberTreasury 서비스를 위한 프로모션 영상입니다.',
    role: '크리에이티브 리드 · 콘셉트·스케치·컬러 · 팀 리드',
    output: '프로모션 영상 · 비주얼·모션 디렉션',
    blocks: [{ layout: "full", images: ["v-tr-s02-hd.mp4"], caption: "최종 영상, 씬 02: 유리를 통과하는 빛으로 움직이는 데이터." }, { layout: "full", images: ["treasury-process.webp"], caption: "진행 과정: 아이디어 스케치, 블록아웃과 카메라, 제품 동선, 그레이 스타일프레임, 초기 보라 룩, 유리 테스트, 최종 청록 시스템." }, { layout: "half", images: ["v-tr-early.mp4", "v-tr-s07.mp4"], caption: "전과 후: 스튜디오의 첫 룩, 그리고 방향을 정한 유리 테스트." }, { layout: "third", images: ["v-tr-g1.mp4", "v-tr-g2.mp4", "v-tr-g3.mp4"], caption: "최종 모션: 데이터 도시, 인터페이스 씬, 로고 리빌." }, { layout: "full", images: ["treasury-board-2.webp"], caption: "최종 프레임과 제품 페이지 적용." }],
    gallery: ['treasury-process.webp', 'treasury-board-2.webp'],
    link: 'https://www.behance.net/gallery/197925245/SberTreasury-promotional-video',
    story: [
      ['01 / 역할', '크리에이티브 디렉션.', '복잡한 금융 서비스를 다룬 프로모션 영상의 비주얼 방향을 디렉팅했습니다.'],
      ['02 / 디렉션', '한 장면에 한 단계.', '그래픽 장면을 순서대로 이어 서비스를 단계별로 설명했습니다.'],
      ['03 / 결과', '조회 7K+, 추천 850.', '전체 영상과 비주얼 시스템은 Behance 케이스에서 볼 수 있습니다.']
    ]
  },
  spasibo: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'Sber Business Spasibo를 위한 브랜드 모션 프로젝트입니다.',
    role: '브랜드 측 아트 디렉션 · 스타일 레퍼런스 · 보이스·음악 선정 · 편집 검수',
    output: '브랜드 프로모션 영상 · 모션 디렉션',
    blocks: [{ layout: "full", images: ["v-sp-g1.mp4"], caption: "최종 영상: 유리 보너스 코인." }, { layout: "full", images: ["spasibo-board-1.webp"], caption: "스튜디오와 함께 찾은 스타일 레퍼런스와 최종 키 프레임." }, { layout: "phones", images: ["v-sp-g2.mp4", "v-sp-g3.mp4"], caption: "소셜·앱 스토리용 세로 버전." }, { layout: "full", images: ["spasibo-board-2.webp"], caption: "스토리보드부터 최종까지의 키 프레임." }],
    gallery: ['spasibo-board-1.webp', 'spasibo-board-2.webp'],
    link: 'https://www.behance.net/gallery/199125553/Sber-Business-Spasibo',
    story: [
      ['01 / 역할', '크리에이티브 디렉션.', '영상의 크리에이티브 디렉션을 맡았습니다.'],
      ['02 / 디렉션', '짧은 메시지, 강한 모션.', '브랜드 3D 그래픽이 짧은 프로모션 이야기를 이끕니다.'],
      ['03 / 결과', '조회 9.8K, 추천 1,000+.', '전체 영상과 선별 프레임은 Behance 케이스에서 볼 수 있습니다.']
    ]
  },
  mortgage: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: '법인 대상 모기지 대출 상품을 위한 3D 프로모션 영상입니다.',
    role: '클라이언트 측 큐레이션',
    output: '3D 프로모션 영상 · 클라이언트 측 크리에이티브 리뷰',
    blocks: [],
    gallery: [],
    link: 'https://www.behance.net/gallery/206036515/SBER-Mortgage-loans-for-organisations',
    story: [
      ['01 / 역할', '클라이언트 측 큐레이션.', '클라이언트 측 크리에이티브 큐레이터로서 방향을 잡고 결과물을 검토했습니다.'],
      ['02 / 디렉션', '브랜드에 맞게.', '일관된 3D 스토리, 정확한 브랜드 에셋, 깔끔한 최종 완성도를 관리했습니다.'],
      ['03 / 결과', '납품된 영상.', '전체 영상은 Behance 케이스에서 볼 수 있습니다.']
    ]
  },
  'law-115': {
    eyebrow: 'SBERBUSINESS / 9-EPISODE SERIES',
    intro: '러시아 금융 규제 115-FZ를 설명하는 9편의 교육 영상 시리즈입니다.',
    role: "아트 디렉션 · 로케이션·세트 · 의상·소품 · 진행자 캐스팅 · 스토리보드 · 현장 디렉션 · 영상 그래픽 · 3D",
    output: '영상 9편 · 콘셉트 · 스토리보드 · 촬영 · 그래픽 · 후반 제작',
    blocks: [{ layout: "full", images: ["law115-location.webp"], caption: "로케이션을 처음부터 구성: 공간 배치, 진행자 의상과 브랜드 후디, 렌탈·구매 가구, 소품 리스트까지 직접 정했습니다." }, { layout: "half", images: ["d-law-115-1.webp", "d-law-115-2.webp"], caption: "스토리보드: 촬영 전 모든 장면을 구도와 자막 위치까지 스케치했습니다." }, { layout: "full", images: ["law115-casting-set.webp"], caption: "진행자 캐스팅과 촬영: 셀프 테이프, 촬영팀과 함께한 세트, 컬러 체크, 멀티캠 모니터." }, { layout: "full", images: ["law115-final-frames.webp"], caption: "최종 장면: 장면마다 하나의 짧은 타이포 메시지를, 스토리보드에서 미리 비워 둔 자리에 놓았습니다." }, { layout: "full", images: ["law115-3d-ui.webp"], caption: "3D와 인터페이스 그래픽: 부드러운 청록 오브젝트, 패브릭, 유리 UI 카드가 진행자 장면 사이에서 규정을 설명합니다." }, { layout: "full", images: ["g-115-process.webp"], caption: "제작 보드: 스토리보드, 3D, 팔레트, 최종 프레임을 팀을 위해 한곳에." }],
    details: [],
    gallery: ['law115-location.webp', 'd-law-115-1.webp', 'd-law-115-2.webp', 'law115-casting-set.webp', 'law115-final-frames.webp', 'law115-3d-ui.webp', 'g-115-process.webp'],
    link: 'https://sberbusiness.live/spetsproekty/video-115-fz',
    story: [
      ['01 / 과제', '민감한 주제를 명확하고 신뢰감 있게.', '복잡한 금융 규제를 비전문가도 이해할 수 있는 영상 시리즈로 만들어야 했습니다.'],
      ['02 / 접근', '전 과정을 직접 디렉팅.', '촬영팀을 선정하고 콘셉트와 스토리보드를 만든 뒤, 촬영 현장을 디렉팅하고 영상 그래픽을 디자인했으며 후반 제작을 검수했습니다.'],
      ['03 / 결과', '하나의 언어로 이어진 9편.', '9편 모두에 같은 비주얼 언어를 적용해 어려운 주제를 따라가기 쉽게 만들었습니다.']
    ]
  },
  'korea-ai-photo': {
    galleryGrid: true,
    eyebrow: 'SELF-INITIATED / KOREA',
    intro: '한국 시장을 위한 B2B·에디토리얼·라이프스타일·여행 AI 포토그래피 시리즈입니다. 비주얼 방향을 먼저 정하고, 프롬프트는 마지막에 씁니다.',
    role: '콘셉트 · 비주얼 디렉션 · 프롬프트 디렉션 · 큐레이션',
    output: '이미지 시리즈 · 인물·조명·카메라 기준 · 반복 가능한 디렉션 체계',
    blocks: [{ layout: "full", images: ["korea-ai-office.webp"], caption: "오피스 장면: 자연광, 실제 같은 제스처, 현실적인 한국 업무 공간." }, { layout: "half", images: ["korea-ai-portrait-01.webp", "korea-ai-portrait-03.webp"], caption: "인물: 프롬프트 전에 캐릭터, 의상, 시선을 먼저 정합니다." }, { layout: "half", images: ["korea-ai-team.webp", "korea-ai-travel.webp"], caption: "같은 디렉션 규칙으로 만든 팀 장면과 여행 장면." }, { layout: "half", images: ["korea-ai-editorial.webp", "korea-ai-portrait-04.webp"], caption: "에디토리얼 프레임: 빛과 프레이밍이 이야기를 만듭니다." }],
    gallery: ['korea-ai-office.webp', 'korea-ai-team.webp', 'korea-ai-editorial.webp', 'korea-ai-travel.webp', 'korea-ai-portrait-01.webp', 'korea-ai-portrait-02.webp', 'korea-ai-portrait-03.webp', 'korea-ai-portrait-04.webp'],
    story: [
      ['01 / 아이디어', '이미지보다 이유를 먼저.', '누가 등장하는지, 어떤 상황에 있는지, 보는 사람이 무엇을 느껴야 하는지부터 정합니다. 인물마다 연령, 직업, 스타일, 의상과 태도를 설정합니다.'],
      ['02 / 디렉션', '촬영처럼 디렉팅.', '빛, 카메라 높이와 거리, 프레이밍과 심도를 설계하고 재질, 그림자, 비율과 사실감을 검수합니다. 프롬프트는 완성된 비주얼 디렉션을 모델이 이해하는 언어로 옮긴 결과일 뿐입니다.'],
      ['03 / 결과', '반복되는 규칙.', '인물, 빛, 카메라에 대한 고정된 규칙이 다양한 인물과 상황에서도 시리즈의 일관성을 지킵니다.']
    ]
  },
  'concept-product': {
    galleryGrid: true,
    eyebrow: 'SELF-INITIATED / CONCEPT',
    intro: '뷰티, 음료, 테크, 리빙 제품을 위한 콘셉트 캠페인 이미지입니다. 제품의 형태를 지키면서 AI 비주얼이 어디까지 갈 수 있는지 실험했습니다.',
    role: '콘셉트 · 아트 디렉션 · AI 비주얼 · 큐레이션',
    output: '캠페인 프레임 12장 · 제품 형태 유지 · 빛과 재질 연구',
    blocks: [{ layout: "half", images: ["concept-product-05.webp", "concept-product-01.webp"], caption: "프레임마다 하나의 아이디어: 속도, 질감, 고요함." }, { layout: "half", images: ["concept-product-11.webp", "concept-product-12.webp"], caption: "장면 안에서도 제품의 실제 형태와 라벨을 유지합니다." }, { layout: "half", images: ["concept-product-04.webp", "concept-product-09.webp"], caption: "뷰티와 테크를 위한 빛과 재질 연구." }],
    gallery: ['concept-product-05.webp', 'concept-product-01.webp', 'concept-product-11.webp', 'concept-product-12.webp', 'concept-product-04.webp', 'concept-product-09.webp', 'concept-product-03.webp', 'concept-product-10.webp'],
    story: [
      ['01 / 아이디어', '제품 하나, 메시지 하나.', '보기 좋은 그림이 아니라 하나의 캠페인 메시지에서 출발했습니다.'],
      ['02 / 디렉션', '제품은 그대로.', '제품의 형태와 라벨, 빛, 재질과 구도를 관리해 장면 안에서도 제품이 믿음직하게 보이도록 했습니다.'],
      ['03 / 결과', '실제 브리프를 위한 파일럿.', '한국 뷰티·푸드·테크 브랜드를 위해 어떤 제품 이미지를 디렉팅할 수 있는지 보여주는 시리즈입니다.']
    ]
  },
  'anu-day1': {
    eyebrow: 'OWN PRODUCT / ANU',
    intro: '여행자가 한국에서의 첫 24시간을 헤매지 않도록 만든 모바일 퍼스트 가이드입니다. 제 브랜드 ANU로 영어권 여행자를 위해 출시했습니다.',
    role: '리서치 · 콘텐츠 전략 · UX 라이팅 · 비주얼 아이덴티티 · 출시',
    output: '직접 출시한 제품 · 인터랙티브 Figma 가이드 · 클릭형 PDF · Notion 버전',
    blocks: [{ layout: "full", images: ["anu-day1-final.webp"], caption: "제품 페이지: 한국에 도착한 여행자를 위한 첫날 경로." }, { layout: "full", images: ["anu-day1.webp"], caption: "가이드 내부: 글 대신 단계별 경로." }, { layout: "full", images: ["anu-day1-design.webp"], caption: "모바일 퍼스트 가이드의 디자인 시스템." }],
    link: 'https://anukorea.gumroad.com/l/day1',
    gallery: ['anu-day1.webp', 'anu-day1-design.webp'],
    story: [
      ['01 / 문제', '정보 과부하 없는 첫날.', '한국에 도착한 여행자는 공항 출구, 교통, 결제, 첫 끼니를 빠르게 해결해야 하지만 긴 여행 블로그를 읽을 여유가 없습니다.'],
      ['02 / 시스템', '따라가는 경로.', '단계별 경로, 소셜 에너지 수준에 따른 선택지, 비상 상황 정보를 모바일 퍼스트 구조로 설계했습니다.'],
      ['03 / 결과', '판매 중인 제품.', '리서치부터 콘텐츠, UX 라이팅, 아이덴티티, 세 가지 포맷까지 직접 만들었고 Gumroad에서 판매하고 있습니다.']
    ]
  },
  'live-growth': {
    eyebrow: "SBERPRO / DIGITAL WEB",
    intro: "AI가 실제 비즈니스 과제를 어떻게 해결하는지 핵심 숫자와 인터랙티브 테스트로 보여주는 SberPro 페이지입니다.",
    role: "데이터 스토리텔링 · 인터랙티브 테스트 · 웹 디자인",
    output: "공개 웹페이지 · 인터랙티브 테스트 · 반응형 레이아웃",
    blocks: [{ layout: "full", images: ["page-growth.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/stsenarii-rosta/',
    gallery: ['page-growth.webp'],
    story: [
      ["01 / 과제", "비즈니스 논리를 쉽게.", "AI가 실제 비즈니스 과제를 해결하는 방식을 독자가 따라갈 수 있는 시나리오로 만들어야 했습니다."],
      ["02 / 접근", "데이터 먼저, 그다음 테스트.", "핵심 숫자를 중심으로 이야기를 구성하고, 독자가 자기 비즈니스에 적용해 볼 수 있는 인터랙티브 테스트를 더했습니다."],
      ["03 / 결과", "따라 걸을 수 있는 페이지.", "숫자, 설명, 테스트가 처음부터 끝까지 하나의 시나리오를 따릅니다."]
    ]
  },
  'live-prompts': {
    eyebrow: "SBERPRO / INTERACTIVE TOOL",
    intro: "정보 데이터베이스를 실제로 쓰는 도구로 바꾼 GigaChat 프롬프트 라이브러리입니다.",
    role: "콘텐츠 구조 · 인터랙티브 도구 · 웹 디자인",
    output: "공개 인터랙티브 도구 · 반응형 인터페이스",
    blocks: [{ layout: "full", images: ["page-prompts.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/biblioteka-promptov-dlya-gigachat/',
    gallery: ['page-prompts.webp'],
    story: [
      ["01 / 과제", "목록에서 제품으로.", "방대한 프롬프트를 실무에서 바로 쓸 수 있는 구조로 정리해야 했습니다."],
      ["02 / 접근", "구조를 세우고 도구를 설계.", "콘텐츠를 명확한 카테고리로 정리하고 인터랙티브 라이브러리의 인터페이스를 설계했습니다."],
      ["03 / 결과", "매일 쓰는 라이브러리.", "명확한 카테고리로 정리한 프롬프트를 매일 열어 쓰도록 만든 인터페이스에 담았습니다."]
    ]
  },
  'live-tech2026': {
    eyebrow: "SBERPRO / EVENT WEB",
    intro: "디지털 비즈니스 전환을 다루는 컨퍼런스 SberPro Tech 2026의 웹사이트입니다.",
    role: "콘텐츠 구조 · 웹 디자인 · 이벤트 커뮤니케이션",
    output: "공개 이벤트 웹사이트 · 반응형 레이아웃",
    blocks: [{ layout: "full", images: ["page-tech2026.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/events/sberprotech-2026-online/',
    gallery: ['page-tech2026.webp'],
    story: [
      ["01 / 과제", "정보와 행사를 한 페이지에.", "프로그램과 실무 정보를 담으면서도 행사 커뮤니케이션 역할을 해야 했습니다."],
      ["02 / 접근", "구조와 분위기를 함께.", "콘텐츠를 구조화하고 강한 첫 화면을 중심으로 사이트를 설계했습니다."],
      ["03 / 결과", "프로그램과 홍보를 한곳에.", "실무 정보와 행사 커뮤니케이션이 하나의 사이트를 공유합니다."]
    ]
  },
  'live-human-ai': {
    eyebrow: "SBERPRO / EDITORIAL WEB",
    intro: "사람과 AI의 상호작용을 어떻게 설계할지 다룬 롱리드입니다.",
    role: "정보 구조 · 에디토리얼 디자인 · 웹 디자인",
    output: "공개 에디토리얼 페이지 · 반응형 레이아웃",
    blocks: [{ layout: "full", images: ["page-human-ai.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/kak-proektirovat-vzaimodeistvie-cheloveka-i-ii/',
    gallery: ['page-human-ai.webp'],
    story: [
      ["01 / 과제", "복잡한 주제를 쉽게.", "인간과 AI의 상호작용 설계는 추상적인 주제라 독자를 위한 명확한 흐름이 필요했습니다."],
      ["02 / 접근", "단계별로.", "정보 구조를 단계별 시나리오로 만들고 에디토리얼 레이아웃을 설계했습니다."],
      ["03 / 결과", "추상적인 주제를 읽히게.", "독자가 한 단계씩 주제를 따라가고, 레이아웃은 텍스트를 중심으로 설계했습니다."]
    ]
  },
  'live-ai-roles': {
    eyebrow: "SBERPRO / EDITORIAL WEB",
    intro: "새로운 AI 직무와 리더가 하이브리드 팀을 이끄는 방법을 다룬 리서치 프로젝트입니다.",
    role: "에디토리얼 디자인 · 데이터 시각화 · 인터랙티브 테스트",
    output: "공개 리서치 페이지 · 데이터 그래픽 · 인터랙티브 테스트",
    blocks: [{ layout: "full", images: ["page-ai-roles.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/novie-ii-professii-kak-rukovoditelyu-upravlyat-gibridnimi-komandami/',
    gallery: ['page-ai-roles.webp'],
    story: [
      ["01 / 과제", "리서치를 이야기로.", "새로운 직무, 데이터, 관리 조언이 함께 담긴 연구였습니다."],
      ["02 / 접근", "구조, 데이터, 인터랙션.", "리서치 구조를 잡고 데이터 시각화와 리더를 위한 인터랙티브 테스트를 설계했습니다."],
      ["03 / 결과", "리더가 쓸 수 있는 리서치.", "새로운 직무, 데이터, 관리 조언이 하나의 에디토리얼 흐름으로 이어지고 리더를 위한 테스트가 더해집니다."]
    ]
  },
  'live-safe-deals': {
    eyebrow: "SBERPRO / FINTECH WEB",
    intro: "명의 계좌 기반 결제 플랫폼 Sber 안전 거래 서비스의 제품 페이지입니다.",
    role: "제품 스토리텔링 · 웹 디자인 · 핀테크",
    output: "공개 제품 페이지 · 반응형 레이아웃",
    blocks: [{ layout: "full", images: ["page-safe-deals.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/servis-bezopasnie-sdelki-sbera/',
    gallery: ['page-safe-deals.webp'],
    story: [
      ["01 / 과제", "복잡한 핀테크를 명확하게.", "여러 수익자가 있는 명의 계좌 구조는 설명하기 어려운 서비스였습니다."],
      ["02 / 접근", "제품 스토리로.", "문제, 서비스의 해결 방식, 비즈니스가 얻는 가치 순서의 제품 스토리로 페이지를 구성했습니다."],
      ["03 / 결과", "한 페이지로 설명.", "명의 계좌, 수익자, 비즈니스 가치를 한 페이지에 담았습니다."]
    ]
  },
  'live-trust': {
    eyebrow: "SBERPRO / INTERACTIVE STORY",
    intro: "고객을 파트너로 바라보는 관점을 다룬 인터랙티브 스토리, 신뢰 구축 도구입니다.",
    role: "인터랙티브 스토리 · 콘텐츠 구조 · 웹 디자인",
    output: "공개 인터랙티브 페이지 · 반응형 레이아웃",
    blocks: [{ layout: "full", images: ["page-trust.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/konstruktor-doveriya/',
    gallery: ['page-trust.webp'],
    story: [
      ["01 / 과제", "추상적인 주제를 손에 잡히게.", "비즈니스와 고객 사이의 신뢰는 상투적이지 않게 보여주기 어려운 주제입니다."],
      ["02 / 접근", "독자가 직접 만들도록.", "독자가 따라가며 참여하는 인터랙티브 스토리로 콘텐츠를 구성했습니다."],
      ["03 / 결과", "참여형 에디토리얼 페이지.", "비즈니스 아이디어를 사람들이 직접 참여하는 이야기로 바꿨습니다."]
    ]
  },
  'live-sustainability': {
    eyebrow: "SBERPRO / B2B PRODUCT PAGE",
    intro: "기후·사회 적응을 위한 AI 솔루션을 소개하는 B2B 페이지입니다.",
    role: "모듈형 콘텐츠 · B2B 제품 페이지 · 웹 디자인",
    output: "공개 B2B 페이지 · 모듈형 레이아웃",
    blocks: [{ layout: "full", images: ["page-sustainability.webp"], caption: "공개된 페이지: sber.pro에 게시된 첫 화면 그대로." }],
    link: 'https://sber.pro/special/ii-resheniya-dlya-ustoichivogo-razvitiya/',
    gallery: ['page-sustainability.webp'],
    story: [
      ["01 / 과제", "여러 제품, 한 페이지.", "지속가능한 발전을 위한 여러 AI 제품을 한 페이지에 함께 담아야 했습니다."],
      ["02 / 접근", "모듈형 시스템.", "각 솔루션이 단독으로도, 함께로도 읽히도록 모듈형 콘텐츠 구조를 설계했습니다."],
      ["03 / 결과", "확장 가능한 제품 페이지.", "페이지를 새로 디자인하지 않고도 새 솔루션을 추가할 수 있습니다."]
    ]
  },
  'live-tsifra-s1': {
    eyebrow: "SBERPRO / VIDEO SERIES",
    intro: "기술이 대기업을 어떻게 바꾸는지 다룬 영상 팟캐스트 «Цифра в деле» 시즌 1입니다.",
    role: "아트 디렉션 · 촬영 스타일 · 그래픽 시스템 · 오프닝",
    output: "영상 팟캐스트 시즌 · 오프닝 · 프로모션 자료 · 웹페이지",
    link: 'https://sber.pro/special/tsifra-v-dele-episode-1/',
    gallery: ['page-tsifra-s1.webp'],
    story: [
      ["01 / 과제", "고유한 룩을 가진 미디어 포맷.", "카메라, 그래픽, 웹에서 모두 통하는 룩이 필요했습니다."],
      ["02 / 접근", "시스템 전체를 디렉팅.", "촬영 스타일과 구도, 품질을 정하고 그래픽 시스템과 오프닝을 만들었으며 내부 팀, 외부 제작사와 함께 일했습니다."],
      ["03 / 결과", "하나의 미디어 시스템.", "촬영, 그래픽, 모션, 웹 프로모션이 하나로 작동했습니다."]
    ]
  },
  'live-tsifra-s2': {
    eyebrow: "SBERPRO / VIDEO SERIES",
    intro: "인공지능이 비즈니스를 어떻게 바꾸는지 다룬 «Цифра в деле» 시즌 2입니다.",
    role: "아트 디렉션 · 촬영 스타일 · 그래픽 시스템 · 프로모션",
    output: "영상 시리즈 시즌 · 프로모션 자료 · 웹페이지",
    link: 'https://sber.pro/special/tsifra-v-dele-2-sezon/',
    gallery: ['page-tsifra-s2.webp'],
    story: [
      ["01 / 과제", "새 시즌에 맞게 포맷을 발전.", "시즌 2는 AI로 주제를 옮기면서 시리즈다움을 유지한 새 룩이 필요했습니다."],
      ["02 / 접근", "시스템은 유지, 룩은 새롭게.", "촬영 스타일, 그래픽 시스템, 프로모션 자료를 촬영장부터 웹페이지까지 아트 디렉팅했습니다."],
      ["03 / 결과", "자기만의 정체성을 가진 시즌.", "두 시즌이 하나의 시스템을 공유하면서 각자의 개성을 가집니다."]
    ]
  },
  tsifra: {
    eyebrow: "SBERPRO / VIDEO SERIES · 2 SEASONS",
    intro: "기술과 AI가 대기업을 어떻게 바꾸는지 다룬 SberPro의 2개 시즌 영상 시리즈입니다. 스튜디오 세트부터 웹사이트까지 전 과정을 아트 디렉팅했습니다.",
    role: "아트 디렉션 · 스튜디오 세트·조명 · 의상·소품 · 촬영 계획·스토리보드 · 현장 디렉션 · 영상 그래픽 · 오프닝 · 웹",
    output: "시즌 2개 · 스튜디오 세트 · 오프닝 · 전 에피소드 그래픽 · 랜딩페이지 · 공지 배너",
    blocks: [{ layout: "full", images: ["tsifra-prep-board.webp"], caption: "준비: 화면 위에 유리 패널과 조명 위치를 표시하고, 조명 각도·조명 스타일·화면 구성·컬러 팔레트·출연자 의상·소품까지 촬영 전에 모두 정했습니다." }, { layout: "full", images: ["tsifra-set-check.webp"], caption: "출연자가 오기 전, 촬영팀과 함께 세트를 점검하는 모습." }, { layout: "full", images: ["tsifra-shot-sketches.webp"], caption: "촬영 계획: 토론과 케이스 인터뷰 포맷의 모든 카메라 앵글을 스케치하고, 실제 촬영 화면과 나란히 놓았습니다." }, { layout: "full", images: ["tsifra-on-set.webp"], caption: "촬영 현장: 메이크업, 멀티캠, 카메라 모니터, 촬영팀." }, { layout: "full", images: ["tsifra-titles.webp"], caption: "출연자 자막: 화면을 가리지 않는 반투명 유리 플레이트." }, { layout: "full", images: ["tsifra-graphics-before-after.webp"], caption: "그래픽 적용 전 → 후: 용어 설명과 데이터를 같은 유리 스타일로 화자 옆에 배치했습니다." }, { layout: "full", images: ["tsifra-opening-s1.webp"], caption: "시즌 1 오프닝 스토리보드: SberPro 로고에서 플레이어 인터페이스를 거쳐 시리즈 타이틀까지." }, { layout: "full", images: ["tsifra-opening-s2.webp"], caption: "시즌 2 오프닝: 같은 팔레트를 더 깊고 어둡게 확장했습니다." }, { layout: "half", images: ["tsifra-site-s2.webp", "tsifra-site-episodes.webp"], caption: "실제 페이지: 시즌 2 랜딩과 에피소드 목록이 스튜디오의 룩을 웹으로 이어갑니다." }],
    gallery: ['tsifra-prep-board.webp', 'tsifra-set-check.webp', 'tsifra-shot-sketches.webp', 'tsifra-on-set.webp', 'tsifra-titles.webp', 'tsifra-graphics-before-after.webp', 'tsifra-opening-s1.webp', 'tsifra-opening-s2.webp', 'tsifra-site-s2.webp', 'tsifra-site-episodes.webp'],
    details: [],
    links: [{ label: '시즌 1 ↗', href: 'https://sber.pro/special/tsifra-v-dele-episode-1/' }, { label: '시즌 2 ↗', href: 'https://sber.pro/special/tsifra-v-dele-2-sezon/' }],
    story: [
      ["01 / 세트", "스튜디오부터 디자인.", "조명 라인, 컬러 팔레트, 테이블과 소품까지 스튜디오 콘셉트를 만들어 누가 출연하든 시리즈의 모든 장면이 같은 룩을 갖도록 했습니다."],
      ["02 / 촬영·그래픽", "촬영 디렉션과 그래픽 디자인", "현장에서 구도와 조명을 관리하고, 오프닝 스토리보드와 두 시즌의 모든 화면 그래픽(출연자 자막, 숫자, 데이터 차트, 전환)을 디자인했습니다."],
      ["03 / 웹", "웹까지 하나로.", "두 시즌의 랜딩페이지, 에피소드 공지, 배너가 같은 비주얼 시스템을 이어가 촬영, 모션, 웹이 하나의 브랜드 경험으로 이어집니다."]
    ]
  }
};

const caseStudies = document.documentElement.lang === 'ko' ? caseStudiesKo : caseStudiesEn;

// Top of every open case: result / scale (only facts confirmed in the source material)
const caseScale = document.documentElement.lang === 'ko' ? {
  "cdto": "공개된 리서치 사이트(데스크톱·모바일). SberPro 웹페이지·랜딩 100개 이상, 고유 디자인 약 40개 중 하나입니다.",
  "protech": "공개된 행사 사이트(데스크톱·모바일). 콘퍼런스 생중계 시청자는 약 7,000명이었습니다.",
  "presentation": "전략, 리서치, 지표, 미디어 자료에 함께 쓰는 하나의 슬라이드 체계. 다크·라이트 버전.",
  "genai": "공개된 B2B 랜딩페이지(데스크톱·모바일).",
  "sustainability": "공개된 제품 사이트. 다섯 개 모듈을 하나의 시스템으로 구성.",
  "special-covers": "sber.pro 스페셜 프로젝트 카탈로그 전체에 적용된 하나의 룩.",
  "zaimi-slot": "팟캐스트가 AKMR 2025 B2B 팟캐스트 부문에서 수상했습니다.",
  "editorial": "sber.pro에 공개된 스페셜 프로젝트 5종.",
  "tsifra-sites": "공개된 시즌 사이트 2종.",
  "succession": "공개된 롱리드(데스크톱·모바일).",
  "video-system": "내부 팀 6명과 외부 제작사가 함께 쓰는 제작 기준.",
  "telegram-guide": "여러 제작자가 운영하는 채널을 위한 하나의 가이드.",
  "ai-photo-guide": "내부 팀과 외부 파트너가 함께 사용.",
  "photo-guide": "에디터와 디자이너가 함께 쓰는 선택 기준.",
  "forum": "약 6개월, 여러 도시. 무대·방송·온라인까지.",
  "law-115": "하나의 비주얼 언어로 완성한 9편.",
  "tsifra": "스튜디오 세트부터 웹사이트까지, 2개 시즌.",
  "credit-card": "완성된 영상. Behance 조회수 5K+, 좋아요 320+.",
  "treasury": "완성된 영상. Behance 조회수 7K+, 좋아요 850.",
  "spasibo": "완성된 영상. Behance 조회수 9.8K, 좋아요 1,000+.",
  "anu-day1": "판매 중인 자체 제품. 4개월 만에 팔로워 1.6만 명.",
  "korea-ai-photo": "클라이언트 의뢰가 아닌 자체 콘셉트.",
  "concept-product": "클라이언트 의뢰가 아닌 자체 콘셉트. 프레임 12장.",
  "handoff": "클라이언트 의뢰가 아닌 독립 콘셉트. 네 가지 포맷, 하나의 캠페인."
} : {
  "cdto": "Live research site, desktop and mobile. One of 100+ SberPro pages and landings, about 40 of them original designs.",
  "protech": "Live event site, desktop and mobile. The conference itself drew about 7,000 livestream viewers.",
  "presentation": "One slide system reused for strategy, research, metrics and media decks, in dark and light versions.",
  "genai": "Live B2B landing page, desktop and mobile.",
  "sustainability": "Live product site: five modules in one system.",
  "special-covers": "One look across the whole special-projects catalogue, live on sber.pro.",
  "zaimi-slot": "The podcast won the AKMR 2025 award in the B2B podcasts category.",
  "editorial": "Five special projects live on sber.pro.",
  "tsifra-sites": "Two season sites, live.",
  "succession": "Live long read, desktop and mobile.",
  "video-system": "Shared standard for a six-person in-house team and external productions.",
  "telegram-guide": "One guide for a channel made by many people.",
  "ai-photo-guide": "Used by the in-house team and external partners.",
  "photo-guide": "Shared criteria for editors and designers.",
  "forum": "Several cities, on stage, on air and online, over about six months.",
  "law-115": "Nine finished episodes in one visual language.",
  "tsifra": "Two seasons, from the studio set to the website.",
  "credit-card": "Finished film. 5K+ views and 320+ appreciations on Behance.",
  "treasury": "Finished film. 7K+ views and 850 appreciations on Behance.",
  "spasibo": "Finished film. 9.8K views and 1,000+ appreciations on Behance.",
  "anu-day1": "My own product, on sale. 16K followers in 4 months.",
  "korea-ai-photo": "Self-initiated concept, not client work.",
  "concept-product": "Self-initiated concept, not client work. 12 frames.",
  "handoff": "Independent concept, not client work. Four formats, one campaign."
};
// Task line for cases whose story does not start with the brief
const caseTask = document.documentElement.lang === 'ko' ? {
  "credit-card": "SberBusiness 신용카드를 위한 3D 프로모션 영상. 기존 프로젝트를 처음부터 다시 만들어야 했습니다.",
  "treasury": "복잡한 금융 서비스를 설명하는 프로모션 영상.",
  "spasibo": "브랜드 스타일을 지키는 SberBusiness Spasibo 프로모션 영상.",
  "tsifra": "대기업의 기술 활용을 다루는 2개 시즌 영상 시리즈. 스튜디오부터 웹까지 하나의 룩이 필요했습니다.",
  "korea-ai-photo": "한국 시장을 위한 AI 비즈니스 사진을 실제 촬영처럼 디렉팅하기.",
  "concept-product": "프레임마다 하나의 캠페인 메시지에서 출발하는 제품 이미지 만들기."
} : {
  "credit-card": "A 3D promo film for the SberBusiness credit card. The project had to be rebuilt from scratch.",
  "treasury": "A promo film that explains a complex financial service.",
  "spasibo": "A promo film for SberBusiness Spasibo that stays true to the brand style.",
  "tsifra": "A two-season video series on technology in big business, with one look from the studio to the web.",
  "korea-ai-photo": "Direct AI business photography for the Korean market with the same care as a real shoot.",
  "concept-product": "Show product imagery where every frame starts from one campaign idea."
};

const behindCase = [document.querySelector('.stage'), document.querySelector('.categories__feed'), document.querySelector('.project-index'), document.querySelector('.about')].filter(Boolean);
function setBehindInert(on) { behindCase.forEach((node) => node.toggleAttribute('inert', on)); }

function openProjectCase(card) {
  setTimeout(() => { try { if (card.dataset.case) history.replaceState(null, '', '#' + card.dataset.case); } catch (e) {} }, 0);
  if (!casePanel || !categoriesSection) return;
  const title = (card.querySelector('h3')?.firstChild?.textContent || 'PROJECT').trim();
  const image = card.querySelector('img');
  const data = caseStudies[card.dataset.case];
  if (!data) return;

  projectCards.forEach((item) => {
    const selected = item === card;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-expanded', String(selected));
  });

  casePanelEyebrow.textContent = data.eyebrow;
  casePanelTitle.textContent = title;
  casePanelIntro.textContent = data.intro;
  casePanelRole.textContent = data.role;
  casePanelOutput.textContent = data.output;
  const ownTask = caseTask[card.dataset.case];
  if (casePanelTask) casePanelTask.textContent = ownTask || data.story[0][2];
  if (casePanelScale) {
    casePanelScale.textContent = caseScale[card.dataset.case] || data.story[2][1];
  }
  // the brief already stands at the top as the task, so it is not repeated below
  casePanelStory[0].hidden = !ownTask;
  casePanelStory[0].parentElement.classList.toggle('is-two', !ownTask);
  caseMailLinks.forEach((link) => {
    link.href = 'mailto:kyzia0002@gmail.com?subject=' + encodeURIComponent(link.dataset.subject + ': ' + title);
  });
  const cardVideo = card.querySelector('video');
  casePanelVisual?.querySelector('video')?.remove();
  const ownWorkOnly = !!(data.blocks && data.blocks.length);
  if (casePanelVisual) casePanelVisual.style.display = ownWorkOnly ? 'none' : '';
  if (ownWorkOnly) {
    casePanelImage.hidden = true;
  } else if (cardVideo) {
    const panelVideo = document.createElement('video');
    Object.assign(panelVideo, { src: cardVideo.currentSrc || cardVideo.src, poster: cardVideo.poster || cardVideo.dataset.poster, muted: true, loop: true, autoplay: true, playsInline: true });
    casePanelImage.hidden = true;
    casePanelVisual.append(panelVideo);
    panelVideo.play().catch(() => {});
  } else {
    casePanelImage.hidden = false;
    casePanelImage.src = image.getAttribute('src') ? image.src : image.currentSrc;
    casePanelImage.alt = image.alt || title;
  }
  data.story.forEach((part, index) => {
    const section = casePanelStory[index];
    section.querySelector('span').textContent = caseTask[card.dataset.case] ? part[0] : part[0].replace(/^0\d/, '0' + index);
    section.querySelector('h3').textContent = part[1];
    section.querySelector('p').textContent = part[2];
  });

  if (casePanelGallery) {
    const shots = data.blocks && data.blocks.length ? [] : (data.gallery || []);
    casePanelGallery.replaceChildren(...shots.map((file) => {
      const img = new Image();
      img.src = assetBase + file;
      img.alt = '';
      img.loading = 'lazy';
      return img;
    }));
    casePanelGallery.hidden = shots.length === 0 || Boolean(data.blocks && data.blocks.length);
    casePanelGallery.classList.toggle('is-grid', Boolean(data.galleryGrid));
  }

  const feed = document.querySelector('.case-panel__feed');
  const blocks = data.blocks || [];
  if (feed) {
    feed.replaceChildren(...blocks.map((block, index) => {
      const figure = document.createElement('figure');
      figure.className = `case-block case-block--${block.layout}`;
      const media = document.createElement('div');
      media.className = 'case-block__media';
      block.images.forEach((file) => {
        if (/\.mp4$/.test(file)) {
          const v = document.createElement('video');
          v.src = assetBase + file; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true;
          v.setAttribute('playsinline', ''); v.preload = 'metadata';
          media.append(v);
          return;
        }
        const img = new Image();
        img.src = assetBase + file;
        img.alt = block.caption;
        img.loading = 'lazy';
        img.decoding = 'async';
        if (block.layout === 'full') {
          img.addEventListener('load', () => {
            if (img.naturalWidth < media.clientWidth * 0.85) media.classList.add('is-inset');
          }, { once: true });
        }
        media.append(img);
      });
      const caption = document.createElement('figcaption');
      const num = document.createElement('span');
      num.textContent = String(index + 1).padStart(2, '0');
      caption.append(num, document.createTextNode(block.caption));
      figure.append(media, caption);
      return figure;
    }));
    feed.hidden = blocks.length === 0;
  }
  if (blocks.length) {
    if (casePanelGallery) casePanelGallery.hidden = true;
    if (casePanelDetails) casePanelDetails.hidden = true;
  }

  if (casePanelDetails) {
    const crops = data.blocks && data.blocks.length ? [] : (data.details || []);
    casePanelDetails.querySelector('.case-panel__details-grid').replaceChildren(...crops.map((file) => {
      const img = new Image();
      img.src = assetBase + file;
      img.alt = '';
      img.loading = 'lazy';
      img.addEventListener('load', () => {
        if (img.naturalWidth / img.naturalHeight > 1.7) img.classList.add('is-wide');
      });
      return img;
    }));
    casePanelDetails.hidden = crops.length === 0 || Boolean(data.blocks && data.blocks.length);
  }

  document.querySelectorAll('.case-panel__link--extra').forEach((node) => node.remove());
  const viewLabel = casePanelLink.dataset.label || (casePanelLink.dataset.label = casePanelLink.textContent);
  casePanelLink.textContent = viewLabel;
  if (data.links && data.links.length) {
    casePanelLink.href = data.links[0].href;
    casePanelLink.textContent = data.links[0].label;
    casePanelLink.hidden = false;
    let anchor = casePanelLink;
    data.links.slice(1).forEach((item) => {
      const extra = casePanelLink.cloneNode(false);
      extra.classList.add('case-panel__link--extra');
      extra.href = item.href;
      extra.textContent = item.label;
      anchor.after(extra);
      anchor = extra;
    });
  } else if (data.link) {
    casePanelLink.href = data.link;
    casePanelLink.hidden = false;
  } else {
    casePanelLink.removeAttribute('href');
    casePanelLink.hidden = true;
  }

  lastCaseCard = card;
  document.dispatchEvent(new CustomEvent('case:open', { detail: card }));
  categoriesSection.classList.add('is-case-open');
  root.classList.add('case-open');
  casePanel.classList.add('is-open');
  casePanel.setAttribute('aria-hidden', 'false');
  casePanel.removeAttribute('inert');
  setBehindInert(true);
  casePanelScroll.scrollTop = 0;
  if (card.dataset.block) {
    const target = casePanel.querySelectorAll('.case-block')[Number(card.dataset.block)];
    if (target) window.setTimeout(() => { casePanelScroll.scrollTop = target.offsetTop - 24; }, 460);
  }
  playSoftKnock(88, 0.08);
  window.setTimeout(() => casePanelClose?.focus(), 420);
}

function closeProjectCase({ restoreFocus = true } = {}) {
  if (!casePanel || !categoriesSection) return;
  try { if (location.hash.length > 1) history.replaceState(null, '', location.pathname); } catch (e) {}
  categoriesSection.classList.remove('is-case-open');
  root.classList.remove('case-open');
  casePanel.classList.remove('is-open');
  casePanel.setAttribute('aria-hidden', 'true');
  casePanel.setAttribute('inert', '');
  setBehindInert(false);
  projectCards.forEach((card) => {
    card.classList.remove('is-selected');
    card.setAttribute('aria-expanded', 'false');
  });
  playSoftKnock(72, 0.065);
  if (restoreFocus) window.setTimeout(() => lastCaseCard?.focus(), 300);
}

projectCards.forEach((card) => {
  card.setAttribute('role', 'button');
  card.setAttribute('aria-controls', 'case-panel');
  card.setAttribute('aria-expanded', 'false');
  card.addEventListener('click', () => openProjectCase(card));
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openProjectCase(card);
  });
});

casePanelClose?.addEventListener('click', () => closeProjectCase());
document.addEventListener('click', (event) => {
  if (!casePanel?.classList.contains('is-open')) return;
  if (event.target.closest('.project-card[data-case]')) return;
  if (event.target.closest('a[href], button, .case-panel__contact, .case-panel__meta')) return;
  if (String(window.getSelection?.() || '').length) return;
  closeProjectCase({ restoreFocus: false });
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && casePanel?.classList.contains('is-open')) closeProjectCase();
});

projectIndexLinks.forEach((link, index) => {
  const frequency = knockFrequencies[index % knockFrequencies.length];
  link.addEventListener('pointerenter', () => playSoftKnock(frequency, 0.07));
  link.addEventListener('pointerdown', () => playSoftKnock(frequency * 0.9, 0.085));
  link.addEventListener('focus', () => playSoftKnock(frequency, 0.07));
});

contactLinks.forEach((link, index) => {
  const frequency = 104 + index * 11;
  link.addEventListener('pointerenter', () => playSoftKnock(frequency, 0.052));
  link.addEventListener('pointerdown', () => playSoftKnock(frequency * 0.9, 0.07));
  link.addEventListener('focus', () => playSoftKnock(frequency, 0.052));
});

function activateProjectIndex(panel) {
  const id = panel.id;
  projectIndexLinks.forEach((link) => {
    link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
  });
  if (projectIndexCount) {
    const value = panel.dataset.index || '01';
    const digit = projectIndexCount.querySelector('[data-count]');
    if (digit && digit.textContent !== value) {
      digit.textContent = value;
      digit.classList.remove('is-rolling');
      void digit.offsetWidth;
      digit.classList.add('is-rolling');
    }
  }
  document.dispatchEvent(new CustomEvent('index:section', { detail: panel }));
}

if ('IntersectionObserver' in window) {
  root.classList.add('has-observer');
  const panelObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.18 });

  categoryPanels.forEach((panel) => panelObserver.observe(panel));

  const indexObserver = new IntersectionObserver((entries) => {
    const activeEntry = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top))[0];
    if (activeEntry) activateProjectIndex(activeEntry.target);
  }, { threshold: 0, rootMargin: '-16% 0px -68% 0px' });

  categoryPanels.forEach((panel) => indexObserver.observe(panel));
} else if (categoryPanels[0]) {
  activateProjectIndex(categoryPanels[0]);
}

stage.addEventListener('pointermove', (event) => {
  const x = (event.clientX / window.innerWidth - 0.5) * -18;
  const y = (event.clientY / window.innerHeight - 0.5) * -14;
  root.style.setProperty('--cursor-x', `${x}px`);
  root.style.setProperty('--cursor-y', `${y}px`);
});

stage.addEventListener('pointerleave', () => {
  root.style.setProperty('--cursor-x', '0px');
  root.style.setProperty('--cursor-y', '0px');
});

document.addEventListener('visibilitychange', () => {
  if (!audioContext) return;
  if (document.hidden && audioContext.state === 'running') {
    audioContext.suspend();
  } else if (!document.hidden && soundOn && soundReady && audioContext.state === 'suspended') {
    audioContext.resume();
  }
});

window.addEventListener('pagehide', () => {
  if (audioContext && audioContext.state !== 'closed') audioContext.close();
});

const cardVideos = [...document.querySelectorAll('.project-card video')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const showPoster = (video) => { if (!video.poster && video.dataset.poster) video.poster = video.dataset.poster; };
if ('IntersectionObserver' in window) {
  const posterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      showPoster(entry.target);
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '900px 0px' });
  cardVideos.forEach((video) => posterObserver.observe(video));
} else {
  cardVideos.forEach(showPoster);
}
if ('IntersectionObserver' in window && cardVideos.length && !reduceMotion) {
  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.play().catch(() => {});
      else entry.target.pause();
    });
  }, { threshold: 0.2, rootMargin: '200px 0px' });
  cardVideos.forEach((video) => videoObserver.observe(video));
}

/* About: pinned scroll scene. Raw content -> visual system -> system in use. */
(() => {
  const intro = document.querySelector('[data-system]');
  if (!intro) return;
  const stage = intro.querySelector('.sys');
  const gridBox = intro.querySelector('.sys__grid');
  const words = [...intro.querySelectorAll('h2 em[data-step]')];
  const steps = [...intro.querySelectorAll('.about__steps li')];
  const ko = document.documentElement.lang === 'ko';
  const docs = ko ? [
    ['법률', '115-FZ: 계좌 차단 위험과 피하는 법'],
    ['리서치', 'CDTO의 역할: SberPro × TAdviser 연구'],
    ['데이터', '모델링과 AI가 바꾸는 전략 기획'],
    ['인터뷰', '창업자와 후계자가 말하는 가업 승계'],
    ['금융', '명의 계좌와 수익자, 쉽게 설명'],
    ['AI', 'AI가 기업 안에 만드는 새로운 직무']
  ] : [
    ['LAW', '115-FZ: blocking risks and how to avoid them'],
    ['RESEARCH', 'The CDTO role: a SberPro × TAdviser study'],
    ['DATA', 'How modeling and AI change strategic planning'],
    ['INTERVIEW', 'Founders and heirs on passing a business on'],
    ['FINANCE', 'Nominee accounts and beneficiaries, explained'],
    ['AI', 'New roles AI creates inside companies']
  ];
  const raw = ['hero-web-business-architecture', 'hero-motion-115', 'hero-web-cdto', 'hero-guide-telegram', 'hero-web-succession', 'hero-presentation-strategy'];
  const covers = ['forum', 'architecture', 'cdto', 'law-115', 'telegram-guide', 'live-growth', 'video-system', 'live-tsifra-s2', 'ai-photo-guide', 'succession', 'live-human-ai', 'presentation'];
  const tags = ko
    ? ['그리드', '타이포', '컬러', '3D', '빛', '레이아웃', '모션', '아이콘', '사진', '데이터', '규칙', '톤']
    : ['GRID', 'TYPE', 'COLOR', '3D', 'LIGHT', 'LAYOUT', 'MOTION', 'ICONS', 'PHOTO', 'DATA', 'RULES', 'TONE'];
  // scattered "raw content" positions: centre x, centre y (fractions of the stage), rotation, scale
  const chaos = [
    [.08, .14, -9, .78], [.36, -.06, 6, .72], [.63, .2, -4, .86], [.9, .04, 11, .7],
    [.2, .56, 7, .8], [.47, .46, -12, .68], [.74, .62, 5, .9], [.94, .44, -7, .66],
    [.04, .96, -5, .72], [.33, .93, 10, .76], [.6, 1.02, -8, .66], [.88, .95, 4, .8]
  ];
  const isText = (i) => [1, 3, 4, 6, 9, 11].includes(i);

  const tiles = [];
  let docIndex = 0;
  let rawIndex = 0;
  for (let i = 0; i < 12; i += 1) {
    const tile = document.createElement('div');
    tile.className = 'sys__tile';
    if (isText(i)) {
      const [label, text] = docs[docIndex++];
      tile.innerHTML = `<div class="sys__doc"><b>${label}</b><span>${text}</span></div>`;
    } else {
      const img = document.createElement('img');
      img.alt = '';
      img.decoding = 'async';
      img.dataset.src = `${assetBase}${raw[rawIndex++]}.webp`;
      tile.append(img);
    }
    const cover = document.createElement('img');
    cover.className = 'sys__cover';
    cover.alt = '';
    cover.decoding = 'async';
    cover.dataset.src = `${assetBase}cover-${covers[i]}-720.webp`;
    const tag = document.createElement('span');
    tag.className = 'sys__tag';
    tag.textContent = tags[i];
    tile.append(cover, tag);
    stage.append(tile);
    tiles.push(tile);
  }

  // grid lines: drawn during the "system" act
  const lines = [];
  const addLine = (vertical) => {
    const line = document.createElement('i');
    gridBox.append(line);
    lines.push({ el: line, vertical });
  };
  for (let k = 0; k < 9; k += 1) addLine(k < 5);

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const span = (p, a, b) => ease(clamp((p - a) / (b - a)));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 0; let H = 0; let cols = 4; let rows = 3; let cw = 0; let ch = 0; let gap = 8;
  const layout = () => {
    W = stage.clientWidth;
    cols = window.innerWidth <= 900 ? 3 : 4;
    rows = 12 / cols;
    gap = W < 500 ? 6 : 10;
    cw = (W - gap * (cols - 1)) / cols;
    ch = cw * 9 / 16;
    H = ch * rows + gap * (rows - 1);
    stage.style.aspectRatio = 'auto';
    stage.style.height = `${H}px`;
    tiles.forEach((t) => { t.style.width = `${cw}px`; t.style.height = `${ch}px`; });
    // vertical lines at column edges, horizontal at row edges
    const vx = []; for (let c = 0; c <= cols; c += 1) vx.push(c * (cw + gap) - (c ? gap / 2 : 0) - (c === cols ? gap / 2 : 0));
    const hy = []; for (let r = 0; r <= rows; r += 1) hy.push(r * (ch + gap) - (r ? gap / 2 : 0) - (r === rows ? gap / 2 : 0));
    let vi = 0; let hi = 0;
    lines.forEach((l) => {
      if (l.vertical) {
        const x = vx[vi++];
        if (x === undefined) { l.el.style.display = 'none'; return; }
        Object.assign(l.el.style, { display: '', left: `${x + 14}px`, top: '0px', width: '1px', height: `${H + 28}px` });
      } else {
        const y = hy[hi++];
        if (y === undefined) { l.el.style.display = 'none'; return; }
        Object.assign(l.el.style, { display: '', top: `${y + 14}px`, left: '0px', height: '1px', width: `${W + 28}px` });
      }
    });
  };

  let loaded = false;
  const loadImages = () => {
    if (loaded) return;
    loaded = true;
    stage.querySelectorAll('img[data-src]').forEach((img) => { img.src = img.dataset.src; });
  };

  let progress = reduce ? 1 : 0;
  const render = (time = 0) => {
    const p = progress;
    const enter = span(p, .03, .28);
    const assemble = span(p, .36, .62);
    const wobble = 1 - assemble;
    tiles.forEach((tile, i) => {
      const [cx0, cy0, cr, cs0] = chaos[i];
      // phones: keep the scatter tighter so it stays under the headline
      const cx = cols === 3 ? .12 + cx0 * .76 : cx0;
      const cy = cols === 3 ? .08 + cy0 * .84 : cy0;
      const cs = cols === 3 ? cs0 * .92 : cs0;
      const gx = (i % cols) * (cw + gap);
      const gy = Math.floor(i / cols) * (ch + gap);
      // chaos position (top-left), arriving from further out
      const spread = 1 + (1 - enter) * .5;
      const ox = (cx - .5) * W * spread + W / 2 - cw / 2;
      const oy = (cy - .5) * H * spread + H / 2 - ch / 2;
      const drift = reduce ? 0 : Math.sin(time / 900 + i * 1.7) * 5 * wobble;
      const x = ox + (gx - ox) * assemble + drift;
      const y = oy + (gy - oy) * assemble + Math.cos(time / 1100 + i) * 4 * wobble * (reduce ? 0 : 1);
      const r = cr * (1 - assemble) * (.6 + .4 * enter);
      const s = cs + (1 - cs) * assemble;
      tile.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg) scale(${s.toFixed(3)})`;
      tile.style.opacity = clamp(enter * 1.4 - i * .03).toFixed(3);
      tile.classList.toggle('is-tagged', p > .5 + i * .012 && p < .92);
      tile.classList.toggle('is-used', p > .7 + i * .018);
    });
    const draw = span(p, .44, .64);
    const fade = 1 - span(p, .8, .96) * .7;
    lines.forEach((l, k) => {
      const d = clamp(draw * 1.3 - k * .04);
      l.el.style.transform = l.vertical ? `scaleY(${d})` : `scaleX(${d})`;
      l.el.style.opacity = (d > 0 ? fade : 0).toFixed(3);
    });
    const fills = [span(p, .04, .3), span(p, .36, .62), span(p, .68, .9)];
    words.forEach((w) => {
      const f = fills[Number(w.dataset.step) - 1];
      w.style.setProperty('--fill', f.toFixed(3));
      w.classList.toggle('is-on', f > .05);
    });
    const current = p < .33 ? 1 : p < .65 ? 2 : 3;
    steps.forEach((li) => li.classList.toggle('is-on', Number(li.dataset.step) <= current && p > .02));
    stage.classList.toggle('is-final', p > .86);
  };

  const measure = () => {
    if (reduce) return;
    const rect = intro.getBoundingClientRect();
    const total = rect.height - window.innerHeight;
    progress = total > 0 ? clamp(-rect.top / total) : 1;
  };

  let running = false;
  let raf = 0;
  const loop = (t) => { measure(); render(t); if (running) raf = requestAnimationFrame(loop); };

  layout();
  render();
  window.addEventListener('resize', () => { layout(); measure(); render(); });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) loadImages(); });
    }, { rootMargin: '1200px 0px' }).observe(intro);
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !running && !reduce) { running = true; raf = requestAnimationFrame(loop); }
        if (!entry.isIntersecting) { running = false; cancelAnimationFrame(raf); }
      });
    }).observe(intro);
  } else {
    loadImages();
    progress = 1;
    render();
  }
})();


/* Living index: section progress, minimap of the active section, card in view */
(() => {
  const aside = document.querySelector('.project-index');
  const map = aside && aside.querySelector('.project-index__map');
  if (!map || !categoryPanels.length) return;
  const thumbsBox = map.querySelector('.project-index__thumbs');
  const posEl = map.querySelector('[data-map-pos]');
  const titleEl = map.querySelector('[data-map-title]');
  const tagsEl = map.querySelector('[data-map-tags]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');

  const bars = projectIndexLinks.map((link) => {
    const bar = document.createElement('i');
    bar.className = 'project-index__bar';
    link.append(bar);
    return bar;
  });

  const sections = categoryPanels.map((panel) => {
    const cards = [...panel.querySelectorAll('.project-card')].map((card) => {
      const media = card.querySelector('img, video');
      const file = (media && (media.tagName === 'VIDEO' ? media.dataset.poster : media.getAttribute('src'))) || '';
      const title = card.querySelector('h3');
      const tags = card.querySelector('.project-card__meta p, p');
      return {
        card,
        thumb: file.replace(/assets\/([^/]+)$/, 'assets/thumbs/$1'),
        title: title ? title.firstChild.textContent.trim() : '',
        tags: tags ? [...tags.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim() : ''
      };
    });
    return { panel, cards };
  });

  let current = null;
  let currentCard = null;
  let lockUntil = 0;

  const setNow = (item, index, total) => {
    posEl.textContent = `${pad(index + 1)} / ${pad(total)}`;
    map.classList.remove('is-swap');
    void map.offsetWidth;
    titleEl.textContent = item ? item.title : '';
    tagsEl.textContent = item ? item.tags : '';
    map.classList.add('is-swap');
  };

  const highlight = (card) => {
    if (!current || card === currentCard) return;
    currentCard = card;
    const index = current.cards.findIndex((c) => c.card === card);
    [...thumbsBox.children].forEach((t, i) => t.classList.toggle('is-current', i === index));
    if (index >= 0) setNow(current.cards[index], index, current.cards.length);
  };

  const showSection = (panel) => {
    const section = sections.find((s) => s.panel === panel);
    if (!section || section === current) return;
    current = section;
    currentCard = null;
    thumbsBox.classList.toggle('is-dense', section.cards.length > 9);
    thumbsBox.replaceChildren(...section.cards.map((item, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.tabIndex = -1;
      button.className = 'project-index__thumb';
      button.style.setProperty('--i', i);
      const img = document.createElement('img');
      img.alt = '';
      img.decoding = 'async';
      img.loading = 'lazy';
      img.src = item.thumb;
      button.append(img);
      button.addEventListener('pointerenter', () => {
        item.card.classList.add('is-pinged');
        if (typeof playSoftKnock === 'function') playSoftKnock(150 + i * 9, 0.04);
      });
      button.addEventListener('pointerleave', () => item.card.classList.remove('is-pinged'));
      button.addEventListener('click', () => {
        item.card.classList.remove('is-pinged');
        highlight(item.card);
        lockUntil = Date.now() + 1200;
        item.card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      });
      return button;
    }));
    map.classList.remove('is-enter');
    void map.offsetWidth;
    map.classList.add('is-enter');
    const first = section.cards[0];
    if (first) highlight(first.card);
  };

  document.addEventListener('index:section', (event) => showSection(event.detail));
  showSection(categoryPanels[0]);

  // which card is in view: rows pass the middle of the screen, cards light up left to right
  const pickCard = () => {
    if (!current || Date.now() < lockUntil) return;
    const mid = window.innerHeight * 0.5;
    const rows = [];
    current.cards.forEach((c) => {
      const r = c.card.getBoundingClientRect();
      if (!r.height) return;
      let row = rows.find((x) => Math.abs(x.top - r.top) < 4);
      if (!row) { row = { top: r.top, bottom: r.bottom, cards: [] }; rows.push(row); }
      row.bottom = Math.max(row.bottom, r.bottom);
      row.cards.push({ c, left: r.left });
    });
    if (!rows.length) return;
    rows.sort((x, y) => x.top - y.top);
    let row = rows.find((x) => mid >= x.top && mid < x.bottom + 8);
    if (!row) row = mid < rows[0].top ? rows[0] : rows[rows.length - 1];
    row.cards.sort((x, y) => x.left - y.left);
    const t = Math.min(0.999, Math.max(0, (mid - row.top) / Math.max(1, row.bottom - row.top + 8)));
    highlight(row.cards[Math.floor(t * row.cards.length)].c.card);
  };

  // reading progress through each section
  let ticking = false;
  const progress = () => {
    ticking = false;
    const mid = window.innerHeight * 0.5;
    categoryPanels.forEach((panel, i) => {
      const r = panel.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      if (bars[i]) {
        bars[i].style.transform = `scaleX(${p.toFixed(3)})`;
        bars[i].classList.toggle('is-done', p >= 1);
      }
    });
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { progress(); pickCard(); }); }
  }, { passive: true });
  progress();
  pickCard();
})();


/* Works rail: all projects beside an open case, jump without closing */
(() => {
  if (!projectCards.length || !casePanel) return;
  const rail = document.createElement('nav');
  rail.className = 'case-rail';
  rail.setAttribute('aria-label', 'All work');
  const head = document.createElement('p');
  head.className = 'case-rail__head';
  head.textContent = document.documentElement.lang === 'ko' ? '전체 작업' : 'ALL WORK';
  rail.append(head);
  const items = [];
  categoryPanels.forEach((panel) => {
    if (panel.id === 'category-key') return;
    const cards = [...panel.querySelectorAll('.project-card[data-case]')];
    if (!cards.length) return;
    const group = document.createElement('div');
    group.className = 'case-rail__group';
    const label = document.createElement('span');
    label.className = 'case-rail__label';
    label.textContent = `${panel.dataset.index || ''}  ${panel.dataset.title || ''}`.trim();
    const list = document.createElement('div');
    list.className = 'case-rail__list';
    cards.forEach((card) => {
      const media = card.querySelector('img, video');
      const file = (media && (media.tagName === 'VIDEO' ? media.dataset.poster : media.getAttribute('src'))) || '';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'case-rail__item';
      const img = document.createElement('img');
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.src = file.replace(/assets\/([^/]+)$/, 'assets/thumbs/$1');
      const name = document.createElement('span');
      name.textContent = (card.querySelector('h3')?.firstChild?.textContent || '').trim();
      button.append(img, name);
      button.addEventListener('pointerenter', () => { if (typeof playSoftKnock === 'function') playSoftKnock(170, 0.035); });
      button.addEventListener('click', () => {
        openProjectCase(card);
        card.scrollIntoView({ behavior: 'auto', block: 'center' });
      });
      list.append(button);
      items.push({ card, button });
    });
    group.append(label, list);
    rail.append(group);
  });
  document.body.append(rail);
  document.addEventListener('case:open', (event) => {
    items.forEach(({ card, button }) => {
      const on = card.dataset.case === event.detail.dataset.case;
      button.classList.toggle('is-current', on);
      if (on) button.scrollIntoView({ block: 'nearest' });
    });
  });
})();

// Deep links: #tsifra, #law-115, #forum ... open that case directly
(function () {
  function go() {
    const id = decodeURIComponent(location.hash.slice(1)).replace(/^case-/, '');
    if (!id) return;
    const card = document.querySelector('.project-card[data-case="' + id.replace(/"/g, '') + '"]');
    if (card) openProjectCase(card);
  }
  window.addEventListener('load', () => setTimeout(go, 300));
  window.addEventListener('hashchange', go);
})();

// Hero tiles: jump to the project card in its section and spotlight it
(function () {
  document.querySelectorAll('.work[data-case]').forEach((work) => {
    const go = () => {
      const card = document.querySelector('.project-card[data-case="' + work.dataset.case + '"]');
      if (!card) return;
      card.click();
    };
    work.style.cursor = 'pointer';
    work.addEventListener('click', go);
    work.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
})();
