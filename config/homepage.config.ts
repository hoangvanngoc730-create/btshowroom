/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["tv","projector","review"],
    guides: ["home-cinema","guide","setup"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'TV, Projector & Home Cinema Reviews',
    heroFallbackDescription: 'The big screens compared: OLED, QLED, projectors and home cinema gear.',
    heroCtaText: 'Read The Review',

    featuredEyebrow: 'Test Bench',
    featuredTitle: 'Top Picks This Month',

    destinationsEyebrow: 'Screens',
    destinationsTitle: 'Latest Screen Reviews',
    destinationsSubtitle: 'OLED, QLED and projectors from our test bench',

    guidesEyebrow: 'Set Up',
    guidesTitle: 'Home Cinema Setup Guides',

    latestEyebrow: 'New',
    latestTitle: 'Latest AV Articles',

    emptyStateTitle: 'Opening The Showroom',
    emptyStateDescription: 'Our AV testers are calibrating the first reviews. Doors open soon.',

    newsletterTitle: 'Better Picture, Better Sound',
    newsletterDescription: 'Screen reviews and setup guides, straight to your inbox',
  },
};
