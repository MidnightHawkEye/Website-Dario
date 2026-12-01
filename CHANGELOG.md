# Changelog

All notable changes to DARIO.exe are documented in this file.

---

## [1.6.0] – DARIO.exe v1.6 (prepared for release)

### Added

- Added two TryHackMe credentials with PDF links, distinguishing the SEC0 exam from the Pre Security Learning Path completion certificate.
- Added Education & Development for the planned part-time electrical engineering studies and ongoing cybersecurity learning.
- Added the project hub at `/links/` and linked it from the portfolio projects and footer.

### Changed

- Reorganised System Capabilities into six skill areas and linked cybersecurity skills to the credential section.
- Updated the Current Project and Current Focus cards with Blackridge Technical v1.0 and cybersecurity, and linked Blackridge Technical to its own domain.
- Made the DEVLOG overview project-wide, with project and entry counts derived from the documented entries at build time.
- Centralised the current DARIO.exe version for static page labels and the README in the localisation build.

### Fixed


- Improved keyboard and no-JavaScript navigation and contact access.
- Switched the contact form to Formspree with duplicate-submission protection, status messages and a direct email fallback.
- Refreshed the seasonal calendar when returning to a page and added date-boundary coverage.
- Optimised the portfolio portrait and corrected the source-code link.

---

## [1.5.0] - 2026-08-30

### Added

- Added one centralized local-calendar Winter Mode that activates `winter-mode` and `snow-mode` only during December, refreshes its state after midnight and returns to the normal interface on January 1
- Added responsive canvas snowfall for the modern 2026 interface and lower-density pixel snow for the Win98 interface
- Added shared seasonal colors, frosted surfaces, gradual snow accumulation, restrained holiday lights and a short seasonal system-status sequence
- Extended the seasonal presentation to the English and German portfolio, DEVLOG, Privacy Policy and 404 pages through the existing shared page architecture

### Changed

- Reused the existing particle and Matrix systems for winter rendering instead of adding another animation framework or independent background implementation
- Adapted snow density and decorative details for Mobile and kept all seasonal layers non-interactive so links, forms, touch and keyboard controls remain available
- Changed Reduced Motion winter snowfall from a continuously scheduled slow canvas loop to a static, visible snow frame
- Removed obsolete storage cleanup for the retired Winter and Motion preview modes
- Updated the README and Lighthouse documentation with the current v1.5 performance architecture, measured results and test limitations

### Fixed

- Improved the final holiday system line and footer-version contrast in the Win98 winter theme
- Expanded the project-card release-number trigger to a 44 × 44 pixel touch target without changing its visible size or surrounding layout

### Tested

- Ran three Lighthouse 13.4.1 measurements for each combination of Desktop/Mobile emulation, DARIO.exe 2026/Win98 and Winter on/off
- Recorded median scores of 100 on Desktop and 91 on Mobile Performance, with 100 for Accessibility, Best Practices and SEO in all eight states
- Measured stable Desktop CPU ranges after animation startup and verified repeat era changes, Canvas resize handling, loop counts, resources, short-term memory behaviour and Reduced Motion
- Verified that the targeted Win98 winter contrast correction reaches 100 Accessibility in three Desktop and three Mobile follow-up runs
- Verified the December boundaries for November 30, December 1, December 31 and January 1 against the centralized seasonal function
- Completed the final interactive release pass in Chromium 151 at Desktop and 390 × 844 Mobile sizes, including navigation, language persistence, era switching, form validation, the SYSTEM DECRYPTION dialog and return-to-system controls
- Rendered the finished release in Microsoft Edge 152 and Firefox 153.0.4, including a dedicated 390 × 844 Firefox responsive check, with no browser-console errors in the interactive test
- Verified 17 JavaScript files, 177 local asset and page references, seven pages without duplicate IDs, 349 matching translation keys per language and all 17 JavaScript plus 15 CSS source files as actively referenced
- Documented that physical-device Mobile CPU/FPS measurements were not available instead of estimating values

---

## [1.4.0] - 2026-08-16

### Added

- Added an accessible 1998/2026 time-machine slider in the former desktop DEVLOG position and inside the mobile menu
- Added a persistent 1998 retro theme combining Windows 98 interface details with the existing Matrix-inspired DARIO.exe design
- Added a synchronized year counter, horizontal transformation scanline and responsive slider feedback to the transition between eras
- Added a one-shot glitch response to the About, Skills, Projects and Contact links while preserving their existing hover glow
- Added a restrained signal-ripple click response to primary 2026 action buttons, with reduced-motion and 1998-theme safeguards
- Added a hidden, bilingual SYSTEM DECRYPTION memory game with three rounds, keyboard and touch controls, controlled Matrix escalation, a clean abort flow and an inactivity self-repair sequence
- Added progressive temporary system-instability effects for incorrect SYSTEM DECRYPTION sequences

### Changed

- Moved DEVLOG access from the desktop navigation and mobile menu into the DARIO.exe project card
- Added a CSS-only glitch effect to the DARIO.exe navigation logo
- Continued the dark DARIO.exe design and reused the existing CSS color variables for the updated project controls
- Extended the centralized color system with reusable variables for the 1998 interface palette
- Changed the 1998 desktop background to the classic Windows 98 teal color
- Adapted the Matrix canvas to a quieter dark-blue palette in the 1998 interface
- Disabled and paused the particle canvas while the 1998 interface is active
- Replaced the remaining neon-green retro accents with teal, navy, grey, black and white
- Prevented longer German desktop navigation labels from wrapping onto two lines
- Limited the subtle navigation-logo signal glitch to times when the Hero section is inactive and the status dot is grey
- Slowed the SYSTEM DECRYPTION symbol sequence for easier memorization
- Extended the hidden SYSTEM DECRYPTION trigger to the visible release number in the project card
- Improved the shared release-number trigger with one three-second five-input window, a minimum 44 × 44 pixel footer touch target and restrained third/fourth-input feedback for mouse, keyboard and touch users
- Simplified SYSTEM DECRYPTION by keeping complete symbol sequences visible, enabling input immediately and adding a persistent Matrix-based decrypted finale
- Kept the Matrix at normal 2026 background intensity during the 1998-to-2026 transition
- Updated README, CHANGELOG, DEVLOG and visible website version labels for the v1.4 release

### Fixed

- Improved text contrast and removed unwanted dark panels from the 1998 Hero section
- Ensured time-machine controls, temporary overlays, classes and timers are restored after every transition

### Tested

- Verified the 1998-to-2026 migration and 2026-to-1998 rollback, including year counters, scanlines and slider locking
- Verified the time-machine interface at a 390-pixel mobile viewport without horizontal overflow
- Verified rapid five-click/five-tap activation, slow-input reset, single overlay activation and reuse after a complete Easter Egg reset
- Verified the 44 × 44 pixel Mobile touch target, reduced-motion fallback and absence of horizontal overflow
- Verified the English and German transition labels and final state cleanup
- Checked JavaScript syntax and the browser console after the final transition adjustments

---

## [1.3.0] - 2026-08-08

### Added

- Added English and German page structures with a persistent language selector
- Added centralized translations for visible content, metadata, form messages, ARIA labels, alternative text and language-dependent links
- Added English as the fallback language for unsupported languages and missing translation keys
- Added a bilingual DEVLOG with milestone entries, newest-first ordering and a reusable template for future releases
- Added the version 1.3 milestone entry to the bilingual DEVLOG
- Added localized canonical, `hreflang` and sitemap references for the English and German pages
- Added Lighthouse documentation with Desktop, Mobile and animation-migration reports
- Added an Opera Mobile compatibility report with a deferred Android test procedure

### Changed

- Replaced GSAP and ScrollTrigger animations with native CSS, JavaScript and `IntersectionObserver`
- Updated Matrix and particle effects to stop during reduced motion and while the browser tab is inactive
- Updated scrolling, typing, loader and reveal behaviour to respect `prefers-reduced-motion`
- Improved desktop and mobile navigation, including separate DEVLOG access and translated accessible labels
- Made the DARIO.exe navigation logo a keyboard-accessible link to the Hero section
- Expanded the README with multilingual architecture, DEVLOG maintenance, animation details, Lighthouse results and known browser limitations
- Standardized JavaScript variables and functions to lowerCamelCase and clarified internal component names
- Updated visible website version labels to v1.3

### Removed

- Removed the GSAP and ScrollTrigger CDN dependencies and the former `gsap-animations.js` implementation
- Removed duplicate URL hash handling, unused CSS variables and unused HTML class hooks
- Removed invalid or empty favicon references and unintended text above the main page
- Removed the unused `getCurrentLanguage()` helper and the empty root-level favicon file

### Fixed

- Restored the custom styling of the 404 page and added language-aware return links
- Added a guarded fallback when EmailJS is unavailable
- Added Matrix canvas resizing for viewport changes
- Aligned programmatic scrolling with reduced-motion preferences

### Tested

- Verified English and German navigation, language persistence, fallback translations, contact forms and keyboard operation
- Verified responsive layouts without clipped text or horizontal overflow on Desktop and Mobile profiles
- Recorded Lighthouse scores of 100 for Performance, Accessibility, Best Practices and SEO on both Desktop and Mobile
- Retested the live website with Opera 133 using portrait and landscape mobile profiles without browser console errors or warnings

### Known Issues

- Opera for Android: Native pull-to-refresh remains unverified because no physical Android test device is currently available; it was previously reported to interfere with the page's scroll position

---

## [1.2.1] - 2026-08-01

### Changed

- UI fixes and optimizations

---

## [1.2.0] - 2026-07-31

### Added

- Privacy Policy page
- Copyright notice in the footer
- Current version number in the footer
- CSS variables for the main website colors
- Project description in the README
- Feature overview in the README
- Installation and local usage instructions
- Project structure documentation
- Technologies and libraries section
- Known Issues section
- Website screenshots and preview section

### Changed

- Replaced repeated JavaScript values with descriptive constants
- Replaced repeated color values with CSS variables
- Improved the structure and documentation of the project
- Renamed the main website header class to prevent conflicts with the Privacy Policy page

### Fixed

- Fixed the hidden return link on the Privacy Policy page
- Removed remaining direct accent color values from the CSS
- Checked the browser console for JavaScript errors and warnings

### Known Issues

- Opera Mobile: Pull-to-refresh may interfere with the page's scrolling behaviour
- Microsoft Edge Mobile: Pull-to-refresh may restore the last viewed section instead of returning to the top of the page

---

## [1.1.0]

### Added

- Responsive layout for mobile and tablet devices
- Mobile navigation menu
- Adjustments for different screen sizes

### Changed

- Improved spacing and element sizes on smaller displays
- Adapted navigation, sections and project cards for mobile devices
- Improved the contact section on smaller screens

---

## [1.0.0]

### Added

- Initial release of DARIO.exe
- Futuristic cyberpunk and terminal-inspired design
- Hero section with typing animation
- Sticky navigation bar
- Active navigation section highlighting
- Smooth scrolling
- Scroll progress indicator
- About Me section
- Skills section with animated skill bars
- Projects section with GitHub links
- Contact terminal powered by EmailJS
- Contact form spam protection
- Matrix-style background animation
- Particle background effects
- Loader animation
- Return-to-system button
