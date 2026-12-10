import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
def rep(path, pairs):
    p = root / path; s = p.read_text(encoding='utf-8')
    for a, b in pairs:
        assert s.count(a) == 1, (path, a[:70], s.count(a))
        s = s.replace(a, b)
    p.write_text(s, encoding='utf-8')

rep('script.js', [
 ("intro: 'A responsive digital experience on how modelling and AI are changing strategic planning.'",
  "intro: 'A responsive web experience that turns abstract content on future business models and strategic planning into one clear reading path.'"),
 ("'I designed the content structure and interface and created the AI visual for the first screen.'",
  "'I restructured the study into a data-led long-page flow, set the information hierarchy, designed the interface and created the AI visual for the first screen.'"),
 ("designed the web layouts around photographs of the real founders and heirs, and connected their stories with data.",
  "designed the web layouts around photographs of the real people in the stories, and connected their stories with data."),
 ("eyebrow: 'SBERPRO / BRAND SYSTEM',\n    intro: 'A content system that turns",
  "eyebrow: 'SBER / PRODUCTION SYSTEM',\n    intro: 'A content system that turns"),
 ("'One editor, two graphic designers, one motion designer, two managers and external production teams could work from the same standards.'",
  "'One editor, two graphic designers, one motion designer, two managers and external production teams could work from the same standards. I owned the ideas, storyboards, style and final result.'"),
 ("eyebrow: 'SBERPRO / BRAND SYSTEM',\n    intro: 'A reusable visual system for consistent Telegram",
  "eyebrow: 'SBER / VISUAL SYSTEM',\n    intro: 'A reusable visual system for consistent Telegram"),
 ("'I documented banner composition, 3D object use, color, material and lighting principles.'",
  "'I documented 3D object form, materials, lighting, color, banner composition and rules for adapting them to new topics.'"),
 ("'The guide gives the team a reusable framework for producing new channel visuals consistently.'",
  "'New topics can be produced quickly without losing recognisability.'"),
 ("eyebrow: 'SBERPRO / BRAND SYSTEM',\n    intro: 'A practical guide for generating consistent business photography with AI.'",
  "eyebrow: 'SBER / VISUAL GUIDE',\n    intro: 'A guide that lets internal teams and external partners generate business imagery with AI to one shared standard.'"),
 ("'The final document connects prompt construction with clear curation standards for recurring production.'",
  "'Different makers, inside the team and outside it, could produce images to the same standard.'"),
 ("eyebrow: 'SBERPRO / BRAND SYSTEM',\n    intro: 'A framework for judging stock",
  "eyebrow: 'SBER / VISUAL GUIDE',\n    intro: 'A framework for judging stock"),
 ("output: 'Selection criteria · Style references · Stock and AI image checklist',",
  "output: 'Selection criteria · Style references · Good and bad examples',"),
 ("'I organized the guide around light, color, people, spaces, authenticity and practical usage.'",
  "'I organized the guide around light, color, people’s expressions and actions, space, composition, technology imagery and the use of AI photos.'"),
 ("'The guide supports consistent decisions across both stock photography and AI-generated images.'",
  "'Editors and designers got clear criteria for choosing and judging photos.'"),
 ("eyebrow: 'PRESENTATION / BRAND SYSTEM',\n    intro: 'A presentation framework for clear, repeatable business storytelling.',\n    role: 'Information architecture · Presentation design · Visual hierarchy',",
  "eyebrow: 'B2B / EXECUTIVE PRESENTATIONS',\n    intro: 'A presentation framework that helps executives and key stakeholders read strategy, research and data quickly.',\n    role: 'Information architecture · Data storytelling · Presentation design',"),
 ("'Business presentations needed a repeatable structure that could hold dense information without losing hierarchy.'",
  "'Decks for leadership mixed strategy, research, data and technical detail. The key message and the important numbers had to read in minutes.'"),
 ("'I organized page hierarchy, layout patterns and narrative flow into a reusable presentation framework.'",
  "'I set priorities around the key message and connected text, data, charts and diagrams into one logical flow, with reusable layouts and visual rules.'"),
 ("'The result is a set of templates and principles for building consistent decks across different topics.'",
  "'Templates and information-design principles that work across strategy, research and performance reporting.'"),
 ("'I created the core visual language and 3D graphic principles, then expanded them across stage, broadcast, digital and print formats.'",
  "'I set the visual direction and connected video, broadcast graphics, digital communications and print into one system, keeping it consistent from city to city.'"),
 ("'A large multi-city identity worked consistently from promotion through the physical event and live broadcast.'",
  "'One brand experience across every offline and online touchpoint.'"),
 ("role: 'Art direction · Production partner selection · On-set direction · Video graphic design',",
  "role: 'Art direction · Film crew selection · On-set direction · Video graphic design',"),
 ("'I selected the production partner, developed the concept",
  "'I selected the film crew, developed the concept"),
])

rep('index.html', [
 ("<p>A multi-city event identity spanning broadcast, stage, print and digital campaign materials.</p>",
  "<p>A multi-city event identity connecting video, broadcast graphics, print and digital.</p>"),
 ("<p>A nine-part series directed from production selection and storyboards through graphics and post.</p>",
  "<p>A nine-part series directed from crew selection and storyboards through graphics and post.</p>"),
 ("<h3>PRESENTATION SYSTEM</h3><p>Templates and hierarchy rules for clear, repeatable business storytelling.</p>",
  "<h3>EXECUTIVE PRESENTATIONS</h3><p>Templates and hierarchy rules that make strategy and data readable for leadership.</p>"),
 ("<p>Practical guides and one presentation system for repeat production.</p>", "<p>x</p>") if False else ("data-description=\"Practical guides and one presentation system for repeat production.\"",
  "data-description=\"Practical guides and an executive presentation system for repeat production.\""),
 ("<p>Since 2020 I have worked across the Sber ecosystem, growing from graphic designer to art director and head of a visual direction:",
  "<p>Since 2020 I have worked across the Sber ecosystem — SberBusiness, SberPro and SberMarketing — growing from designer to art director and head of a visual direction:"),
 ("Now based in Korea, working with Korean and international teams.</p>",
  "Now based in Korea, working remotely and open to projects with Korean and international teams.</p>"),
])
print('ok')
