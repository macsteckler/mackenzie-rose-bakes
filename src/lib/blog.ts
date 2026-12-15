/**
 * Blog posts / search landing pages. These are intentionally not linked from
 * the nav or footer — they're discovered through Google (via the sitemap) and
 * /llms.txt, and link to each other through the "More guides" section.
 * To add a post, append an entry; the route, sitemap, and structured data
 * are generated from this list.
 */
export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description — keep under ~155 characters. */
  description: string;
  /** ISO date (YYYY-MM-DD). */
  published: string;
  updated?: string;
  intro: string[];
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
  /** Portfolio photos whose description matches are shown in the article. */
  photoMatch: RegExp;
  /** Where the closing call-to-action points. */
  cta: { label: string; href: string };
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "custom-birthday-cakes-nyc",
    title: "Custom Birthday Cakes in NYC: How to Order the Perfect Cake",
    description:
      "A New York City baker's guide to ordering a custom birthday cake — timing, pricing, sizes, flavor and design ideas, and delivery across all five boroughs.",
    published: "2026-11-01",
    intro: [
      "A birthday cake is usually the centerpiece of the party — the moment everyone gathers, sings, and pulls out their phones. If you're planning a celebration in New York City and want something more personal than a bakery-case cake, a custom birthday cake is the way to go.",
      "I'm Mackenzie, a cake artist based in Midtown East and the Upper East Side. Here's everything I tell clients about ordering a custom birthday cake in NYC, from how far ahead to book to how to pick flavors and a design you'll love.",
    ],
    sections: [
      {
        heading: "How far in advance should you order?",
        paragraphs: [
          "For most custom birthday cakes, plan on at least 2–3 weeks' notice. That leaves time to talk through your design, confirm flavors, and lock in your date. Weekends and holiday periods book up first, so earlier is always better.",
          "Need something sooner? Last-minute orders are sometimes possible — reach out and ask. The worst answer is a friendly no.",
        ],
      },
      {
        heading: "How much does a custom birthday cake cost in NYC?",
        paragraphs: [
          "Custom birthday cakes from Mackenzie Rose Bakes start at $115. The final price depends on three things: size (how many people you're feeding), the number of tiers, and how detailed the design is. A simple single-tier cake with piped lettering will cost less than a multi-tier cake with hand-piped florals and custom toppers.",
          "When you submit an order request, you can choose a budget range so we can design something that fits it.",
        ],
      },
      {
        heading: "Choosing the right size",
        paragraphs: [
          "Start with your guest count. As one example, a 6-inch, two-tier cake serves about 8 people — perfect for an intimate dinner or a small group of friends. For bigger parties, we can go up in diameter or add tiers (we make cakes from one to six tiers).",
          "Just tell us roughly how many guests you're expecting on the order form and we'll recommend a size.",
        ],
      },
      {
        heading: "Birthday cake flavor ideas",
        paragraphs: [
          "Every cake is made from scratch, and you can choose any flavor or combination. A few favorites from recent birthday orders:",
        ],
        list: [
          "Red velvet with cream cheese filling",
          "Chocolate cake with chocolate ganache and chocolate Swiss meringue buttercream",
          "Chocolate with raspberry jam and Swiss meringue buttercream",
          "White chocolate cake filled with fresh strawberries",
          "Berry chantilly with whipped cream",
          "Coconut cake with white buttercream",
          "Funfetti — always a crowd-pleaser",
        ],
      },
      {
        heading: "Birthday cake design ideas we love",
        paragraphs: [
          "The best designs usually start with something personal — a favorite color, a hobby, or a milestone. Some recent birthday cakes for inspiration:",
        ],
        list: [
          "Vintage-style piped cakes with ruffled borders, bows, and pearl sprinkles",
          "Heart-shaped cakes with vintage piping and candy jewels",
          "Milestone cakes — lots of 25th birthdays with piped numbers and spiral candles",
          "Themed cakes, like a golf cake with buttercream grass, a sand trap, and \"It's Par-Tee Time\" lettering",
          "Artist-inspired cakes with a hand-painted design",
          "Bold and moody — a matte black cake with gold writing",
          "Party-ready colors with hot pink and orange ruffles and mini disco ball toppers",
        ],
      },
      {
        heading: "Pickup and delivery across NYC",
        paragraphs: [
          "We're based in Midtown East and the Upper East Side and deliver birthday cakes anywhere in New York City — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Delivery fees vary by distance, and pickup is also available.",
        ],
      },
      {
        heading: "How to order your custom birthday cake",
        list: [
          "Fill out the order request form with your date, guest count, flavors, and design ideas.",
          "Upload up to five inspiration photos or paste links from Pinterest or Instagram.",
          "Hear back within 24 hours to talk through details and confirm availability.",
          "Secure your date with a 50% deposit — the balance is due one week before your event.",
          "Pick up your cake or have it delivered, and enjoy the party.",
        ],
      },
    ],
    faqs: [
      {
        q: "How far in advance should I order a custom birthday cake in NYC?",
        a: "Plan on at least 2–3 weeks' notice for most custom birthday cakes. Last-minute orders are sometimes possible, so it's always worth asking.",
      },
      {
        q: "How much does a custom birthday cake cost?",
        a: "Custom birthday cakes from Mackenzie Rose Bakes start at $115. Pricing depends on size, number of tiers, and design detail.",
      },
      {
        q: "Do you deliver birthday cakes in NYC?",
        a: "Yes — we deliver anywhere in New York City, including Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Pickup is also available.",
      },
      {
        q: "Can I send a photo of a cake I like?",
        a: "Yes. The order form lets you upload up to five inspiration photos or share links from Pinterest or Instagram.",
      },
    ],
    photoMatch: /birthday/i,
    cta: { label: "Request Your Birthday Cake", href: "/order?service=Birthday%20Cake" },
  },
  {
    slug: "vintage-cakes-nyc",
    title: "Vintage Cakes in NYC: Piped Buttercream & Vintage Heart Cakes",
    description:
      "Vintage-style piped cakes and vintage heart cakes made to order in NYC — ruffles, garlands, bows, and cherries. Prices, ideas, and delivery in all 5 boroughs.",
    published: "2026-12-15",
    intro: [
      "Vintage cakes are having a moment — and they're my favorite thing to make. Think ruffled borders, piped garlands, tiny bows, cherries on top, and a little bit of drama. They look like they came out of a 1970s cookbook, in the best way.",
      "I'm Mackenzie, a cake artist based in Midtown East and the Upper East Side. Every vintage cake I make is designed from scratch around your colors, your occasion, and your message, then delivered anywhere in New York City.",
    ],
    sections: [
      {
        heading: "What is a vintage cake?",
        paragraphs: [
          "A vintage cake is all about the piping. Instead of a smooth, minimal finish, the cake is covered in layers of decorative piped work — shell borders, ruffles, swags and garlands, rosettes, and scalloped edges — often finished with bows, pearl sprinkles, fresh cherries, or a handwritten message. The style is sometimes called Lambeth-style piping.",
          "Most of my vintage cakes are piped in Swiss meringue buttercream. For cakes that need more structure — like tiered wedding cakes — I also pipe in royal icing over fondant, which holds very fine detail.",
        ],
      },
      {
        heading: "Vintage heart cakes",
        paragraphs: [
          "A heart-shaped vintage cake is one of the most requested designs right now — for birthdays, anniversaries, Valentine's Day, and engagements. A recent favorite was a white heart-shaped 25th birthday cake with vintage piping and colorful candy jewels, with chocolate cake, raspberry jam, and Swiss meringue buttercream inside.",
          "Prefer a round cake? A piped heart on top gives the same feel — like a chai tea cake with cinnamon buttercream, a white piped heart, and pearl details I made for Thanksgiving. Any color, any message on top.",
        ],
      },
      {
        heading: "Vintage cake ideas from my kitchen",
        paragraphs: ["Every design is custom, but here are some recent vintage cakes for inspiration:"],
        list: [
          "Pale pink 25th birthday cake with pink ribbon bows, pearl sprinkles, and burgundy candles",
          "Coconut cake with fresh raspberry jam and red, pink, and navy piped borders, garlands, and fresh cherries",
          "Tall lavender layer cake with purple and white piped borders, rosettes, and green leaf accents",
          "Hot pink and orange funfetti cake with piped ruffles, silver sprinkles, and mini disco ball toppers",
          "Two-tier ivory cake with piped buttercream garlands and fresh strawberries",
          "Strawberry shortcake in whipped cream frosting with fresh strawberries and red ribbon bows",
          "Berry chantilly cake with ruffled piping, a white bow, pearl sprinkles, and a gold candle",
          "Two-tier black and white wedding cake with vintage piping, black bows, and script writing",
        ],
      },
      {
        heading: "Flavors",
        paragraphs: [
          "Vintage is a decorating style, so it works with any flavor. Recent vintage cakes have included red velvet with cream cheese filling, coconut with raspberry jam, chocolate with raspberry jam, funfetti, berry chantilly, chai with cinnamon buttercream, and lemon with lemon cream cheese frosting. Gluten-free, dairy-free, and egg-free options are available.",
        ],
      },
      {
        heading: "Sizes and pricing",
        paragraphs: [
          "Custom vintage cakes start at $115. Price depends on size, number of tiers, and how much piping the design calls for. As a guide, a 6-inch, two-tier cake feeds about 8 people, and I make cakes from one to six tiers. Vintage-style wedding cakes start at $300.",
        ],
      },
      {
        heading: "How to order a vintage cake in NYC",
        list: [
          "Send a request with your date, guest count, flavors, and colors.",
          "Upload up to five inspiration photos or paste Pinterest or Instagram links.",
          "Hear back within 24 hours to talk through the design.",
          "Secure your date with a 50% deposit — the balance is due one week before your event.",
          "Pick up your cake, or have it delivered anywhere in Manhattan, Brooklyn, Queens, the Bronx, or Staten Island.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a vintage cake cost in NYC?",
        a: "Custom vintage cakes from Mackenzie Rose Bakes start at $115. The final price depends on size, tiers, and how detailed the piping is. Vintage-style wedding cakes start at $300.",
      },
      {
        q: "Can you make a vintage heart cake?",
        a: "Yes. Heart-shaped vintage cakes are one of our most requested designs, in any color, with piped borders, bows, candy jewels, cherries, or a custom message on top.",
      },
      {
        q: "How far in advance should I order a vintage cake?",
        a: "Plan on at least 2–3 weeks' notice, or 4–6 weeks for a wedding cake. Last-minute orders are sometimes possible, so it's always worth asking.",
      },
      {
        q: "Can I send a photo of a vintage cake I like?",
        a: "Yes. The order form lets you upload up to five inspiration photos or share Pinterest or Instagram links, and we'll design your cake around them.",
      },
      {
        q: "Do you deliver vintage cakes in NYC?",
        a: "Yes — anywhere in New York City, including Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Pickup from Midtown East / the Upper East Side is also available.",
      },
    ],
    photoMatch: /vintage|heart|ruffle/i,
    cta: { label: "Design Your Vintage Cake", href: "/order?service=Celebration%20Cake" },
  },
  {
    slug: "coconut-cake-nyc",
    title: "Coconut Cake in NYC: Custom Coconut Cakes Made From Scratch",
    description:
      "Custom coconut cakes in NYC — coconut with raspberry jam, coconut cream cheese frosting, and German chocolate. From $115, delivered anywhere in the five boroughs.",
    published: "2026-12-15",
    intro: [
      "Coconut cake is one of those flavors people either quietly love or have been searching for all over the city. If you're in the first group, you're in the right place.",
      "I'm Mackenzie, a cake artist in Midtown East and the Upper East Side. I make custom coconut cakes from scratch for birthdays, holidays, and celebrations, and deliver them anywhere in New York City.",
    ],
    sections: [
      {
        heading: "Coconut cakes I've made recently",
        list: [
          "Coconut cake with fresh raspberry jam, finished vintage-style with red, pink, and navy piped borders, garlands, and fresh cherries",
          "Coconut holiday cake with coconut cream cheese frosting, a rosemary wreath, and sugared cranberries",
          "Two-tier coconut 25th birthday cake in white buttercream with piped shell borders and lettering",
          "German chocolate cake with coconut pecan topping and chocolate buttercream rosettes",
        ],
      },
      {
        heading: "Coconut cake flavor pairings",
        paragraphs: [
          "Coconut is wonderfully easy to pair. Fresh raspberry jam adds brightness, coconut cream cheese frosting makes it rich and tangy, and a classic white buttercream keeps it light. For chocolate lovers, German chocolate cake brings coconut and pecans together with chocolate. Every element is made from scratch, and you can mix and match fillings and frostings.",
        ],
      },
      {
        heading: "Any design, any occasion",
        paragraphs: [
          "Because every cake is custom, your coconut cake can look however you like — vintage piping and cherries, a festive holiday wreath, a simple tiered birthday cake, or something completely new. Tell me the occasion and the colors, and I'll design around them.",
        ],
      },
      {
        heading: "Pricing, sizes, and delivery",
        paragraphs: [
          "Custom coconut cakes start at $115, with the price depending on size, tiers, and design. A 6-inch, two-tier cake feeds about 8 people. I deliver anywhere in Manhattan, Brooklyn, Queens, the Bronx, and Staten Island (delivery fees vary by distance), or you can pick up.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I get a custom coconut cake in NYC?",
        a: "Mackenzie Rose Bakes makes custom coconut cakes to order from Midtown East and the Upper East Side, with delivery anywhere in New York City. Request one through the order form.",
      },
      {
        q: "How much is a custom coconut cake?",
        a: "Custom coconut cakes start at $115. Pricing depends on size, number of tiers, and design detail.",
      },
      {
        q: "What goes well with coconut cake?",
        a: "Popular pairings are fresh raspberry jam, coconut cream cheese frosting, and white buttercream. German chocolate cake combines coconut and pecans with chocolate.",
      },
      {
        q: "How far ahead should I order?",
        a: "Plan on at least 2–3 weeks' notice for most custom cakes. Last-minute orders are sometimes possible — just ask.",
      },
    ],
    photoMatch: /coconut/i,
    cta: { label: "Order a Coconut Cake", href: "/order?service=Celebration%20Cake" },
  },
  {
    slug: "how-to-choose-a-custom-cake-baker-nyc",
    title: "How to Choose a Custom Cake Baker in NYC (and What to Ask First)",
    description:
      "Bakery case, cake shop, or custom cake artist? How to choose the right baker for your NYC celebration, the questions to ask, and how Mackenzie Rose Bakes works.",
    published: "2026-12-15",
    intro: [
      "New York has no shortage of places to buy a cake. But if you want a cake that's designed for your celebration — your colors, your theme, your guest count — the right choice depends on what you need and when you need it.",
      "Here's an honest guide to the different kinds of cake makers in NYC, the questions worth asking before you book, and how I handle each of them at Mackenzie Rose Bakes.",
    ],
    sections: [
      {
        heading: "Your three main options",
        paragraphs: [
          "Ready-made bakery cakes are the fastest choice. Many NYC bakeries keep cakes in the case for same-day pickup — perfect when you need something today, though designs and sizes are limited to what's on the menu.",
          "Cake shops with a custom menu let you personalize a set list of designs — choosing colors, lettering, or toppers — usually with a few days' notice.",
          "Independent custom cake artists design each cake from scratch around your vision. You'll need to plan further ahead, but you get a one-of-a-kind cake and work directly with the person making it.",
        ],
      },
      {
        heading: "Questions to ask before you book",
        list: [
          "Is everything made from scratch — cake, fillings, and frosting?",
          "Can I see real photos of cakes you've made (not stock or inspiration photos)?",
          "How much notice do you need, and how do I secure my date?",
          "What's included in the price, and what affects it?",
          "Do you deliver to my neighborhood or venue, and what does it cost?",
          "Can you accommodate allergies or dietary needs?",
          "Do you offer tastings?",
          "Who will I be talking to — and is that the person decorating my cake?",
        ],
      },
      {
        heading: "How Mackenzie Rose Bakes answers those questions",
        list: [
          "Made from scratch: every cake, filling, and buttercream is made to order.",
          "Real portfolio: every photo in the portfolio is a cake I made, with a description of the flavor and design.",
          "Trained in professional kitchens: I'm a pastry cook at Gramercy Tavern and a student at the Institute of Culinary Education in New York City.",
          "You work directly with me: the person designing your cake is the person baking and decorating it.",
          "Clear pricing: custom cakes start at $115, wedding cakes at $300, cupcakes at $45 a dozen, and cookie assortments at $36 a dozen.",
          "Simple booking: a 50% deposit secures your date, and the balance is due one week before your event. Most cakes need 2–3 weeks' notice; wedding cakes 4–6 weeks.",
          "Delivery across NYC: based in Midtown East and the Upper East Side, delivering to all five boroughs, with pickup available.",
          "Dietary options: gluten-free, dairy-free, and egg-free options are available (the kitchen does handle common allergens).",
          "Tastings: complimentary for wedding clients, and tasting boxes are available for other orders for a small fee.",
          "Fast replies: you'll hear back within 24 hours of sending a request.",
        ],
      },
      {
        heading: "When a custom cake artist isn't the right fit",
        paragraphs: [
          "If you need a cake today or tomorrow, a bakery with ready-made cakes is your best bet — though it's always worth asking me about last-minute availability. And if you only need a simple sheet cake for a big crowd, a large bakery may be more economical.",
          "But if the cake is the centerpiece — a milestone birthday, a wedding, a vintage heart cake you saw on Pinterest — a custom cake is worth planning for.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between a bakery and a custom cake artist?",
        a: "Bakeries typically sell set designs, often ready-made for same-day pickup. A custom cake artist designs each cake from scratch around your colors, theme, and guest count, and usually needs a few weeks' notice.",
      },
      {
        q: "How far in advance should I book a custom cake in NYC?",
        a: "For a custom design, plan on 2–3 weeks for most cakes and 4–6 weeks for wedding cakes. Popular weekends and holidays book up first.",
      },
      {
        q: "How much does a custom cake cost at Mackenzie Rose Bakes?",
        a: "Custom cakes start at $115 and wedding cakes start at $300. The final price depends on size, number of tiers, and design detail.",
      },
      {
        q: "Which NYC custom cake bakers deliver to all five boroughs?",
        a: "Mackenzie Rose Bakes delivers custom cakes anywhere in New York City — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. Delivery fees vary by distance.",
      },
    ],
    photoMatch: /vintage|wedding|birthday/i,
    cta: { label: "Start Your Custom Order", href: "/order" },
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
