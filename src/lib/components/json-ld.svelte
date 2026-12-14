<script lang="ts">
  import { page } from '$app/state';
  import { site, openingHours, massage, bemer } from '#lib/config/site.ts';

  /** schema.org LocalBusiness for the studio, as its closest subtype. Rendered once from the layout. */
  const business = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    telephone: site.phone.e164,
    email: site.email,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.png`,
    priceRange: `${massage.sessions[0].price} - ${bemer.price}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: 'US',
    },
    areaServed: `${site.address.city}, ${site.address.state}`,
    openingHoursSpecification: openingHours.map(({ days, opens, closes }) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: days,
      opens,
      closes,
    })),
    founder: {
      '@type': 'Person',
      name: site.practitioner.name,
      jobTitle: site.practitioner.title,
      url: `${site.url}/about`,
    },
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: `${site.url}/`,
    publisher: { '@id': business['@id'] },
  };

  function jsonLd(data: object) {
    // Escape `<` so the JSON can never close the script tag early.
    const json = JSON.stringify(data).replaceAll('<', '\\u003c');
    return `<script type="application/ld+json">${json}<\/script>`;
  }
</script>

<svelte:head>
  {@html jsonLd(business)}
  {#if page.url.pathname === '/'}
    {@html jsonLd(website)}
  {/if}
</svelte:head>
