# DARIO.exe

> Building systems. Breaking limits. Learning code.

## Project Description

DARIO.exe is my personal developer portfolio, designed as a futuristic system interface inspired by cyberpunk, terminal and Matrix-style visuals.

The website presents my background in industrial automation, my growing experience in software development and cybersecurity, and the projects I have built during my learning journey.

DARIO.exe was created to strengthen my frontend development skills and to serve as a central place where I can document my progress, showcase my work and build my personal developer identity.

The website includes animated sections, interactive navigation, project cards, skill indicators, a contact terminal and several small system-inspired effects.

## Development Status

Current website version: **v1.6**

Release details and publication status are recorded in [CHANGELOG.md](CHANGELOG.md).
The localisation build updates the DARIO.exe version in the portfolio, Privacy Policy and this README.
Blackridge Technical has its own version, recorded separately on its portfolio card. The project hub has no release version.
The v1.5 Winter Update was released on August 30, 2026. It introduced one centralized
December mode, responsive snow for both visual eras, seasonal interface details and
verified reduced-motion and performance safeguards.



## Features

- Futuristic cyberpunk and terminal-inspired design
- Animated hero section with typing effects
- Sticky navigation bar with active section highlighting
- Smooth scrolling between page sections
- Scroll progress indicator
- Animated skill bars using native CSS and JavaScript
- Interactive project cards with GitHub links
- Responsive layout for desktop, tablet and mobile devices
- Contact terminal powered by Formspree
- Spam protection for repeated contact form submissions
- Return-to-system button with animated status messages
- Matrix-style background animation
- Particle background effects
- Custom loader animation
- Privacy Policy page
- English and German pages with a persistent language selector
- Bilingual DEVLOG with milestone-based version history
- Native animation system with reduced-motion support
- Persistent 1998/2026 time-machine theme with keyboard-accessible controls,
  a synchronized year counter and a scanline transition
- Hidden bilingual SYSTEM DECRYPTION memory game with three rounds, a reliable
  five-input Desktop/Mobile trigger and a Matrix-based finale
- Automatic December-only Winter Mode with modern snowfall, Win98 pixel snow,
  responsive snow accumulation and restrained holiday interface details
- Version number and copyright information in the footer

## Multilingual Support

DARIO.exe supports English and German without an additional framework.
English pages are located at the website root, while matching German pages
are stored in the `de/` directory. Both versions use the same centralized
translation data from `js/i18n.js`.

The language system includes:

- a keyboard-accessible English/German selector
- persistence of the selected language in `localStorage`
- language-specific URLs that preserve the selected version on reload
- English as the reliable fallback for unsupported languages or missing keys
- translated navigation, forms, validation messages, metadata and DEVLOG text
- translated ARIA labels, alternative text and other non-visible attributes
- automatic updates to the document `lang` attribute, page title,
  meta description and Open Graph text

### Translation structure

All translations are stored in `js/i18n.js` inside the `i18nMessages.en`
and `i18nMessages.de` objects. Both language objects use the same descriptive
keys, for example `nav.contact` or `devlog.title`. The `translate()` helper
first reads the active language, then falls back to English and finally to the
key itself if no translation exists.

HTML connects content to these keys with `data-i18n`. Attribute translations
use the matching variants `data-i18n-placeholder`, `data-i18n-aria-label`,
`data-i18n-alt`, `data-i18n-href` and `data-i18n-content`.

To add a new translated text:

1. Add the same key to the English and German objects in `js/i18n.js`.
2. Connect the HTML element to that key with the appropriate `data-i18n*`
   attribute.
3. Check the result on both the English page and its matching page in `de/`.

## Animation System

The earlier GSAP and ScrollTrigger implementation was replaced with native
CSS and JavaScript. CSS keyframes and transitions provide interface feedback,
while `IntersectionObserver` activates section reveals and skill bars only
when they enter the viewport. The Matrix and particle backgrounds use the
Canvas API with their own lightweight animation loops.

The animation system also respects performance and accessibility settings:

- `prefers-reduced-motion` stops decorative CSS and ongoing canvas movement;
  winter snow remains visible as a static canvas image
- typing, loader and reveal sequences complete immediately in reduced mode
- smooth programmatic scrolling switches to immediate scrolling when requested
- CSS animations pause while the browser tab is inactive

## Time-Machine Theme

The navigation includes a keyboard-accessible slider for switching between
the modern 2026 interface and a 1998 retro interface inspired by Windows 98
and Matrix-era web design. The selected era is saved in `localStorage` and is
loaded before the page styles to avoid a theme flash during navigation.

The era transition combines a synchronized year counter, a horizontal
transformation scanline, restrained interface glitches and the existing
Matrix canvas. The slider is locked while a transition is running, and all
temporary elements, classes and timers are removed after completion. When
`prefers-reduced-motion` is enabled, a calmer and shorter transition keeps the
year change readable without rapid movement. Both themes reuse the
centralized CSS color variables and remain available on the English and
German pages.

The 1998 interface uses the classic Windows 98 teal desktop color. Outside
winter, the shared particle canvas renders a small number of low-frequency
retro data pixels; during winter it renders reduced pixel snow. Mobile uses
fewer elements than Desktop. The Matrix canvas switches to a quieter dark-blue
palette that remains visible without overpowering content. Neon-green accents
are reserved for the modern 2026 interface; the retro interface uses teal,
navy, grey, black and white.

- Matrix and particle loops stop in inactive tabs and resume when appropriate
- no external animation framework or animation CDN is required

## Winter Mode

Version 1.5 adds one centralized seasonal state in `js/era-init.js`. The
website applies `winter-mode` and `snow-mode` to the document only during
December, checks the local calendar again shortly after midnight and returns
to the normal interface automatically on January 1. Other components consume
that shared state instead of performing their own date checks.

The modern 2026 interface uses responsive canvas snow, frosted surfaces,
gradually appearing snow caps and restrained holiday lights. The 1998
interface keeps the same seasonal state but renders lower-density pixel snow
and era-specific winter styling. The shared winter layer also covers the
DEVLOG, Privacy Policy and 404 page without changing their page structure.

Mobile viewports use fewer snow elements and smaller decorative details.
Decorative layers do not capture pointer input or create layout width. When
`prefers-reduced-motion` is active, continuous snow movement is replaced with
a static visible frame and decorative CSS sequences are reduced or disabled.

## SYSTEM DECRYPTION Easter Egg

Version 1.4 adds a hidden, bilingual three-round memory game that can be
discovered through the visible release number. The symbol sequence remains
visible while the player enters it, supports keyboard and touch input and
uses the existing Matrix canvas for its final decrypted state. Incorrect
sequences trigger progressive temporary system-instability effects, while a
successful decryption leaves the Matrix in its unlocked state until the page
is reloaded.

The release-number trigger uses the same `click` event for mouse, keyboard and
touch input. Five inputs must arrive inside one three-second window. The footer
keeps its small visual version label while providing a minimum 44 × 44 pixel
touch target. The third and fourth inputs give only restrained signal feedback;
with `prefers-reduced-motion`, that feedback becomes a calm brightness change.
A single reset timer clears incomplete attempts and prevents duplicate starts.

The game reuses the existing translation, motion-preference and canvas
systems. It does not add a framework or a second Matrix implementation.

## Browser Compatibility

The navigation includes explicit scroll-restoration and URL-anchor handling
for refresh and pull-to-refresh behaviour on mobile browsers.

### Opera Mobile retest — August 7, 2026

The published website was retested with the locally installed Opera 133 engine,
Lighthouse mobile emulation at 390 × 844 pixels and an additional interactive
mobile check in portrait and landscape orientation.

The following checks passed:

- No horizontal overflow in portrait or landscape orientation
- Mobile navigation opens, closes and releases the page scroll lock correctly
- Navigation links close the menu and scroll to the requested section
- A normal page reload returns the website to the top
- German remains selected after a reload
- No browser console errors or warnings

Opera for Android owns the native pull-to-refresh gesture. That browser UI
behaviour cannot be reproduced completely by desktop engine emulation. The
previously documented issue is therefore classified as **unverified**, not as
a confirmed current website defect: pulling down to refresh at the top of the
page may interfere with the current scroll position. No physical Android test
device is currently available. Testing on an iPhone does not verify this
Opera-for-Android-specific browser behaviour. The check can be repeated later
if access to an Android device becomes available.

## Project Structure

```text
Website-Dario/
├── index.html          # Main portfolio page
├── devlog.html         # Project milestones and version history
├── 404.html            # Custom error page
├── privacy.html        # Privacy Policy
├── css/                # Stylesheets for layout and components
├── js/                 # JavaScript animations and interactions
├── de/                 # German versions of public pages
├── assets/             # Images and website screenshots
├── CNAME               # Custom domain configuration
├── CHANGELOG.md        # Version history
├── LIGHTHOUSE.md       # Lighthouse results and report index
├── LICENSE.md          # Copyright and usage terms
└── README.md           # Project documentation
```

## Quality Reports

The v1.5 development audit, historical measurements, animation
comparison and report evidence are documented in
[LIGHTHOUSE.md](LIGHTHOUSE.md). On August 25, 2026, all four Desktop states
(2026/1998 with winter on/off) scored 100 for Performance, Accessibility,
Best Practices and SEO. The matching 390 × 844 Lighthouse Mobile emulations
scored 91 for Performance and 100 in the other categories. Each result is the
median of three runs; CPU, repeat-switch, resize, loop and reduced-motion
checks are documented separately instead of being estimated.

## DEVLOG

The DEVLOG brings together milestones and practical lessons from DARIO.exe
and Blackridge Technical. The newest entry appears first in both languages.

- [English DEVLOG](devlog.html)
- [German DEVLOG](de/devlog.html)

The DEVLOG focuses on meaningful releases, challenges, solutions and lessons
instead of recording every small daily change.

### Adding future entries

New milestone entries are added to `devlog.html`. A commented HTML
template for project milestones is included directly below
the current timeline. Matching German and English text keys are stored
centrally in `js/i18n.js`.



## Installation and Local Usage

DARIO.exe is a static website built with HTML, CSS and JavaScript. No package installation or build process is required.

### 1. Clone the repository

```bash
git clone https://github.com/MidnightHawkEye/Website-Dario.git
```
### 2. Open the project folder

```bash
cd Website-Dario
```

### 3. Start the website locally

Open the project in Visual Studio Code and start `index.html`
using the Live Server extension.

Alternatively, `index.html` can be opened directly in a modern
web browser. Using a local development server is recommended.

### Requirements

- A modern web browser
- An internet connection for Formspree contact-form delivery
- Visual Studio Code with Live Server is recommended

### Contact Form

The contact form posts to the DARIO.exe Formspree endpoint configured as the form's
action in `index.html`. Run `node scripts/build-localized-pages.cjs` after changing it.

## Technologies and Libraries

### Core Technologies

- **HTML5** – Structure and semantic content
- **CSS3** – Layout, responsive design, animations and visual styling
- **JavaScript (ES6+)** – Interactions, navigation, animations and form logic

### Libraries and Services

- **CSS animations and transitions** – Native interface motion and visual feedback
- **Intersection Observer API** – Scroll-based animation triggers
- **Canvas API** – Matrix and particle effects
- **Formspree** – Contact form message delivery

No external animation library is required.

### Development and Deployment

- **Git** – Version control
- **GitHub** – Repository hosting and project management
- **GitHub Pages** – Website deployment and hosting
- **Visual Studio Code** – Development environment
- **Live Server** – Local development server
  
## Preview

### Desktop

![DARIO.exe desktop preview](assets/screenshots/dario-exe-desktop.webp)

### Mobile

![DARIO.exe mobile preview](assets/screenshots/dario-exe-mobile.webp)

### Live Demo

[Open DARIO.exe](https://dario-exe.ch)

## License and Copyright

Copyright © 2026 Dario Hasler. All rights reserved.

This repository is publicly accessible for viewing and educational
reference purposes only. Copying, modifying, distributing or reusing
this project without prior written permission is not permitted.

For further information, see the [LICENSE.md](LICENSE.md) file.
