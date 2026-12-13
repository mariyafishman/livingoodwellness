<script lang="ts">
  import SEO from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.ts';
  import Portrait from '#lib/components/portrait.svelte';
  import { inspiration, quote, site } from '#lib/config/site.ts';
</script>

<SEO
  title="About Mariya"
  description="Mariya Fishman has practiced massage therapy for over 30 years. Mechanical engineer turned bodyworker, originally from Minsk, Belarus, trained at the Muscular Therapy Institute in Cambridge, working from her home studio in Hudson, MA. Sessions in English or Russian."
/>

<section class="wrap mt-10 md:mt-14" aria-labelledby="mariya">
  <div class="spread items-center">
    <div class="chapter">
      <h1 id="mariya" class="display-1">Meet Mariya</h1>
      <p class="lead">
        A massage therapist for more than thirty years and a mechanical engineer for fifteen before
        that, Mariya sees clients in her home studio in Hudson, MA. Sessions are in English or
        Russian.
      </p>
      <p class="statement-sm mt-3">“{site.mission}”</p>
    </div>
    <Portrait />
  </div>
</section>

<article class="wrap section-gap">
  <div class="spread">
    <div class="chapter">
      <h2 class="display-2">In my own words</h2>
      <p class="text-muted-foreground">{site.practitioner.name}</p>
    </div>
    <div class="flex max-w-[42rem] flex-col gap-5 md:text-lg md:leading-relaxed">
      <p>
        I have been a massage therapist for more than thirty years. Before that I was a mechanical
        engineer for fifteen years, and before that I was a girl in Minsk, Belarus, who wanted to be
        a doctor. I came to America thirty-six years ago, trained at the Muscular Therapy Institute
        in Cambridge and found the work I was meant to do: helping people feel at home in their
        bodies.
      </p>
      <p>
        Seven years ago I fell and broke my leg, my wrist and my back. For a long time I could not
        work. What brought me back was the same thing I now offer my clients: patient hands-on care,
        good circulation, and the belief that the body knows how to heal when you give it what it
        needs.
      </p>
      <blockquote class="panel-alt my-3">
        <p class="statement-sm">“{quote}”</p>
      </blockquote>
      <h3 class="display-3 mt-4">Who I work with</h3>
      <p>
        Everyone from newborns to great-grandparents. My favorite clients are seniors who want to
        keep moving comfortably, athletes who want to recover faster and play longer, and parents
        who want to learn how to massage their babies. Every year I volunteer on the massage team at
        the Pan-Mass Challenge, working with cancer survivors.
      </p>
    </div>
  </div>

  <div class="spread panel section-gap">
    <div class="chapter">
      <h2 class="display-2">What “Livingood” means</h2>
    </div>
    <div class="flex max-w-[42rem] flex-col gap-5">
      <p>
        Livingood is a name before it is a motto. While I was recovering from my fall I found
        <a href={inspiration.website} target="_blank" rel="noopener" class="text-link"
          >{inspiration.name}</a
        >, and his teaching on real food, movement and letting the body heal itself gave me the push
        to get better and get back to work. When I opened the studio I named it after him, with
        gratitude.
      </p>
      <p>
        The name is also a reminder to live well, in balance: a healthy body, good food, and a clear
        mind. That balance is what I try to bring to every session.
      </p>

      <p class="font-semibold">Follow Dr. Livingood</p>
      <ul class="flex flex-wrap gap-x-5 gap-y-3">
        {#each inspiration.socials as social (social.href)}
          <li>
            <a href={social.href} target="_blank" rel="noopener" class="text-link">{social.label}</a
            >
          </li>
        {/each}
      </ul>
    </div>
  </div>

  <div class="spread section-gap">
    <div class="chapter">
      <h2 class="display-2">Come for a visit</h2>
    </div>
    <div class="chapter">
      <p class="lead-sm">
        Sessions are by appointment in my quiet home studio in Hudson, Massachusetts. We can talk in
        English or Russian, whichever is more comfortable for you.
      </p>
      <div class="actions">
        <Button href="/book">Book a session</Button>
        <a href="/services" class="text-link">Services & rates</a>
      </div>
      <div class="actions">
        <a href={site.phone.tel} class="text-link">Call {site.phone.display}</a>
        <a href={site.phone.sms} class="text-link">Text me</a>
      </div>
    </div>
  </div>
</article>
