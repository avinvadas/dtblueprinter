# Design-Tokens Blueprint

A single-file, no-build interactive tool for designing and validating design token naming conventions — from structure to scaffold.

---

## What it does

Design-Tokens Blueprint lets you define the anatomy of your token names by arranging reorderable segments (prefix, namespace, category, property, variant, state, level…). As you build the pattern, the tool renders live token name prototypes across all three tiers and generates a W3C DTCG-compliant JSON scaffold ready to populate.

---

## Features

- **Drag-and-drop segment reordering** — compose your naming pattern from typed segments; each change reflects instantly across all previews
- **Three-tier architecture** — Base (primitives), Semantic (aliases), and Component (context-specific) prototypes shown side by side
- **W3C DTCG-compliant scaffold** — generates valid JSON with typed placeholders, `$value`/`$unit` separation for dimensions and durations, and alias wiring for Tiers 2 & 3
- **Expand/collapse tree explorer** — chevron gutter controls let you navigate the full token tree without losing context
- **Populate with AI** — copies a ready-made prompt to send to Claude (with Figma MCP or a style guide) to fill the scaffold with real values
- **URL-based sharing** — encodes your current pattern, separator, and format into a shareable link
- **Undo** — step back through pattern changes with ⌘Z
- **Dark / light theme** — palette anchored to `#192831` (dark) and `#E9E3DA` (light) with full derived scales
- **Accessible** — WCAG AA contrast, semantic HTML, ARIA labels throughout

---

## Usage

No build step required. Open `index.html` directly in a browser, or serve it locally:

```bash
python3 -m http.server 3456
```

Then visit `http://localhost:3456`.

---

## Token format

Output follows the [W3C Design Token Community Group](https://tr.designtokens.org/format/) spec (`$value`, `$type`, `$description`, `$unit`).

---

## License

© 2026 Avin Vadas. All rights reserved.  
[avinvadas.com](https://avinvadas.com) · [GitHub](https://github.com/avinvadas) · [Bluesky](https://bsky.app/profile/avinvadas.bsky.social)
