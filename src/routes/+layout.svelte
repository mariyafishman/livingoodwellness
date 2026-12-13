<script lang="ts">
  import './layout.css';
  import { ModeWatcher } from 'mode-watcher';
  import Header from '#lib/components/header.svelte';
  import Footer from '#lib/components/footer.svelte';
  import JsonLd from '#lib/components/json-ld.svelte';

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
  <link rel="icon" href="/favicon.png" type="image/png" sizes="96x96" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
</svelte:head>

<JsonLd />

<!-- Match the browser theme to the paper in layout.css. -->
<ModeWatcher
  defaultMode="light"
  themeColors={{ light: 'oklch(0.98784 0.00754 61.46)', dark: 'oklch(0.25362 0.03286 345.28)' }}
/>

<a
  href="#main"
  class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:font-semibold focus:text-primary-foreground"
>
  Skip to content
</a>

<div class="flex min-h-svh flex-col">
  <Header />
  <main id="main" class="flex-1">
    {@render children()}
  </main>

  <Footer />
</div>
