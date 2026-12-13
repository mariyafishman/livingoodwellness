# livingoodwellness

Website for Livingood Wellness Center.

## Tech Stack

- **[Svelte](https://svelte.dev)** (Svelte 5, runes) - frontend framework
- **[SvelteKit](https://svelte.dev/docs/kit)** (SvelteKit 3) - full-stack framework
- **[Tailwind CSS](https://tailwindcss.com)** (Tailwind v4) - styling
- **[shadcn-svelte](https://www.shadcn-svelte.com)** - UI components (built on [bits-ui](https://bits-ui.com))
- **[@sveltejs/enhanced-img](https://svelte.dev/docs/kit/images)** - build-time image optimization (responsive `srcset`, AVIF/WebP)
- **[Fontsource](https://fontsource.org)** - self-hosted fonts (Cormorant Garamond, Public Sans and Fraunces Italic)
- **[mode-watcher](https://github.com/svecosystem/mode-watcher)** - light/dark theme
- **[Cloudflare Workers](https://developers.cloudflare.com/workers/)** - hosting, configured in `cloudflare.config.ts`. GitHub Actions uses the [Cloudflare CLI](https://developers.cloudflare.com/cf/) (`cf`) to deploy `main` and create a preview for each pull request.

## Getting Started

```sh
npm i
npm run dev
```
