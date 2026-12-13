<script lang="ts">
  import type { Snippet } from 'svelte';
  import Portrait from '#lib/components/portrait.svelte';
  let {
    title,
    lead,
    home = false,
    children,
  }: { title: string; lead: string; home?: boolean; children?: Snippet } = $props();
</script>

{#snippet flowers()}
  <enhanced:img
    src="#lib/assets/magnolia.png?w=160;320;640;960"
    sizes="(min-width: 75rem) 290px, (min-width: 58rem) 24vw, 104px"
    alt=""
    class="block size-full object-contain"
    fetchpriority="low"
  />
{/snippet}

<div class="intro" class:home>
  <div class="wrap composition">
    <div class="sprig left">{@render flowers()}</div>
    <div class="sprig right">{@render flowers()}</div>
    {#if home}
      <div class="portrait-row">
        <Portrait small />
        <div class="wing purple">
          <enhanced:img
            src="#lib/assets/plum-cutout.png?w=144;288;432"
            sizes="(min-width: 58rem) 124px, min(17vw, 84px)"
            alt=""
            fetchpriority="low"
          />
        </div>
        <div class="wing orange">
          <enhanced:img
            src="#lib/assets/coral-cutout.png?w=144;288;432"
            sizes="(min-width: 58rem) 136px, min(19vw, 92px)"
            alt=""
            fetchpriority="low"
          />
        </div>
      </div>
    {/if}
    <div class="copy">
      <h1 class="display-1">{title}</h1>
      <p class="lead">{lead}</p>
      {@render children?.()}
    </div>
  </div>
</div>

<style>
  .intro {
    text-align: center;
    overflow-x: clip;
  }
  .intro:not(.home) {
    margin-bottom: calc(var(--space) * 0.72);
  }
  .composition,
  .copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: clamp(1.25rem, 2vw, 1.75rem);
  }
  .composition {
    position: relative;
    padding-block: clamp(2rem, 3.6vw, 3.25rem) 1rem;
  }
  .portrait-row {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    --inset-wing: 16%;
  }
  .copy {
    width: 70%;
  }
  .home .copy {
    width: 66%;
  }
  .copy p {
    max-width: 36rem;
    text-wrap: balance;
  }
  h1 {
    color: var(--primary);
  }
  .home h1 {
    font-size: clamp(2.95rem, 6.8vw, 5rem);
  }
  @media (width < 30rem) {
    .home h1 {
      font-size: clamp(1.875rem, 10vw, 2.95rem);
    }
  }
  .sprig,
  .wing {
    position: absolute;
    pointer-events: none;
  }
  .sprig {
    width: 23%;
    aspect-ratio: 1;
    bottom: 0;
  }
  .home .sprig {
    width: 27%;
    bottom: 9%;
  }
  .left {
    left: -9%;
    transform: rotate(-20deg);
  }
  .right {
    right: -9%;
    transform: scaleX(-1) rotate(-20deg);
  }
  .wing {
    width: 11.5%;
  }
  .purple {
    left: var(--inset-wing);
    transform: rotate(22deg);
  }
  .orange {
    right: var(--inset-wing);
    /* The coral wings fill less of their transparent canvas. */
    transform: rotate(-22deg) scale(1.08);
  }
  @media (width < 58rem) {
    .composition {
      padding-bottom: 0;
    }
    .portrait-row {
      --inset-wing: clamp(7%, 25% - 4.5rem, 16%);
    }
    .copy,
    .home .copy {
      width: 100%;
    }
    .intro:not(.home) .sprig {
      display: none;
    }
    .home .sprig {
      width: clamp(5rem, 14vw, 6.5rem);
      top: min(17vw + 2rem, 6.5rem);
      bottom: auto;
    }
    .left {
      left: -4%;
    }
    .right {
      right: -4%;
    }
    .wing {
      width: min(17vw, 5.25rem);
      top: -0.5rem;
    }
  }
</style>
