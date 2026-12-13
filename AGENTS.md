# Working on Livingood Wellness Center

- Keep these instructions current and update the stack in [README.md](README.md) when it changes.
- For Svelte, use `svelte-code-writer` and `svelte-core-bestpractices`. Check the official docs. For UI, use `shadcn-svelte` and reuse or edit components in `src/lib/components/ui`. Ask for any missing skill.
- Follow [the studio guide](static/design.md). Keep design tokens in `src/routes/layout.css`. Check mobile and desktop in both themes. Use `<enhanced:img>` with accurate `sizes` for photos.
- Use `src/lib/config/site.ts` for business details. Show a license number only when supplied. Route bookings, packages and membership through `/book`. Keep the LifeWave partner disclosure and sponsored link together.
- Use `SEO` on each page. Keep LocalBusiness data sitewide, WebSite data on Home and icon URLs stable.
- Run `npm run check` and `npm run build` before opening a PR.
- Use descriptive feature branches and concise Conventional Commits. Open a PR for every change. Never push directly to `main`. Keep the PR description current after each push.
- No AI attribution or tool-named branches. Check before each commit and PR.
