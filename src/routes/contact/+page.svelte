<script lang="ts">
  import SEO from '#lib/components/seo.svelte';
  import PageIntro from '#lib/components/page-intro.svelte';
  import Visit from '#lib/components/visit.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import { site } from '#lib/config/site.ts';
</script>

<SEO
  title="Contact"
  description="Call or text Mariya Fishman at 978-493-6171, or email. Livingood Wellness Center is a home studio at 157 Marlboro Street, Hudson, MA 01749. By appointment only."
/>

<PageIntro
  title="Contact Mariya"
  lead="A call or text is the quickest way to reach Mariya. She replies between sessions."
/>

<section class="wrap" aria-label="Ways to reach Mariya">
  <div class="spread panel">
    <div class="chapter">
      <h2 class="display-3">Call or text</h2>
      <a class="price-sm" href={site.phone.tel}>{site.phone.display}</a>
      <div class="actions mt-auto">
        <Button href={site.phone.tel}>Call Mariya</Button>
        <a href={site.phone.sms} class="text-link">Send a text</a>
      </div>
    </div>
    <div class="chapter min-w-0">
      <h2 class="display-3">Email</h2>
      <a href="mailto:{site.email}" class="text-link max-w-full sm:text-lg">{site.email}</a>
      <p class="mt-auto">
        For questions that can wait a day. To <a class="text-link" href="/book">book a session</a>,
        call or text Mariya.
      </p>
    </div>
  </div>
</section>

<Visit />
