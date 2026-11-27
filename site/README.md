# Pulso — site

Static homepage for Pulso, built from the "Pulso — Experimental Digital Experience" design
(Art Direction, Visual Design · Home 1440, and Components boards).

## Run

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Structure

- `index.html`: all sections (Hero, Manifesto, Ecossistema, Experiência, Operação, Contato, Footer)
- `css/styles.css`: design tokens (palette, type), components (nav, CTAs, section index, marquee, cards, transaction row) and layout
- `js/main.js`: mobile nav toggle
- `assets/img/`: logo and photos from the design

## Layout

- **≥1180px**: the 1440px editorial composition is positioned absolutely and scales proportionally.
  Each element carries its design coordinates as custom properties (`--x`, `--y`, `--r`, `--b`, `--w`, `--hh`, `--fs`),
  multiplied by `--u = min(1px, 100vw / 1440)`.
- **<1180px**: the same markup reflows into a stacked layout, and display type scales with the viewport.

## Placeholders to fill

`[E-MAIL]`, `[WHATSAPP]`, `[PRAZO]`, `[nome do evento]`. The photos are illustrative stand-ins and should be replaced with event photography.

## Motion (cinematic layer)

- `js/motion.js`: GSAP + ScrollTrigger + SplitText + DrawSVG scenes, Lenis smooth scroll, preloader, live transaction feed
- `js/hero-gl.js`: Three.js hero (rings at 128 bpm, particle field, mouse parallax, scroll-driven camera)
- `css/motion.css`: preloader, film grain, states that only apply while motion is on
- `vendor/`: GSAP 3.13 (standard no-charge license), Three.js r170 (MIT), Lenis 1.1 (MIT), served locally instead of from a CDN

Everything is skipped when the visitor has "reduce motion" turned on. Without WebGL, the SVG rings stay.
