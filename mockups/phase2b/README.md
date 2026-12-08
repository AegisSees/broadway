# Phase 2, round 2 mockups

Round 1 (mockups/phase2) was rejected: it looked like a generic stats site with Deadlock painted on top.
Round 2 starts from the game's own screens instead. Both directions use only real API numbers
(data.js, snapshot 13 Nov 2026), the game's two fonts (Reaver for names and headings, Radiance for the rest),
the current animal rank badges, and plain letter tiers.

- **C, "Patron's Hall"** (c-home.html, c-hero.html): from the post-game and match-intro screens.
  The Patron's hall painting with a slowly turning ritual circle, torn post-game hero cards,
  diamond frames from the post-game stat icons. The theme switch is "choose your Patron".
- **D, "Main menu"** (d-home.html, d-hero.html): from the main menu. Slate walls, the City Never Sleeps
  poster, painted play-mode cards as the way into each part of the site, cream-bordered hero cards
  like the hero release vote, and the rough black text backer behind every heading.

Kept from round 1: one navigation grouped by lane (Broadway blue, Greenwich green, York yellow),
the win-rate range bar, the by-rank strip, "Items that win", the data stamp.

Add ?theme=king to any page for the Hidden King theme. Game UI images live in g/ (resized copies).
Open through the dev server: npx vite, then /mockups/phase2b/c-home.html.
