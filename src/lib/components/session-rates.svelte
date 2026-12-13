<script lang="ts">
  import Rates from '#lib/components/rates.svelte';
</script>

<section class="wrap section-gap" id="rates" aria-labelledby="rates-title">
  <div class="panel grid items-center gap-(--inset)">
    <div class="chapter">
      <h2 id="rates-title" class="display-2">Massage rates</h2>
      <p class="text-muted-foreground">One-on-one sessions with Mariya.</p>
    </div>
    <Rates />
  </div>
</section>
