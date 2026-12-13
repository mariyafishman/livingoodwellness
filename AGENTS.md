# AGENTS.md

Keep this file current: if a change makes anything here wrong or incomplete, update it in the same change.

## Tech Stack

See the Tech Stack section of `README.md`. If you add, remove, or change a core technology, update it in the same change.

Most of this tech stack had a recent major version, so your training data is likely stale. When unsure about an API, check the official docs instead of guessing.

## Skills

- Use the **svelte-code-writer** and **svelte-core-bestpractices** skills whenever you write or edit Svelte code. The enhanced-img plugin is added, so use that for images. Always check the official docs.
- Use the **shadcn-svelte** skill whenever you add or change UI. The component source lives in `src/lib/components/ui` and is ours to change: add components with the CLI as needed and edit existing ones freely.
- If a skill is missing, say so in your reply and ask the user to install it.

## Git Commits & PRs

- No AI attribution anywhere, even if your tool adds it by default: no credit trailers or "Generated with" lines, no tool-named branches, nothing about the tool in PRs. Check before each commit and PR.
- Write concise Conventional Commits messages and name branches after the change.
- Every change goes on a feature branch with a PR. Never push directly to `main`.
- After pushing more commits to an open PR, update its description to cover the full change set.

## Design

Use warm paper, large serif headings, soft blush and lilac blocks, plum text, berry-coloured buttons and links, and a gold ring around Mariya’s portrait. Keep the small rainbow watercolour butterfly badge. Aim for a calm, friendly, independent studio.

Centre the opening and use generous whitespace, rounded colour blocks and hairline lists. Close with the studio card. Let typography carry the hierarchy. Avoid eyebrows, ribbons, decorative icons, gradients outside the logo, drop shadows and stock-photo backgrounds.

- **Feel:** one experienced person who has time for you. Calm, confident, a little warm. Not a spa, not a clinic. Plain headings, no eyebrow labels, no ribbons or sticker notes. Italic is reserved for a spoken line set large (`.statement`): the mission from the business card and Mariya's own quote. No italic accent words inside running text.
- **Palette** uses OKLCH for both light and dark themes. Define the paper, ink, berry, blush and lilac colours in `src/routes/layout.css` and use semantic tokens in components. Keep the gold ring in both themes. Match the browser theme colours in `+layout.svelte` to the paper.
- **Type** uses self-hosted Lora for the wordmark, headings and prices, Public Sans for body copy, controls and navigation, and Fraunces Italic for spoken lines. Use lining tabular figures for prices and step numbers. Use `.display-1` through `.display-3`, `.price`, `.price-sm`, `.step-number`, `.statement`, `.statement-sm`, `.row-title`, `.lead`, `.lead-sm` and `.text-link` in `layout.css`.
- **Rhythm** uses fluid gutters from 20px to 64px and a 67rem content maximum (`wrap`). Centre stacked sections within 48rem using `.spread`. Booking options pair up on wide screens. Use `section-gap`, `rounded-block` and `block-pad` for spacing. Use `.panel` and `.panel-alt` for blush and lilac blocks.
- **Components** use Public Sans 600 for buttons, with the shape set by `--button-radius`. Use `default` for booking, `outline` for secondary actions and `contrast` for the footer. The header pairs the badge and two-line studio name with three links and a booking button. On mobile the booking shortcut stays visible beside the menu button. Keep the phone number out of the footer. Use the shorter footer on Contact and Book where directions and hours are already on the page. Display the practitioner’s license only when the number has been supplied.
- **Logo**. The logo is the round badge, an inline SVG in `src/lib/assets/logo.svelte` and `favicon.svg`: a white disc in a golden-yellow ring with "LIVINGOOD WELLNESS CENTER" set round it as one continuous clockwise run in deep magenta Times New Roman Bold caps (converted to outlines by the generator, so no font is needed), letters stretched slightly wider than the font draws them, so the only break in the ring sits at the lower left on the butterfly's body axis, and the watercolour butterfly in the middle: a mirrored pair of wings on a thin body, tilted 30 degrees, with wide wings (long forewings swept out to the sides with the apex level with the top of the wing, evenly rounded hindwings below with a straight cut from the bottom of each lobe up into the body so a deep V sits between them, wider than tall); each side is one continuous silhouette with scalloped margins, faint veins that all fan out from one point in the middle of the body, and a thin outline in the same translucent ink, so there is no seam between forewing and hindwing. Each side is painted in layers through `<use>`: a forewing gradient along the wing (dark orange tip through yellow, green and aqua into blue on the left; teal through cyan into blue on the right), a hindwing gradient that fades in below it (deep blue on the left; lavender into magenta on the right), then pooled edges, a few pale patches, the veins and the outline. Body and antennae are a fixed dark ink too, so the mark looks the same on every background and in both themes. The logo contains the only gradients on the site. Keep them identical in both files, in `static/og.png` and in `static/logo.png` (the 1024×1024 profile picture: the badge centred on the light paper colour with room for a circular crop). Gradient ids come from `$props.id()` because the logo renders several times per page. Decorative unless given a `label`.
- **Photos and artwork** use `portrait` once each on Home (small) and About (large with caption). The home version of `page-intro` frames the portrait with magnolia sprigs and the plum and coral butterfly cutouts. Keep their centres mirrored and allow for the narrower coral wings. Keep the willow photograph beside Mariya’s quote on Home. Use stock photos for additional people, no AI-generated people. Render content photos with `<enhanced:img>` (the `@sveltejs/enhanced-img` plugin is registered in `vite.config.ts`): give `src` the `#lib/...` path and a `sizes` attribute that describes how wide the slot renders, and let the plugin choose the widths; it emits AVIF/WebP/JPEG at each one. Only add `?w=` when the default widths are clearly wrong for a slot. An above-the-fold portrait keeps `fetchpriority="high"` and eager loading; everything below the fold is lazy. Plain `<img>` with a Vite URL import is only for things that are not photos (the favicon, `og.png`).
- **Shared page pieces** live in `src/lib/components`. Use `page-intro` for titles, `service-list` for massage techniques, `session-rates` and `rates` for linked session prices, `steps` for the first visit and `visit` and `hours` for studio details. Use `SEO` on each page with a description and page title (Home uses the default title). Keep the LocalBusiness `json-ld` in the layout and `static/og.png` as the 1200×630 share image.
- Booking, packages and membership always link to `/book`, never straight to MassageBook. The one product link that goes straight out is the LifeWave button on `/services` (`lifewave.url` in `src/lib/config/site.ts`): it is a store, not booking, so it opens in a new tab with `target="_blank" rel="noopener"` and a trailing `ArrowUpRightIcon` (`data-icon="inline-end"`), the same treatment as the MassageBook button on `/book`. Keep its Brand Partner disclaimer next to the button.
- All design tokens live in `src/routes/layout.css`. Every colour variable is defined for both light and dark. Make every page responsive and check both themes.
