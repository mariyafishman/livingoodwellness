<script lang="ts">
  import ArrowUpRightIcon from '@lucide/svelte/icons/arrow-up-right';
  import SEO from '#lib/components/seo.svelte';
  import PageIntro from '#lib/components/page-intro.svelte';
  import ServiceList from '#lib/components/service-list.svelte';
  import SessionRates from '#lib/components/session-rates.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import { massage, packages, membership, bemer, lifewave, goodToKnow } from '#lib/config/site.ts';
</script>

<SEO
  title="Services and rates"
  description="Massage therapy from {massage.sessions[0]
    .price}, six-session packages, an {membership.price} monthly membership, Bemer circulation sessions, and the LifeWave patches Mariya recommends. By appointment in Mariya Fishman's home studio in Hudson, MA."
/>

<PageIntro
  title="Services & rates"
  lead="Choose your session length. Mariya will work with you to decide which techniques to use that day."
>
  <nav
    aria-label="On this page"
    class="actions text-[0.9375rem] max-sm:grid max-sm:grid-cols-[auto_1fr] max-sm:gap-y-0"
  >
    <a href="#rates" class="text-link">Rates</a>
    <a href="#packages" class="text-link">Packages & membership</a>
    <a href="#bemer" class="text-link">Bemer</a>
    <a href="#lifewave" class="text-link">LifeWave</a>
  </nav>
</PageIntro>

<section class="wrap" aria-labelledby="massage-title">
  <div class="spread">
    <div class="chapter">
      <h2 id="massage-title" class="display-2">Massage therapy</h2>
      <p class="lead-sm">
        Mariya sees seniors, athletes, children and parents for relaxation, chronic pain and
        post-injury recovery.
      </p>
      <a class="text-link" href="/contact">Ask Mariya about a service</a>
    </div>
    <ServiceList />
  </div>
</section>

<SessionRates />

<section class="wrap section-gap" id="packages" aria-label="Packages and membership">
  <div class="spread items-start booking-options">
    <div class="chapter">
      <h2 class="display-2">Six-session packages</h2>
      <p class="text-muted-foreground">{packages.note}</p>
      <table class="w-full text-left tabular-nums">
        <caption class="sr-only">Prepaid package prices by length of each visit</caption>
        <thead class="text-sm text-muted-foreground">
          <tr>
            <th scope="col" class="pb-2 font-medium">Session</th>
            <th scope="col" class="pb-2 font-medium">Total</th>
            <th scope="col" class="pb-2 text-right font-medium">Savings</th>
          </tr>
        </thead>
        <tbody>
          {#each packages.items as { duration, price, savings } (duration)}
            <tr class="border-t">
              <th scope="row" class="py-3 font-medium">{duration}</th>
              <td class="py-3 text-lg font-semibold">{price}</td>
              <td class="py-3 text-right text-muted-foreground">{savings}</td>
            </tr>
          {/each}
        </tbody>
      </table>
      <Button href="/book">Buy a package</Button>
    </div>
    <div class="chapter panel">
      <h2 class="display-3">Monthly membership</h2>
      <p class="flex flex-wrap items-baseline gap-x-2">
        <span class="price">{membership.price}</span>
        <span>per {membership.period}</span>
      </p>
      <p>{membership.description}</p>
      <Button href="/book" variant="outline" class="mt-3">Join the membership</Button>
    </div>
  </div>
</section>

<section class="wrap section-gap" id="bemer" aria-labelledby="bemer-title">
  <div class="spread panel-alt">
    <div class="chapter">
      <h2 id="bemer-title" class="display-2">{bemer.name}</h2>
      <p class="flex flex-wrap items-baseline gap-2">
        <span class="price-sm">{bemer.price}</span> for {bemer.duration}
      </p>
    </div>
    <div class="chapter">
      <p>{bemer.description}</p>
      <p>Book a half hour on the mat on its own or alongside a massage.</p>
      <Button href="/book">Book a Bemer session</Button>
      <p class="text-sm text-muted-foreground">{bemer.disclaimer}</p>
    </div>
  </div>
</section>

<section class="wrap section-gap" id="lifewave" aria-labelledby="lifewave-title">
  <div class="spread">
    <div class="chapter">
      <h2 id="lifewave-title" class="display-2">{lifewave.name}</h2>
      <p>{lifewave.description}</p>
    </div>
    <div class="chapter">
      <Button href={lifewave.url} target="_blank" rel="noopener" variant="outline">
        Order from LifeWave
        <ArrowUpRightIcon data-icon="inline-end" aria-hidden="true" />
      </Button>
      <p class="text-sm text-muted-foreground">{lifewave.disclaimer}</p>
    </div>
  </div>
</section>

<section class="wrap section-gap" aria-labelledby="know-title">
  <div class="spread">
    <div class="chapter">
      <h2 id="know-title" class="display-2">Before your visit</h2>
      <a href="/contact" class="text-link">Studio hours & directions</a>
    </div>
    <ul class="divide-y border-y">
      {#each goodToKnow as item (item)}
        <li class="py-4">{item}</li>
      {/each}
    </ul>
  </div>
</section>
