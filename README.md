# Studio Pulse

Landing page for **Studio Pulse**, a personal training studio in Penápolis, São Paulo, Brazil, founded by trainer Maiara Cazarotti. The page introduces the studio and lets visitors book an assessment or ask about a workout on WhatsApp.

**Live site:** https://studiopulse.app.br/ or https://wall966.github.io/Studio-Pulse/ (in Brazilian Portuguese)

**Location:** [Studio Pulse on Google Maps](https://www.google.com/maps/place/Studio+Pulse/@-21.4269818,-50.0820857,17z/data=!4m2!3m1!1s0x949601003d36031d:0xd8e0f07b3e80afe6)

![Studio Pulse home page on desktop](screenshots/desktop-home.png)

## Features

- **WhatsApp contact with pre-filled messages:** each booking button and workout opens a chat with a message that matches what the visitor tapped.
- **Responsive layout:** designed for phones first, then adapted to tablets, laptops and large monitors.
- **Floating call-to-action on mobile:** it hides when the main booking button, the contact section or the footer is on screen.
- **Studio location:** a header icon and the footer address open the studio's page on Google Maps.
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
