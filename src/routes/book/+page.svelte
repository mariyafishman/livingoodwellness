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
  title="Book a session"
  description="Call or text {site.phone.display} to book massage therapy or a Bemer session with Mariya Fishman in Hudson, MA. By appointment only."
/>

<PageIntro
  title="Book a session"
  lead={site.onlineBookingEnabled
    ? 'Choose a time online or contact Mariya directly. All visits are by appointment in Hudson, MA.'
    : 'Online booking through MassageBook is coming soon. For now, call or text Mariya to book.'}
/>

<section class="wrap" aria-label="Booking options">
  <div class="spread" class:booking-options={site.onlineBookingEnabled}>
    {#if site.onlineBookingEnabled}
      <div class="chapter panel">
        <h2 class="display-3">Book online</h2>
        <p>Choose a session, a six-session package or a monthly membership on MassageBook.</p>
        <div class="mt-auto pt-2">
          <Button href={site.bookingUrl} target="_blank" rel="noopener">
            Book on MassageBook
            <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
          </Button>
        </div>
      </div>
    {/if}
    <div class="chapter panel-alt">
      <h2 class="display-3">Talk to Mariya</h2>
      <p>
        Call or text {site.phone.display} to schedule a session, buy a six-session package or join
        the monthly membership.
      </p>
      <div class="actions mt-auto pt-2">
        <Button href={site.phone.tel} variant={site.onlineBookingEnabled ? 'outline' : 'default'}>
          Call Mariya
        </Button>
        <a href={site.phone.sms} class="text-link">Send a text</a>
      </div>
    </div>
  </div>
  <p class="booking-note mt-6 text-muted-foreground">
    <a href="/services#rates" class="text-link">Check rates</a> before booking. Receipts are available
    for insurance reimbursement or HSA/FSA.
  </p>
</section>

<Steps />
<Visit />
