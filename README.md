# Personal Logo Architect

A fully client-side web application that generates professional, unique logos instantly from a business name and vibe keyword — no design skills required.

## Features

- **Dynamic Logo Generation** — creates a unique SVG logo based on your business name and style keyword
- **Smart Color Palettes** — automatically derives a cohesive color scheme from 80+ recognized vibe keywords (coffee, tech, luxury, nature, ocean, etc.)
- **Contextual Icons** — picks a relevant icon (cup, chip, leaf, crown, wave, and many more) matching your vibe
- **5 Layout Variations** — centered, side-panel, circular badge, top-bar modern, and bold watermark styles
- **Auto-generated Taglines** — produces a fitting tagline based on the detected vibe category
- **Download as PNG** — one-click export converts the SVG logo to a high-resolution PNG
- **Shuffle Layouts** — cycle through different layout styles with the same inputs
- **Responsive UI** — clean, modern interface that works on desktop and mobile
- **Zero Dependencies** — pure HTML, CSS, and Vanilla JavaScript; no frameworks, no APIs, no backend

## Demo

[Live Demo](https://personal-logo-architect.netlify.app)

## How to Run Locally

1. Clone or download this repository
2. Open `index.html` in any modern web browser
3. Enter a business name and a vibe keyword
4. Click **Generate Logo**
5. Click **Download as PNG** to save the result

No build step, no server, no installation required.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, flexbox, animations) |
| Logic | Vanilla JavaScript (ES5-compatible IIFE) |
| Graphics | Inline SVG generation |
| Export | Canvas API for SVG → PNG conversion |

## Project Structure

```
logo-architech/
├── index.html   — Main page markup
├── style.css    — All styles (responsive, modern)
├── script.js    — Logo generation engine
└── README.md    — This file
```

## Supported Vibes (partial list)

coffee · tech · luxury · nature · ocean · creative · food · music · space · fitness · minimal · fire · vintage · love · travel · finance · education · gaming · wellness · urban — and many more.

Unrecognized keywords still produce a unique color palette derived from the text itself.

## License

MIT
