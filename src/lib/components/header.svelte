<script lang="ts">
  import { page } from '$app/state';
  import * as Popover from '#lib/components/ui/popover/index.ts';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.ts';
  import Logo from '#lib/assets/logo.svelte';
  import { site } from '#lib/config/site.ts';
  import { cn } from '#lib/utils.ts';

  const navLinks = [
    { title: 'Services & rates', href: '/services' },
    { title: 'About Mariya', href: '/about' },
    { title: 'Contact', href: '/contact' },
  ];

  let mobileMenuOpen = $state(false);

  const isCurrent = (href: string) =>
    page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
</script>

<header class="wrap flex items-center justify-between gap-2 border-b py-4 sm:py-5">
  <a href="/" class="flex items-center gap-2.5 sm:gap-3" aria-label="{site.name}, home">
    <Logo class="size-11 shrink-0 sm:size-14" />
    <span class="wordmark">
      Livingood
      <span class="block font-sans text-[0.66rem] font-semibold tracking-[0.065em] sm:text-xs">
        Wellness Center
      </span>
    </span>
  </a>

  <nav
    aria-label="Main"
    class="hidden items-center gap-7 text-[0.9375rem] font-semibold md:flex lg:gap-10"
  >
    {#each navLinks as { title, href } (href)}
      <a
        {href}
        aria-current={isCurrent(href) ? 'page' : undefined}
        class="py-3 decoration-primary decoration-2 underline-offset-8 hover:text-primary-hover aria-[current=page]:underline"
      >
        {title}
      </a>
    {/each}
    <Button href="/book" size="sm" aria-current={isCurrent('/book') ? 'page' : undefined}>
      Book a session
    </Button>
  </nav>

  <div class="-mr-2 flex items-center gap-1 md:hidden">
    <Button href="/book" size="sm" aria-label="Book a session">Book</Button>
    <Popover.Root bind:open={mobileMenuOpen}>
      <Popover.Trigger
        class={buttonVariants({ variant: 'ghost', size: 'icon' })}
        aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
      >
        <span class="relative block size-5" aria-hidden="true">
          {#each ['top', 'bottom'] as line (line)}
            <span
              class={cn(
                'absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-transform',
                line === 'top' ? 'top-1.5' : 'top-3',
                mobileMenuOpen &&
                  (line === 'top'
                    ? 'translate-y-[3px] rotate-45'
                    : '-translate-y-[3px] -rotate-45'),
              )}
            ></span>
          {/each}
        </span>
      </Popover.Trigger>
      <Popover.Content
        class="max-h-(--bits-popover-content-available-height) w-screen overflow-y-auto rounded-none border-y p-0 shadow-none ring-0"
        align="end"
        side="bottom"
        sideOffset={16}
        aria-label="Site menu"
      >
        <nav aria-label="Mobile" class="wrap flex flex-col py-4">
          {#each [{ title: 'Home', href: '/' }, ...navLinks] as { title, href } (href)}
            <a
              {href}
              aria-current={isCurrent(href) ? 'page' : undefined}
              class="display-3 border-b py-4 aria-[current=page]:text-primary"
              onclick={() => (mobileMenuOpen = false)}
            >
              {title}
            </a>
          {/each}
          <div class="flex flex-wrap gap-3 py-4">
            <Button href={site.phone.tel} variant="outline" size="sm">Call Mariya</Button>
            <Button href={site.phone.sms} variant="outline" size="sm">Send a text</Button>
          </div>
        </nav>
      </Popover.Content>
    </Popover.Root>
  </div>
</header>

<style>
  .wordmark {
    font-family: var(--display-face);
    color: var(--primary);
    font-size: clamp(1.25rem, 2.7vw, 1.85rem);
    font-weight: 620;
    letter-spacing: -0.012em;
    line-height: 1.14;
  }
  .wordmark span {
    margin-top: 0.2rem;
  }
  @media (width < 24rem) {
    .wordmark {
      font-size: 1.14rem;
    }
  }
  @media (width >= 60rem) {
    header {
      display: grid;
      grid-template-columns: 1fr 8rem auto 8rem 1fr;
      gap: clamp(1.5rem, 3.5vw, 3rem);
      padding-block: 1.125rem;
    }
    header > a {
      grid-area: 1 / 3;
      text-align: center;
      flex-direction: column;
      gap: 0.5rem;
    }
    nav {
      display: contents;
    }
    nav a {
      justify-self: center;
    }
    nav a:first-child {
      justify-self: end;
    }
    nav :global([data-slot='button']) {
      justify-self: start;
    }
  }
</style>
