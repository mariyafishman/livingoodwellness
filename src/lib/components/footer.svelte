<script lang="ts">
  import { page } from '$app/state';
  import { Button } from '#lib/components/ui/button/index.ts';
  import Logo from '#lib/assets/logo.svelte';
  import ThemeToggle from '#lib/components/theme-toggle.svelte';
  import Hours from '#lib/components/hours.svelte';
  import { site, directionsUrl } from '#lib/config/site.ts';

  const currentYear = new Date().getFullYear();
  const cardLink =
    'font-semibold underline decoration-current/50 underline-offset-4 hover:decoration-current';
</script>

<footer class="wrap section-gap pb-5 md:pb-8">
  <div class="flex flex-col gap-9 rounded-block bg-ink block-pad text-ink-foreground">
    {#if page.url.pathname === '/book' || page.url.pathname === '/contact'}
      <div class="flex flex-wrap items-center justify-between gap-5">
        {#if page.url.pathname === '/book'}
          <h2 class="display-3">Still choosing a session?</h2>
          <Button href="/services" variant="contrast">See services & rates</Button>
        {:else}
          <h2 class="display-3">Ready to visit?</h2>
          <Button href="/book" variant="contrast">Book a session</Button>
        {/if}
      </div>
    {:else}
      <div class="grid gap-8 md:grid-cols-2 xl:grid-cols-[1.15fr_0.95fr_1fr]">
        <div class="flex flex-col items-start gap-5 md:col-span-2 xl:col-span-1">
          <h2 class="display-3 max-w-[20ch]">A quiet home studio in Hudson, MA</h2>
          <Button href="/book" variant="contrast">Book a session</Button>
        </div>
        <div class="flex flex-col items-start gap-2 text-[0.9375rem]">
          <h3 class="row-title mb-1">Visit the studio</h3>
          <address class="not-italic">
            {site.address.street}<br />{site.address.city}, {site.address.state}
            {site.address.zip}
          </address>
          <a href={directionsUrl} target="_blank" rel="noopener" class={cardLink}>Get directions</a>
          <a href={site.phone.tel} class={cardLink}>{site.phone.display}</a>
        </div>
        <div class="flex flex-col gap-3">
          <h3 class="row-title">Studio hours</h3>
          <Hours />
          <p class="text-sm">By appointment only.</p>
        </div>
      </div>
    {/if}

    <div
      class="flex flex-wrap items-center justify-between gap-5 border-t border-current/30 pt-6 text-sm"
    >
      <a href="/" class="flex items-center gap-3" aria-label="{site.name}, home">
        <Logo class="size-11 shrink-0" />
        <span>
          &copy; {currentYear}
          {site.name}<br />
          {site.practitioner.name}, {site.practitioner.title}
          {#if site.practitioner.license}
            · {site.practitioner.license}{/if}
        </span>
      </a>
      {#if page.url.pathname === '/contact'}
        <a href="/services" class={cardLink}>Services & rates</a>
      {:else}
        <a href="/contact" class={cardLink}>Contact Mariya</a>
      {/if}
      <ThemeToggle />
    </div>
  </div>
</footer>
