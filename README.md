# Studio Pulse

Landing page for **Studio Pulse**, a personal training studio in Penápolis, São Paulo, Brazil, founded by trainer Maiara Cazarotti. The page introduces the studio and lets visitors book an assessment or ask about a workout on WhatsApp.

**Live site:** https://wall966.github.io/Studio-Pulse/ (in Brazilian Portuguese)

![Studio Pulse home page on desktop](screenshots/desktop-home.png)

## Features

- **WhatsApp contact with pre-filled messages:** each booking button and workout opens a chat with a message that matches what the visitor tapped.
- **Responsive layout:** designed for phones first, then adapted to tablets, laptops and large monitors.
- **Floating call-to-action on mobile:** it hides when the main booking button, the contact section or the footer is on screen.
- **Studio location:** a header icon and the footer address open the studio's address on Google Maps.
- **Search-friendly:** page metadata, Open Graph tags and structured data (Schema.org `ExerciseGym`).
- **Accessibility:** semantic HTML, labelled icon links, visible keyboard focus and support for reduced motion.
- **Content Security Policy:** limits scripts, styles, fonts and images to trusted sources.

## Screenshots

### Desktop

| About the trainer | Workouts |
| --- | --- |
| ![About section on desktop](screenshots/desktop-about.png) | ![Workouts section on desktop](screenshots/desktop-workouts.png) |

### Mobile

| Home | About the trainer | Workouts |
| --- | --- | --- |
| ![Home page on mobile](screenshots/mobile-home.png) | ![About section on mobile](screenshots/mobile-about.png) | ![Workouts section on mobile](screenshots/mobile-workouts.png) |

## Built with

- HTML5
- CSS3 (Grid, Flexbox, custom properties, `clamp()`, CSS masks)
- Vanilla JavaScript (`IntersectionObserver`)
- Google Fonts (Archivo and Damion)

There are no frameworks, dependencies or build step.

## Run locally

```bash
git clone https://github.com/wall966/Studio-Pulse.git
cd Studio-Pulse
npx serve
```

Then open the address shown in the terminal. `npx` requires [Node.js](https://nodejs.org/); any other static file server also works.

Use a server instead of opening `index.html` directly: browsers can block the SVG icons on `file://` pages.

## Project structure

```text
Studio-Pulse/
├── index.html      # Page content and metadata
├── css/style.css   # Styles, mobile first
├── js/main.js      # WhatsApp messages and floating button
├── img/            # Photos, logo and icons
└── screenshots/    # Images used in this README
```

## Credits

The Studio Pulse name, logo and photos belong to their respective owners and are not licensed for reuse.
