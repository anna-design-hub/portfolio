const root = document.documentElement;
const stage = document.querySelector('.stage');
const pageLoader = document.querySelector('.page-loader');
const soundButton = document.querySelector('.sound');
const soundLabel = document.querySelector('.sound__label');
const works = [...document.querySelectorAll('.work')];
const categoryLinks = [...document.querySelectorAll('[data-category]')];
const categoryPanels = [...document.querySelectorAll('.category-panel')];
const categoryWorks = [...document.querySelectorAll('.project-feature, .project-card')];
const projectCards = [...document.querySelectorAll('.project-card')];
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
const casePanelImage = document.querySelector('.case-panel__visual img');
const casePanelStory = [...document.querySelectorAll('.case-panel__story section')];
const casePanelLink = document.querySelector('.case-panel__link');

let audioContext;
let masterGain;
let soundOn = false; // sound design OFF by default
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
  if (!soundReady) {
    soundOn = true;
    soundButton.setAttribute('aria-pressed', 'true');
    soundButton.setAttribute('aria-label', 'Disable sound design');
    soundLabel.textContent = 'SOUND ON';
    const started = await startSound(true);
    if (started) window.setTimeout(() => playTone(262, 0.12, 0.035, 'sine'), 70);
    return;
  }

  soundOn = !soundOn;
  soundButton.setAttribute('aria-pressed', String(soundOn));
  soundButton.setAttribute('aria-label', soundOn ? 'Disable sound design' : 'Enable sound design');
  soundLabel.textContent = soundOn ? 'SOUND ON' : 'SOUND OFF';

  if (soundOn) {
    await startSound(false);
    playSoftKnock(86, 0.08);
    window.setTimeout(() => playTone(262, 0.12, 0.035, 'sine'), 70);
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

const caseStudies = {
  architecture: {
    eyebrow: 'SBERPRO / DIGITAL WEB',
    intro: 'A responsive digital experience on how modelling and AI are changing strategic planning.',
    role: 'Information design · Web design · AI visuals',
    output: 'Responsive landing page · Desktop and mobile layouts · AI visuals for the hero and key sections',
    story: [
      ['01 / BRIEF', 'Make abstract strategy easy to enter.', 'A dense, abstract subject about future business models needed a clear page structure and a strong visual entry point.'],
      ['02 / APPROACH', 'Build the narrative and the visual together.', 'I structured the content into one reading scenario, designed the responsive layouts and created the AI visuals for the first screen and key sections.'],
      ['03 / OUTPUT', 'A complete responsive web experience.', 'The final project combined structured long-form content, web layouts and a custom hero visual.']
    ]
  },
  cdto: {
    eyebrow: 'SBERPRO × TADVISER / DIGITAL WEB',
    intro: 'A web experience for a joint study on the role of the CDTO.',
    role: 'Content structure · Web design · AI hero visual',
    output: 'Research landing page · Responsive interface · Hero image',
    link: 'https://sber.pro/special/portret-cdto/',
    story: [
      ['01 / BRIEF', 'Turn research into a readable experience.', 'The joint SberPro and TAdviser study needed a digital structure that could hold expert material without feeling heavy.'],
      ['02 / APPROACH', 'Shape the hierarchy before styling.', 'I designed the content structure and interface and created the AI visual for the first screen.'],
      ['03 / OUTPUT', 'A launched research website.', 'The result is a responsive research experience with one clear editorial rhythm from the hero to the detailed content.']
    ]
  },
  succession: {
    eyebrow: 'SBERPRO / EDITORIAL WEB',
    intro: 'An editorial digital experience about business succession.',
    role: 'Content flow · Web design · Editorial layout',
    output: 'Responsive editorial pages · Supplied photography integration',
    story: [
      ['01 / BRIEF', 'Give a human story a clear digital rhythm.', 'The project needed to present business succession through long-form editorial content and photography.'],
      ['02 / APPROACH', 'Let real people and real numbers lead.', 'I structured the long read, designed the web layouts around photographs of the real founders and heirs, and connected their stories with data.'],
      ['03 / OUTPUT', 'A focused editorial web experience.', 'The final layouts connect narrative text and supplied imagery in a consistent responsive structure.']
    ]
  },
  'video-system': {
    eyebrow: 'SBERPRO / BRAND SYSTEM',
    intro: 'A content system that turns many video formats into one set of production principles, templates and references.',
    role: 'Art direction · Visual system design · Interactive guide · Team and partner leadership',
    output: '2023 · Approx. 6 months · Production system · Reusable assets · Filming, graphics and sound standards',
    story: [
      ['01 / CHALLENGE', 'Many makers, inconsistent interpretation.', 'Managers, designers, internal production and external partners interpreted intros, filming, subtitles, graphics and sound differently, so quality varied by project.'],
      ['02 / APPROACH', 'Build one browsable production system.', 'I consolidated the visual language, format-specific color, lighting, music and graphic standards, plus reusable assets from logos to a packshot.'],
      ['03 / RESULT', 'One shared standard for production.', 'One editor, two graphic designers, one motion designer, two managers and external production teams could work from the same standards.']
    ]
  },
  'telegram-guide': {
    eyebrow: 'SBERPRO / BRAND SYSTEM',
    intro: 'A reusable visual system for consistent Telegram content production.',
    role: 'Visual system design · Art direction · Documentation',
    output: 'Banner layouts · 3D object rules · Color, material and lighting principles',
    story: [
      ['01 / NEED', 'Make fast content feel like one brand.', 'Recurring channel content needed a system that could stay recognizable across changing topics and makers.'],
      ['02 / SYSTEM', 'Define the repeatable visual decisions.', 'I documented banner composition, 3D object use, color, material and lighting principles.'],
      ['03 / OUTPUT', 'A practical production guide.', 'The guide gives the team a reusable framework for producing new channel visuals consistently.']
    ]
  },
  'ai-photo-guide': {
    eyebrow: 'SBERPRO / BRAND SYSTEM',
    intro: 'A practical guide for generating consistent business photography with AI.',
    role: 'AI visual direction · Prompt system design · Image curation',
    output: 'Prompt structure · People, space, action and angle variations · Selection criteria',
    story: [
      ['01 / NEED', 'Move from random prompts to repeatable results.', 'The team needed a shared way to generate business imagery across different people, spaces, actions and camera angles.'],
      ['02 / SYSTEM', 'Document both generation and selection.', 'I structured prompt components, useful variations and review criteria for keeping the visual tone consistent.'],
      ['03 / OUTPUT', 'A reusable AI photography guide.', 'The final document connects prompt construction with clear curation standards for recurring production.']
    ]
  },
  'photo-guide': {
    eyebrow: 'SBERPRO / BRAND SYSTEM',
    intro: 'A framework for judging stock and AI imagery by light, color, people, spaces and real usage criteria.',
    role: 'Photo direction · Image curation · Documentation',
    output: 'Selection criteria · Style references · Stock and AI image checklist',
    story: [
      ['01 / NEED', 'Make image selection less subjective.', 'Teams needed a faster shared way to judge whether an image matched the desired quality and tone.'],
      ['02 / SYSTEM', 'Turn visual taste into explicit criteria.', 'I organized the guide around light, color, people, spaces, authenticity and practical usage.'],
      ['03 / OUTPUT', 'A clear photo selection standard.', 'The guide supports consistent decisions across both stock photography and AI-generated images.']
    ]
  },
  presentation: {
    eyebrow: 'PRESENTATION / BRAND SYSTEM',
    intro: 'A presentation framework for clear, repeatable business storytelling.',
    role: 'Information architecture · Presentation design · Visual hierarchy',
    output: 'Reusable slide templates · Layout rules · Narrative structure',
    story: [
      ['01 / NEED', 'Keep complex decks clear and consistent.', 'Business presentations needed a repeatable structure that could hold dense information without losing hierarchy.'],
      ['02 / SYSTEM', 'Design the rules behind the slides.', 'I organized page hierarchy, layout patterns and narrative flow into a reusable presentation framework.'],
      ['03 / OUTPUT', 'One adaptable presentation system.', 'The result is a set of templates and principles for building consistent decks across different topics.']
    ]
  },
  forum: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A unified visual system for a series of business forums held across multiple cities and channels.',
    role: 'Art direction · Event identity · Video production leadership · Team direction',
    output: 'Approx. 6 months · Multiple cities · Broadcast package · Print · Digital campaign',
    link: 'https://www.behance.net/gallery/180906977/Promo-for-live-event',
    story: [
      ['01 / CHALLENGE', 'One brand across cities and channels.', 'Connect a business forum running across several cities and channels into one distinctive brand experience.'],
      ['02 / APPROACH', 'Direct the system, not isolated assets.', 'I created the core visual language and 3D graphic principles, then expanded them across stage, broadcast, digital and print formats.'],
      ['03 / RESULT', 'A reusable event language.', 'A large multi-city identity worked consistently from promotion through the physical event and live broadcast.']
    ]
  },
  'credit-card': {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A 3D promotional video for the SberBusiness Credit Card.',
    role: 'Creative lead · Concept and visual direction',
    output: '3D promotional video · Campaign frames · 5K+ views and 320+ appreciations on Behance',
    link: 'https://www.behance.net/gallery/180911795/SberBusiness-Credit-Card',
    story: [
      ['01 / ROLE', 'Lead the visual direction.', 'I led the creative direction and visual decision-making for the project.'],
      ['02 / DIRECTION', 'Build the story around the product.', 'The motion language uses product-focused 3D imagery and a clear branded composition.'],
      ['03 / OUTPUT', 'A finished promotional video.', 'The case includes the final film and selected campaign frames.']
    ]
  },
  treasury: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A promotional video for SberTreasury.',
    role: 'Creative direction',
    output: 'Promotional video · Visual and motion direction · 7K+ views and 850 appreciations on Behance',
    link: 'https://www.behance.net/gallery/197925245/SberTreasury-promotional-video',
    story: [
      ['01 / ROLE', 'Set the creative direction.', 'I directed the visual approach for a promotional film about a complex financial service.'],
      ['02 / DIRECTION', 'Translate the service into motion.', 'The project uses a structured sequence of graphic scenes to keep the communication clear.'],
      ['03 / OUTPUT', 'A complete promotional film.', 'The Behance case presents the final motion work and its visual system.']
    ]
  },
  spasibo: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A branded motion project for Sber Business Spasibo.',
    role: 'Creative direction',
    output: 'Branded promotional video · Motion direction · 9.8K views and 1,000+ appreciations on Behance',
    link: 'https://www.behance.net/gallery/199125553/Sber-Business-Spasibo',
    story: [
      ['01 / ROLE', 'Direct the branded story.', 'I was responsible for the creative direction of the video project.'],
      ['02 / DIRECTION', 'Keep the message and motion aligned.', 'The visual language connects branded graphics with a concise promotional narrative.'],
      ['03 / OUTPUT', 'A finished motion case.', 'The Behance case presents the final video and selected frames.']
    ]
  },
  mortgage: {
    eyebrow: 'BEHANCE CASE / SBERBUSINESS',
    intro: 'A 3D promotional video for mortgage loans for organisations.',
    role: 'Client-side curation',
    output: '3D promotional video · Client-side creative review',
    link: 'https://www.behance.net/gallery/206036515/SBER-Mortgage-loans-for-organisations',
    story: [
      ['01 / ROLE', 'Curate from the client side.', 'I guided and reviewed the project as the client-side creative curator.'],
      ['02 / DIRECTION', 'Protect clarity and brand consistency.', 'The work focused on keeping the 3D narrative, branded assets and final finish coherent.'],
      ['03 / OUTPUT', 'A complete promotional video.', 'The Behance case presents the delivered motion project.']
    ]
  },
  'law-115': {
    eyebrow: 'SBERBUSINESS / 9-EPISODE SERIES',
    intro: 'A nine-part educational video series about 115-FZ.',
    role: 'Art direction · Production partner selection · On-set direction · Video graphic design',
    output: '9 videos · Concept · Storyboards · Filming · Graphics · Post-production',
    link: 'https://sberbusiness.live/spetsproekty/video-115-fz',
    story: [
      ['01 / CHALLENGE', 'Make a sensitive subject clear and trustworthy.', 'Turn complex financial regulation into a video series that a non-specialist audience could understand.'],
      ['02 / APPROACH', 'Direct the process end to end.', 'I selected the production partner, developed the concept and storyboards, art-directed the shoot, designed the video graphics and reviewed post-production.'],
      ['03 / RESULT', 'One coherent nine-episode series.', 'The finished series made a difficult subject easier to navigate through one consistent visual language.']
    ]
  }
};

function openProjectCase(card) {
  if (!casePanel || !categoriesSection) return;
  const title = card.querySelector('h3')?.textContent.trim() || 'PROJECT';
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
  casePanelImage.src = image.currentSrc || image.src;
  casePanelImage.alt = image.alt || title;
  data.story.forEach((part, index) => {
    const section = casePanelStory[index];
    section.querySelector('span').textContent = part[0];
    section.querySelector('h3').textContent = part[1];
    section.querySelector('p').textContent = part[2];
  });

  if (data.link) {
    casePanelLink.href = data.link;
    casePanelLink.hidden = false;
  } else {
    casePanelLink.removeAttribute('href');
    casePanelLink.hidden = true;
  }

  lastCaseCard = card;
  categoriesSection.classList.add('is-case-open');
  casePanel.classList.add('is-open');
  casePanel.setAttribute('aria-hidden', 'false');
  casePanel.removeAttribute('inert');
  casePanelScroll.scrollTop = 0;
  playSoftKnock(88, 0.08);
  window.setTimeout(() => casePanelClose?.focus(), 420);
}

function closeProjectCase({ restoreFocus = true } = {}) {
  if (!casePanel || !categoriesSection) return;
  categoriesSection.classList.remove('is-case-open');
  casePanel.classList.remove('is-open');
  casePanel.setAttribute('aria-hidden', 'true');
  casePanel.setAttribute('inert', '');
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
  if (projectIndexCount) projectIndexCount.textContent = `${panel.dataset.index || '01'} / 03`;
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
