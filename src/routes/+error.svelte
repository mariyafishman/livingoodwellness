<script lang="ts">
  import { page } from '$app/state';
  import SEO from '#lib/components/seo.svelte';
  import PageIntro from '#lib/components/page-intro.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';

  const notFound = $derived(page.status === 404);
  const title = $derived(notFound ? 'Page not found' : 'Something went wrong');
  const lead = $derived(
    notFound
      ? 'The address may have changed. You can find the studio’s services, hours and booking information below.'
      : 'Please try again in a moment, or get in touch with Mariya directly.',
  );

  const links = [
    { label: 'Services and rates', href: '/services' },
    { label: 'About Mariya', href: '/about' },
    { label: 'Book a session', href: '/book' },
    { label: 'Contact', href: '/contact' },
  ];
</script>

<SEO {title} description={lead} />

<PageIntro {title} {lead}>
  <Button href="/">Back to home</Button>
</PageIntro>

<section class="wrap" aria-labelledby="links">
  <div class="spread panel">
    <div class="chapter">
      <h2 id="links" class="display-2">Studio pages</h2>
    </div>
    <ul class="divide-y border-y">
      {#each links as { label, href } (href)}
        <li>
          <a {href} class="row-title block py-4 hover:text-primary-hover hover:underline">
            {label}
          </a>
        </li>
      {/each}
    </ul>
  </div>
</section>
