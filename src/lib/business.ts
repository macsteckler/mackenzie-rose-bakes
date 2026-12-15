/**
 * Business facts shared by structured data (JSON-LD) and /llms.txt, so search
 * engines and AI assistants see one consistent description of the business.
 *
 * Prices and policies here must match the visible copy on /services and the
 * service landing pages — update both together.
 */
import {
  BASE_NEIGHBORHOODS,
  DELIVERY_BOROUGHS,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  sitePath,
} from "@/lib/site";
import { BLOG_POSTS } from "@/lib/blog";

export const BAKERY_ID = `${SITE_URL}/#bakery` as const;
export const FOUNDER_ID = `${SITE_URL}/#founder` as const;
export const WEBSITE_ID = `${SITE_URL}/#website` as const;

export const BUSINESS_SUMMARY =
  "Mackenzie Rose Bakes is a custom cake studio in New York City run by cake artist Mackenzie, based in Midtown East and the Upper East Side of Manhattan. Every cake is made to order from scratch — birthday cakes, wedding cakes, vintage-style piped cakes, cupcakes, and custom cookie assortments — with delivery to all five NYC boroughs." as const;

export const FOUNDER = {
  name: "Mackenzie",
  jobTitle: "Cake Artist & Founder",
  description:
    "NYC cake artist behind Mackenzie Rose Bakes. Pastry cook at Gramercy Tavern and student at the Institute of Culinary Education (ICE) in New York City.",
  worksFor: "Gramercy Tavern",
  studiesAt: "Institute of Culinary Education",
} as const;

/** Third-party business profiles — corroborate the business for search engines and AI. */
export const BUSINESS_LISTINGS = [
  "https://www.zola.com/wedding-vendors/wedding-cakes-desserts/mackenzie-rose-bakes",
  "https://thefrontporch.store/shop/mackenzie-rose-bakes-new-york-ny",
] as const;

export const OFFERINGS = [
  {
    name: "Custom Birthday & Celebration Cakes",
    path: "/custom-cakes",
    minPrice: 115,
    priceLabel: "from $115",
    leadTime: "2–3 weeks' notice recommended",
    description:
      "Personalized single- and multi-tier cakes (one to six tiers), including vintage-style piped cakes, heart cakes, milestone and themed cakes.",
  },
  {
    name: "Wedding Cakes",
    path: "/wedding-cakes",
    minPrice: 300,
    priceLabel: "from $300",
    leadTime: "4–6 weeks' notice recommended",
    description:
      "Tiered wedding cakes with a complimentary tasting consultation, hand-piped buttercream detail, cutting and dessert cake options, and delivery & setup at NYC venues.",
  },
  {
    name: "Corporate & Office Cakes",
    path: "/corporate-cakes",
    priceLabel: "custom quote",
    leadTime: "2–3 weeks' notice recommended",
    description:
      "Scheduled and recurring office cake delivery: employee birthday cakes, office celebrations, client gifts, and bulk orders delivered to office buildings across NYC, with bulk discounts.",
  },
  {
    name: "Cupcakes",
    path: "/services#cupcakes",
    minPrice: 45,
    priceLabel: "from $45 per dozen",
    leadTime: "2–3 weeks' notice recommended",
    description: "Custom-decorated cupcakes in any flavor, for parties and events.",
  },
  {
    name: "Custom Cookie Assortments",
    path: "/services#cookie-assortment",
    minPrice: 36,
    priceLabel: "from $36 per dozen",
    leadTime: "2–3 weeks' notice recommended",
    description: "Curated assortments of custom cookies for any occasion.",
  },
] as const;

export const POLICIES = [
  "Ordering: submit a request at " + sitePath("/order") + " with date, guest count, flavors, and design ideas (up to five inspiration photos or links). Replies within 24 hours.",
  "Deposit: a 50% non-refundable deposit secures the date; the balance is due one week before the event.",
  "Delivery: anywhere in New York City (" + DELIVERY_BOROUGHS.join(", ") + "); fees vary by distance. Pickup is also available.",
  "Dietary: gluten-free, dairy-free, and egg-free options are available. The kitchen handles common allergens.",
  "Tastings: complimentary for wedding clients; tasting boxes for other orders for a small fee.",
  "Last-minute orders are sometimes possible — ask.",
] as const;

/** Site-wide Bakery + founder + website graph, rendered in the root layout. */
export function businessJsonLd() {
  const placeId = process.env.GOOGLE_PLACE_ID;
  const phone = process.env.BUSINESS_PHONE;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { "@id": BAKERY_ID },
      },
      {
        "@type": "Bakery",
        "@id": BAKERY_ID,
        name: SITE_NAME,
        description: BUSINESS_SUMMARY,
        url: SITE_URL,
        image: `${SITE_URL}/opengraph-image`,
        logo: `${SITE_URL}/mackenzielogobackground.jpg`,
        ...(phone ? { telephone: phone } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: "New York",
          postalCode: "10022",
          addressRegion: "NY",
          addressCountry: "US",
        },
        areaServed: DELIVERY_BOROUGHS.map((name) => ({
          "@type": "AdministrativeArea",
          name: `${name}, New York City`,
        })),
        servesCuisine: "Bakery",
        priceRange: "$$",
        founder: { "@id": FOUNDER_ID },
        knowsAbout: [
          "Custom cakes",
          "Birthday cakes",
          "Wedding cakes",
          "Vintage-style piped buttercream cakes",
          "Heart-shaped cakes",
          "Cupcakes",
          "Custom cookies",
        ],
        sameAs: [
          ...SOCIAL_LINKS.map((s) => s.url),
          ...BUSINESS_LISTINGS,
          ...(placeId ? [`https://www.google.com/maps/place/?q=place_id:${placeId}`] : []),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Custom cakes and baked goods",
          itemListElement: OFFERINGS.map((o) => ({
            "@type": "Offer",
            url: sitePath(o.path),
            itemOffered: { "@type": "Service", name: o.name, description: o.description },
            ...("minPrice" in o
              ? {
                  priceSpecification: {
                    "@type": "PriceSpecification",
                    minPrice: o.minPrice,
                    priceCurrency: "USD",
                  },
                }
              : {}),
          })),
        },
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: FOUNDER.name,
        jobTitle: FOUNDER.jobTitle,
        description: FOUNDER.description,
        url: sitePath("/about"),
        worksFor: [
          { "@id": BAKERY_ID },
          { "@type": "Restaurant", name: FOUNDER.worksFor },
        ],
        affiliation: { "@type": "EducationalOrganization", name: FOUNDER.studiesAt },
        sameAs: SOCIAL_LINKS.map((s) => s.url),
      },
    ],
  };
}

/** Plain-markdown site summary served at /llms.txt for AI assistants and agents. */
export function llmsTxt(): string {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${BUSINESS_SUMMARY}`,
    "",
    `- Location: ${BASE_NEIGHBORHOODS}, Manhattan, New York, NY 10022 (home-based studio; no storefront — order ahead)`,
    `- Service area: delivery to all five boroughs — ${DELIVERY_BOROUGHS.join(", ")}; pickup available`,
    `- Baker: ${FOUNDER.name} — ${FOUNDER.description}`,
    `- How to order: ${sitePath("/order")}`,
    `- Social: ${SOCIAL_LINKS.map((s) => `${s.label} ${s.handle} (${s.url})`).join("; ")}`,
    "",
    "## Offerings and starting prices",
    "",
    ...OFFERINGS.map(
      (o) => `- [${o.name}](${sitePath(o.path)}): ${o.priceLabel}; ${o.leadTime}. ${o.description}`
    ),
    "",
    "## Policies",
    "",
    ...POLICIES.map((p) => `- ${p}`),
    "",
    "## Pages",
    "",
    `- [Home](${SITE_URL}): overview, featured cakes, Google reviews`,
    `- [Services & pricing](${sitePath("/services")}): every service with prices and FAQs`,
    `- [Custom cakes](${sitePath("/custom-cakes")})`,
    `- [Wedding cakes](${sitePath("/wedding-cakes")})`,
    `- [Corporate & office cakes](${sitePath("/corporate-cakes")})`,
    `- [Portfolio](${sitePath("/portfolio")}): photos of recent cakes with descriptions`,
    `- [About Mackenzie](${sitePath("/about")})`,
    `- [Order request form](${sitePath("/order")})`,
    "",
    "## Guides",
    "",
    ...BLOG_POSTS.map((post) => `- [${post.title}](${sitePath(`/blog/${post.slug}`)}): ${post.description}`),
    "",
  ];
  return lines.join("\n");
}
