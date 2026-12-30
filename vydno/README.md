# Vydno

Digital studio for the Ukrainian market: design, development and marketing for small local businesses.

**Current stage:** brand, text and page structure are ready. The website visuals are not. This is not a production site yet.

Open `preview/index.html` in a browser to see the five pages. No install needed.

## What is here

| Path | What it is |
|---|---|
| `BRAND.md` | Logo, colours, type, grid, voice and rules |
| `brand/logo/` | Logo, symbol and app icon (SVG, plus one PNG) |
| `brand/tokens.css`, `brand/tokens.json` | Colours, sizes and radii for code and Figma |
| `content/CONTENT.md` | All site and Instagram text, easy to read and comment on |
| `content/content.uk.json` | The same text, structured for code |
| `instagram/` | 13 finished images, 1080 x 1350: eight single posts and one five-slide carousel |
| `assets/3d-instagram/` | 3D objects. **Instagram only, never on the website** |
| `preview/` | Five plain HTML pages and their screenshots |

## Decided

- The name is Vydno.
- Colours are neon blue, black and grey, on a visible grid.
- 3D objects are for Instagram only.
- The drawn illustrations from the first website version are dropped. They are not in this repo.
- Site text is in Ukrainian.

## To do next: website visuals

The empty boxes marked `VISUAL` in the preview need real, high-quality work.

| Slot | Page | Size | What goes there |
|---|---|---|---|
| `home-hero` | Home | 1260 x 600 | The strongest project or product screen |
| `case-1`, `case-2` | Home | 16:10 | Screens of real projects |
| `case-3` | Home | Two phones | Screens of a real app |
| `design-hero` | Design | 1260 x 520 | Real identity or interface work |
| Founder photo | Home | 5:6 | Portrait |

These parts are built from interface pieces and text, not drawings. Keep, improve or replace them: the code panel (development), the search-to-booking path and the weekly report (marketing), the step line (home).

## Missing facts

Everything in [BRACKETS] has to be filled in. Search the repo for `[`.

- Founder name and photo
- Email, Telegram, Instagram, Behance, site address
- Years of experience and number of projects (three pages)
- Minimum ad budget (marketing questions)
- Reply time (contact page)
- The three projects on the home page are **concepts, not real clients**. Replace them before launch.
- The Instagram images also contain [ВАШ САЙТ] and [@INSTAGRAM]. They must be exported again once the address is known.

## Promises to confirm

The text promises these things. Remove any that are not true.

- Free review of the client's current site
- A price before work starts
- The client owns the code, domain, ad accounts and design files
- The client talks directly to the person who does the work
- A weekly marketing report
- No long lock-in, and a contract with exit terms
- SEO, Google Ads and Meta Ads as real services

## Before launch

- [ ] Check the name: domain, Ukrainian trademark register, Instagram handle
- [ ] Fill in the missing facts
- [ ] Replace the visual slots and the three concept projects
- [ ] Connect the contact form (`preview/site.js`, marked `TODO`). Now it only shows a thank-you message
- [ ] Add a privacy policy, because the form collects contacts
- [ ] Have a native speaker proofread the text

## Building the real site

Suggested stack: Next.js and TypeScript, with text loaded from `content/content.uk.json` and colours from `brand/tokens.css`. Use the preview as a reference for layout. Its HTML has inline styles, so rebuild it as components instead of copying it.

| Route | Preview file |
|---|---|
| `/` | `index.html` |
| `/development` | `development.html` |
| `/design` | `design.html` |
| `/marketing` | `marketing.html` |
| `/contact` | `contact.html` |

Fonts are Onest and JetBrains Mono, both free on Google Fonts. On npm: `@fontsource-variable/onest` and `@fontsource/jetbrains-mono`.
