<script lang="ts">
  import { howItWorks } from '#lib/config/site.ts';
</script>

<section class="wrap section-gap" aria-labelledby="visit">
  <div class="flex flex-col gap-7">
    <h2 id="visit" class="display-2 text-center">Your first visit</h2>
    <ol class="grid gap-x-9 md:grid-cols-3">
      {#each howItWorks as { title, text }, index (title)}
        <li class="flex items-start gap-4 border-t py-5">
          <span aria-hidden="true" class="display-3 step-number text-primary">{index + 1}</span>
          <div class="flex flex-col gap-2">
            <h3 class="row-title">{title}</h3>
            <p class="text-muted-foreground">{text}</p>
          </div>
        </li>
      {/each}
    </ol>
  </div>
</section>
