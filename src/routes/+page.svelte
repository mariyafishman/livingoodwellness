<script lang="ts">
  import SEO from '#lib/components/seo.svelte';
  import PageIntro from '#lib/components/page-intro.svelte';
  import SessionRates from '#lib/components/session-rates.svelte';
  import ServiceList from '#lib/components/service-list.svelte';
  import Steps from '#lib/components/steps.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import { site, membership, packages, quote } from '#lib/config/site.ts';

  const welcome =
    'For over 30 years, Mariya Fishman has helped people of all ages feel at home in their bodies. Visit her private massage studio in Hudson, MA.';
</script>

<SEO description={site.description} />

<PageIntro home title={site.tagline} lead={welcome}>
  <div class="actions welcome-actions">
    <Button href="/book">Book a session</Button>
    <a class="text-link" href="/services">Services & rates</a>
  </div>
</PageIntro>

<section class="wrap section-gap" aria-labelledby="services-title">
  <div class="spread">
    <div class="chapter">
      <h2 id="services-title" class="display-2">Massage tailored to you</h2>
      <p class="lead-sm">
        You choose the length of your visit. Mariya works with you to choose an approach, whether
        you're recovering from an injury, living with chronic pain or taking time to relax.
      </p>
      <a href="/services" class="text-link">Explore all services</a>
    </div>
    <ServiceList />
  </div>
</section>

<SessionRates />

<section class="wrap section-gap" aria-labelledby="meet-title">
  <div class="spread items-center">
    <blockquote class="panel illustrated">
      <div class="detail">
        <enhanced:img
          src="#lib/assets/willow-butterflies.jpg?w=240;480;720"
          sizes="(min-width: 40rem) 220px, 112px"
          alt=""
          loading="lazy"
        />
      </div>

      <div>
        <p class="statement">“{quote}”</p>
        <p class="mt-5 font-semibold">{site.practitioner.name}</p>
      </div>
    </blockquote>
    <div class="chapter">
      <h2 id="meet-title" class="display-2">Meet Mariya</h2>
      <p class="lead-sm">
        Mariya trained at the Muscular Therapy Institute in Cambridge. She sees seniors, athletes,
        children and parents in her home studio and volunteers on the Pan-Mass Challenge massage
        team each year. Sessions are available in English or Russian.
      </p>
      <a class="text-link" href="/about">Read Mariya’s story</a>
    </div>
  </div>
</section>

<section class="wrap section-gap" aria-labelledby="options">
  <div class="spread panel-alt">
    <div class="chapter">
      <h2 class="display-2" id="options">More ways to visit</h2>
      <p>Pay online or in person. Receipts are available for insurance reimbursement or HSA/FSA.</p>
    </div>
    <ul class="divide-y">
      <li class="pb-5">
        <h3 class="row-title">Six-session packages</h3>
        <p class="mt-1 mb-2">Prepaid sessions from {packages.items[0].price} per package.</p>
        <a href="/services#packages" class="text-link">Compare packages</a>
      </li>
      <li class="py-5">
        <h3 class="row-title">Monthly membership</h3>
        <p class="mt-1 mb-2">One 60-minute massage for {membership.price} per month.</p>
        <a href="/book" class="text-link">Join the membership</a>
      </li>
      <li class="flex flex-wrap gap-x-5 gap-y-3 pt-5">
        <a href="/services#bemer" class="text-link">Bemer sessions</a>
        <a href="/services#lifewave" class="text-link">LifeWave patches</a>
      </li>
    </ul>
  </div>
</section>

<Steps />

<style>
  .illustrated {
    display: flex;
    align-items: center;
    gap: clamp(1.5rem, 4vw, 3rem);
  }
  .detail {
    flex: none;
    overflow: hidden;
    width: 32%;
    aspect-ratio: 3 / 4;
    border-radius: 50%;
  }
  .detail :global(img) {
    width: 100%;
    height: 145%;
    object-fit: cover;
    object-position: 45% 10%;
  }
  @media (width < 40rem) {
    .illustrated {
      flex-direction: column;
    }
    .detail {
      width: 7rem;
      aspect-ratio: 1;
    }
  }
  @media (width < 27rem) {
    .welcome-actions {
      gap: 0.5rem 1rem;
    }
    .welcome-actions .text-link {
      font-size: 1rem;
    }
  }
  @media (width < 24rem) {
    .actions {
      flex-direction: column;
      align-self: stretch;
    }
    .actions :global([data-slot='button']) {
      width: 100%;
    }
  }
</style>
