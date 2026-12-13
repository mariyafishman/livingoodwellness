<script lang="ts">
  import { hours } from '#lib/config/site.ts';
</script>

<dl class="flex flex-col gap-2 text-[0.9375rem] leading-normal tabular-nums">
  {#each hours as { days, time } (days)}
    <div class="flex flex-wrap justify-between gap-x-3 gap-y-0.5">
      <dt class="font-medium">{days}</dt>
      <dd>{time}</dd>
    </div>
  {/each}
</dl>
