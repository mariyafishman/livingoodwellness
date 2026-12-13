<script lang="ts">
  import { directionsUrl, site } from '#lib/config/site.ts';
  import Hours from '#lib/components/hours.svelte';
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
</script>

<section class="wrap section-gap" aria-labelledby="studio-title">
  <div class="spread panel-alt">
    <div class="chapter">
      <h2 id="studio-title" class="display-2">Visit the studio</h2>
      <address class="text-lg font-medium not-italic">
        {site.address.street}<br />
        {site.address.city}, {site.address.state}
        {site.address.zip}
      </address>
      <p>{site.address.note}</p>
      <a
        href={directionsUrl}
        target="_blank"
        rel="noopener"
        class="text-link inline-flex items-center gap-1"
      >
        Get directions <ArrowUpRightIcon class="size-4" aria-hidden="true" />
      </a>
    </div>
    <div class="flex w-full max-w-[29rem] flex-col gap-5 self-center justify-self-center">
      <h3 class="display-3 border-b pb-4">Studio hours</h3>
      <Hours />
    </div>
  </div>
</section>
