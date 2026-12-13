<script lang="ts">
  import { massage } from '#lib/config/site.ts';
</script>

<ul class="@container divide-y border-y">
  {#each massage.modalities as { name, tagline } (name)}
    <li
      class="flex flex-col gap-1 py-4 @min-[30rem]:flex-row @min-[30rem]:items-baseline @min-[30rem]:justify-between"
    >
      <span class="row-title">{name}</span>
      <span class="text-[0.9375rem] text-muted-foreground">{tagline}</span>
    </li>
  {/each}
</ul>
