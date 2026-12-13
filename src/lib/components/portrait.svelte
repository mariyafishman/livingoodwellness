<script lang="ts">
  import { site } from '#lib/config/site.ts';
  let { small = false }: { small?: boolean } = $props();
</script>

<figure class="flex flex-col items-center gap-4 text-center">
  <div class="frame" class:small>
    <!-- Static sizes let enhanced-img generate width descriptors for both slots. -->
    {#if small}
      <enhanced:img
        src="#lib/assets/mariya.jpg?w=144;288;432"
        sizes="144px"
        alt={site.practitioner.name}
        class="size-full rounded-[inherit] object-cover object-[50%_22%]"
        fetchpriority="high"
        loading="eager"
      />
    {:else}
      <enhanced:img
        src="#lib/assets/mariya.jpg"
        sizes="min(74vw, 368px)"
        alt={site.practitioner.name}
        class="size-full rounded-[inherit] object-cover object-[50%_22%]"
        fetchpriority="high"
        loading="eager"
      />
    {/if}
  </div>
  {#if !small}
    <figcaption class="flex flex-col gap-0.5 leading-snug">
      <span class="row-title">{site.practitioner.name}</span>
      <span class="text-[0.9375rem] text-muted-foreground">{site.practitioner.title}</span>
    </figcaption>
  {/if}
</figure>

<style>
  .frame {
    position: relative;
    aspect-ratio: 1;
    width: min(100%, 74vw, 23rem);
    border-radius: 50%;
    border: 2px solid var(--gold);
    padding: 0.375rem;
    background: var(--background);
  }
  .frame :global(picture) {
    position: absolute;
    inset: 0.375rem;
    border-radius: inherit;
  }
  .small {
    width: 9rem;
  }
</style>
