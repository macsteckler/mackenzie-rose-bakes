import type { Metadata } from "next";
import ServiceLanding, { type ServiceLandingContent } from "@/components/ServiceLanding";
import { getPublishedPortfolioPhotos } from "@/lib/supabase/public";
import { pageMetadata } from "@/lib/site";

export const revalidate = 60;

export const metadata: Metadata = pageMetadata({
  title: "Office Cake Delivery NYC — Corporate & Employee Birthday Cakes",
  description:
    "Scheduled office cake delivery in NYC — cakes, cupcakes, and cookies for employee birthdays, office celebrations, and client gifts. Recurring orders and bulk discounts.",
  path: "/corporate-cakes",
});

const content: ServiceLandingContent = {
  path: "/corporate-cakes",
  name: "Corporate & Office Cakes",
  eyebrow: "For NYC Businesses",
  heading: "Office Cake Delivery for",
  headingAccent: "NYC Teams",
  intro:
    "Custom cakes, cupcakes, and cookies for employee birthdays, office celebrations, client gifts, and corporate events — delivered to office buildings across New York City, as a one-off or on a recurring schedule.",
  startingPrice: "$45 / dozen cupcakes",
  orderService: "Corporate / Bulk Order",
  orderCta: "Request a Corporate Quote",
  highlights: [
    { icon: "🎉", title: "Employee Birthdays", desc: "Set up a recurring order so every birthday gets celebrated." },
    { icon: "🏢", title: "Office Delivery", desc: "Delivered to your office anywhere in New York City." },
    { icon: "✨", title: "Branded Treats", desc: "Cakes, cupcakes, and cookie assortments in your brand colors." },
    { icon: "📦", title: "Bulk Discounts", desc: "Better pricing for larger and repeat orders." },
  ],
  sections: [
    {
      heading: "Celebrate every employee birthday — without the planning",
      paragraphs: [
        "Office managers and People teams: we can set up a recurring order so birthdays, work anniversaries, and team wins always have a cake or a dozen cupcakes on the table. Tell us how often you need treats and how many people you're feeding, and we'll build a schedule that works for your office.",
      ],
    },
    {
      heading: "Company events, launches, and client gifts",
      paragraphs: [
        "Impress clients and celebrate your team with custom branded cakes, cupcakes, and cookie assortments — great for product launches, holiday parties, offsites, and company milestones. Cookie assortments come gift-ready, with individual cello bags available.",
        "We've made everything from navy-and-white cupcakes for a catered company event to game-day cupcakes with chocolate football toppers.",
      ],
    },
    {
      heading: "Office cake delivery across NYC",
      paragraphs: [
        "We're based in Midtown East and the Upper East Side — close to many Midtown offices — and deliver to workplaces throughout Manhattan, Brooklyn, Queens, the Bronx, and Staten Island.",
      ],
    },
  ],
  faqs: [
    { q: "Do you offer scheduled or recurring office cake delivery?", a: "Yes. We set up recurring orders for employee birthdays, work anniversaries, and team celebrations — tell us your team size and how often you'd like treats, and we'll put together a delivery schedule and quote. Once it's set up, every delivery is scheduled ahead of time." },
    { q: "Do you offer bulk or corporate pricing?", a: "Yes, bulk discounts are available for larger and repeat orders. Corporate orders are quoted individually." },
    { q: "Can you add our logo or brand colors?", a: "Yes. We make branded cakes, cupcakes, and cookie assortments in your company's colors." },
    { q: "Do you deliver cakes to office buildings in NYC?", a: "Yes. We deliver to offices anywhere in New York City — Manhattan, Brooklyn, Queens, the Bronx, and Staten Island. We're based in Midtown East, close to many Midtown offices. Add your building's delivery instructions (reception, security check-in, or loading dock) to your order. Delivery fees vary by distance." },
    { q: "What should we order for a workplace birthday?", a: "For most teams, a custom cake sized to your headcount or a dozen custom cupcakes works well — cupcakes start at $45 a dozen. Tell us how many people you're feeding and we'll recommend a size." },
    { q: "How much notice do you need?", a: "Most orders need at least 2–3 weeks' notice. Once a recurring order is set up, treats are scheduled ahead of time." },
  ],
  photoMatch: /cupcake|company|corporate|super bowl|macaron|bon bon/i,
  galleryHeading: "Cupcakes, Cookies & Treats",
};

export default async function CorporateCakesPage() {
  const photos = await getPublishedPortfolioPhotos();
  return <ServiceLanding content={content} photos={photos} />;
}
