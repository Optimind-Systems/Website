# Optimind Systems — Style Guide

A small, shared system so every page looks like it belongs to the same site.
The rules below live as CSS custom properties (design tokens) at the top of
`styles.css`. **Change a value once there and every page updates together** —
that's the whole point. When you build a new page, use these tokens instead of
hard-coding sizes, and it will match automatically.

---

## Type scale

Use the token, not a raw `rem`/`clamp` value. Each size has one job.

| Token | Value | Use it for |
|---|---|---|
| `--fs-display` | `clamp(2rem, 5vw, 3.25rem)` | The single H1 / hero headline on a page |
| `--fs-h2` | `clamp(1.6rem, 3.5vw, 2.25rem)` | Section headlines (the `<h2>` in a `.section-head`) |
| `--fs-h3` | `1.2rem` | Card titles, item titles, sub-heads inside a block |
| `--fs-stat` | `clamp(1.9rem, 4vw, 2.6rem)` | **Big numeric callouts** — "25+", "+850 bps", "15×" |
| `--fs-stat-label` | `clamp(1.35rem, 2.5vw, 1.6rem)` | **Word labels that act as sub-heads** — e.g. Underwriting / Sizing & Pricing / Retention |
| `--fs-lead` | `1.2rem` | The intro / lead paragraph under a headline |
| `--fs-body` | `1rem` | Standard body copy |
| `--fs-small` | `0.92rem` | Captions, stat labels, list detail, meta text |
| `--fs-eyebrow` | `0.8rem` | The uppercase kicker label above a headline |

### The one rule that keeps hierarchy intact
A block of text should be **smaller than the heading it sits under**. The most
common mistake is giving a *word label* the size of a *number*. Numbers earn
`--fs-stat` because there's usually one or two of them and they're the point;
multi-word labels that are really sub-headings belong at `--fs-stat-label` or
smaller, so they read as subordinate to the `<h2>` above them. (This is exactly
what was oversized in the "Compounding gains" section — now fixed.)

Rough hierarchy, largest to smallest:

```
--fs-display  ▸  --fs-h2  ▸  --fs-stat (numbers)  ▸  --fs-stat-label / --fs-h3  ▸  --fs-lead  ▸  --fs-body  ▸  --fs-small / --fs-eyebrow
```

---

## Spacing scale

Generous, consistent spacing is what makes the site feel considered. Reach for
these before inventing a new pixel value.

| Token | Value | Use it for |
|---|---|---|
| `--space-section` | `104px` | Top/bottom padding of a standard `<section>` |
| `--space-section-sm` | `72px` | Same, on narrow screens (≤ 640px) |
| `--space-hero-top` | `112px` | Hero top padding |
| `--space-hero-bottom` | `96px` | Hero bottom padding |
| `--space-head` | `60px` | Gap below a `.section-head` before its content |
| `--gap` | `32px` | Standard gutter between grid items (cards, stats, steps) |

Give content room to breathe. If in doubt, use more space, not less.

---

## Color

Unchanged from the original palette — included here so it's all in one place.

| Token | Value | Use |
|---|---|---|
| `--navy` | `#0b2064` | Headings, primary buttons, dark section backgrounds |
| `--navy-deep` | `#081745` | Footer, button hover |
| `--accent` | `#5a5af0` | Links, accents, active nav, highlighted numbers |
| `--accent-2` | `#7c7cf7` | Secondary accent |
| `--ink` | `#12203f` | Body text |
| `--muted` | `#5b6478` | Secondary / supporting text |
| `--line` | `#e6e9f2` | Borders, hairlines |
| `--bg` | `#ffffff` | Page background |
| `--bg-soft` | `#f6f7fc` | Soft section backgrounds |

---

## Building a new page — checklist

1. Start from an existing page's structure (`section` → `.container` → `.section-head` → content grid).
2. One `<h1>` per page (the hero). Everything else is `<h2>`/`<h3>`.
3. Use `--fs-*` tokens for any deliberate size change; don't hard-code `rem`.
4. Use `--gap` for grid gutters and let `--space-section` handle vertical rhythm.
5. Numbers get `--fs-stat`; word sub-heads get `--fs-stat-label` or `--fs-h3`.
6. Keep the "smaller-than-its-heading" rule for any nested labels.

---

## Assets

- `assets/hero-risk.svg` — the home hero graphic (risk-separation distribution
  in the brand palette). It's a plain SVG, so colors can be edited by hand and
  it stays crisp at any size.
