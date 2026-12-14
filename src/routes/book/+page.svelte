<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import SEO from '#lib/components/seo.svelte';
  import PageIntro from '#lib/components/page-intro.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import Steps from '#lib/components/steps.svelte';
  import Visit from '#lib/components/visit.svelte';
  import { site } from '#lib/config/site.ts';
</script>

<SEO
  title="Book Massage Therapy in Hudson, MA"
  description="Call or text Mariya Fishman at {site.phone
    .display} to schedule massage therapy in Hudson, MA. See how to prepare for your first visit."
/>

<PageIntro
  title="Book a session"
  lead="Call or text Mariya to find a time that works for you. All visits are by appointment in Hudson, MA."
/>

<section class="wrap" aria-label="Booking options">
  <div class="spread booking-options">
    <div class="chapter panel">
      <h2 class="display-3">Book online</h2>
      <p>Choose a session, a six-session package or a monthly membership on MassageBook.</p>
      <p class="text-sm text-muted-foreground">Online booking is coming soon.</p>
      <div class="mt-auto pt-2">
        <Button href={site.bookingUrl} target="_blank" rel="noopener">
          Book on MassageBook
          <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>
    </div>
    <div class="chapter panel-alt">
      <h2 class="display-3">Talk to Mariya</h2>
      <p>
        Call or text {site.phone.display}. Mariya can help you choose a service and find a time.
      </p>
      <div class="actions mt-auto pt-2">
        <Button href={site.phone.tel} variant="outline">Call Mariya</Button>
        <a href={site.phone.sms} class="text-link">Send a text</a>
      </div>
    </div>
  </div>
  <p class="mt-6 text-muted-foreground">
    <a href="/services#rates" class="text-link">Check rates</a> before booking. Receipts are available
    for insurance reimbursement or HSA/FSA.
  </p>
</section>

<Steps />
<Visit />
