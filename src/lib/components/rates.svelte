<script lang="ts">
  import { massage } from '#lib/config/site.ts';
  import ArrowRightIcon from '@lucide/svelte/icons/arrow-right';
</script>

<ul class="rates">
  {#each massage.sessions as { duration, price } (duration)}
    <li>
      <a
        href="/book"
        aria-label="Book a {duration} massage for {price}"
        class="group flex items-center gap-3 py-4 transition-colors hover:text-primary-hover"
      >
        <span class="duration font-medium tabular-nums">{duration.replace('min', 'minutes')}</span>
        <span class="price-sm">{price}</span>
        <span class="inline-flex items-center gap-2 font-semibold">
          <span class="book text-sm">Book</span>
          <ArrowRightIcon
            aria-hidden="true"
            class="size-5 text-primary transition-transform group-hover:translate-x-1"
          />
        </span>
      </a>
    </li>
  {/each}
</ul>

<style>
  .rates {
    display: grid;
    container-type: inline-size;
  }
  li {
    border-top: 1px solid var(--border);
  }
  .duration {
    margin-right: auto;
  }
  .book {
    display: none;
  }
  @media (width < 24rem) {
    .rates .price-sm {
      font-size: 1.65rem;
    }
  }
  @container (width >= 21rem) {
    .book {
      display: inline;
    }
  }
  @media (width >= 48rem) {
    .rates {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .rates li {
      border-top: 0;
      padding-inline: 0.5rem;
    }
    .rates li + li {
      border-left: 1px solid var(--border);
    }
    .rates a {
      display: grid;
      justify-items: center;
      padding-block: 0.25rem;
      gap: 0.375rem;
    }
    .rates .price-sm {
      font-size: clamp(2.5rem, 4vw, 3.75rem);
    }
    .rates .book {
      display: inline;
    }
    .duration {
      margin-right: 0;
    }
  }
</style>
