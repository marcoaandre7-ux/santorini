# Implementation inventory — Caderno de Marés / Horizonte Contínuo

Approved comp: `.impeccable/mocks/caderno-horizonte.png`  
Approval record: `.impeccable/mocks/caderno-horizonte.json` (`approved: true`)

## Sampled visual record

- Page ground, sampled from the lower paper field: `#F1E9DD`.
- Paper dock, sampled from its flat interior: `#F0E7DD` to `#F3EBDF`.
- Primary deep-blue action, sampled from the CTA interior: `#01405E` to `#084162`.
- Sea-glass photographic field, sampled from the horizon: `#6E96A5`.
- Brass line/stamp, sampled from the embossed mark: approximately `#B09060`.
- No gradients. Texture is a quiet raster paper fiber; color fields remain flat.

## Component grammar

- Corners: square image planes and controls; only the circular seal is round.
- Lines: mostly `1px`; tide path and active route can reach `1.5px`.
- Elevation: no UI shadows. Depth comes from photography, overlap, and paper/image contrast.
- Type: high-contrast editorial serif for display; quiet geometric sans for navigation, labels, fields, and utility copy.
- Ramp: hero `clamp(3.6rem, 7vw, 7.4rem)`; section headings `clamp(2.8rem, 5vw, 5.8rem)`; body `1rem–1.15rem`; micro labels `0.68rem–0.78rem` with wide tracking.
- Controls: solid deep-blue rectangular primary action, hairline text links, open-paper form fields with bottom rules.
- Motion: one tide-line grammar—slow lateral drift, scroll-drawn path, and image reveals timed to its passage. Intro message fades once; no scattered ornamental motion.

## Major ingredients and media

| Ingredient | Medium | Fidelity commitment |
| --- | --- | --- |
| Opening media | Route-specific supplied videos | Each animation is the sole hero media. Its first frame remains visible during the entrance message, with no separate photograph layered below it. |
| Paper fiber | Generated raster: `public/images/paper-texture.png` | Seamless warm ivory cotton-paper grain at low contrast; visible across quiet fields. |
| Tide route | Authored responsive SVG | One continuous path crossing hero, space comparison, gallery, and form progress. |
| Circular Grupo Santorini seal | Authored SVG/HTML text | Circular hairline seal with one wave; no imitation of the supplied raster logo. |
| Botanical marginal marks | Authored SVG with countable leaves | Sparse olive-like branch geometry; never competes with photographs. |
| Two-space proof | Existing rasters: `blue-door-couple.jpg`, `floral-gastronomy.jpg`, `brand-watercolor.jpg` | Flush asymmetric planes, not cards; labels remain factual and restrained. |
| Celebration rail | Existing Instagram rasters in `public/images/` | Five portrait frames with authored alt text, mild parallax, and horizontal mobile scroll. |
| Day-to-night passage | CSS color/state transition plus real evening raster | One bounded transition; no dark identity takeover. |
| Entrance message | First scroll chapter of the semantic hero | “Há momentos que o vento traz para ficar” appears over the animation's held first frame and fades through the first 13% of the hero scroll; playback only starts afterward. |
| Quote/request form | Semantic React form and CSS | Three labeled groups, live request summary, explicit validation, and WhatsApp handoff. |
| Primary CTA | Semantic anchor/button | Solid sampled deep blue, square edge, arrow motion limited to hover/focus. |

## Compositional commitments

- The first photograph covers roughly four-fifths of the opening viewport.
- The copy dock is cut into the image edge and must not become a floating card.
- The tide line is the only global decorative system and resolves into the next section divider.
- “Dois espaços, duas propostas” must be visible at the bottom of a typical desktop first viewport.
- On phones, the high-resolution faithful derivative is deliberately enlarged and positioned so the same user-supplied scene remains primary without exposing interface chrome.
- The second fold uses two unequal editorial image planes; the gallery changes pace with a horizontal rail; the form closes on a dark-blue night field.
