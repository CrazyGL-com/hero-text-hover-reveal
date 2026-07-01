<sub>*Hero made by [@ybouane](https://x.com/ybouane).*</sub>
<p align="center">
  <img src="https://crazygl.com/heroes/hero-text-hover-reveal/banner-full.png" alt="Text Hover Reveal" width="640">
</p>

# @crazygl/hero-text-hover-reveal

Each item shows a default heading; on hover the heading scrolls up and a secondary line scrolls in from below — list-of-services interaction.

## Demo
[Text Hover Reveal](https://crazygl.com/hero/text-hover-reveal)

## Install

```bash
npm install @crazygl/hero-text-hover-reveal
```

## Usage

```tsx
import TextHoverReveal from '@crazygl/hero-text-hover-reveal';

export default function Hero() {
  return (
    <TextHoverReveal
      items={
        "Brand identity | from logo to ledger | /work/brand\n" +
        "Motion design | shipped without crunch | /work/motion"
      }
    />
  );
}
```

## Customise

- **Content** — `items`: one row per line, `label | reveal | url` (the URL is optional; external links open in a new tab). `idleLoop` cycles the reveal automatically when nothing is hovered.
- **Typography** — `textColor`, `revealColor`, `fontSize`, `headingFontFamily`, `headingFontWeight`.
- **Backdrop** — `transparentBackground`, `bgColor`.

## Best for

- Agency / studio service lists and capability menus.
- Portfolio and about-page navigation.
- Any minimal, type-forward interactive list.



This hero is part of [CrazyGL](https://crazygl.com), a collection of production-ready WebGL, canvas, 3D, and typography effects. Every CrazyGL hero ships with an agent-ready `SKILL.md` file that helps developers and coding agents adapt the effect into custom landing pages and interactive experiences.
