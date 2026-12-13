# Livingood Wellness Center

Website for [Livingood Wellness Center](https://livingoodwellness.com/), Mariya Fishman’s massage therapy studio in Hudson, MA.

See the [studio design guide](static/design.md) for posters, documents and web pages. The public copy lives at [livingoodwellness.com/design.md](https://livingoodwellness.com/design.md).

## Tech Stack

- **[Svelte](https://svelte.dev)** (Svelte 5, runes) - frontend framework
- **[SvelteKit](https://svelte.dev/docs/kit)** (SvelteKit 3) - full-stack framework
- **[Tailwind CSS](https://tailwindcss.com)** (Tailwind v4) - styling
- **[shadcn-svelte](https://www.shadcn-svelte.com)** - UI components (built on [bits-ui](https://bits-ui.com))
- **[@sveltejs/enhanced-img](https://svelte.dev/docs/kit/images)** - build-time image optimization (responsive `srcset`, AVIF/WebP)
- **[Fontsource](https://fontsource.org)** - self-hosted fonts (Lora, Public Sans and Fraunces Italic)
- **[mode-watcher](https://github.com/svecosystem/mode-watcher)** - light/dark theme
- **[Cloudflare Workers](https://developers.cloudflare.com/workers/)** - hosting, configured in `cloudflare.config.ts`. GitHub Actions uses the [Cloudflare CLI](https://developers.cloudflare.com/cf/) (`cf`) to deploy `main` and preview pull requests from branches in this repository.

## Getting Started

Use the latest Node.js LTS release.

```sh
npm ci
npm run dev
```

Run `npm run check` and `npm run build` before submitting a pull request.
