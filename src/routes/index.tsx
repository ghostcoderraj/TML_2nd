import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/Hero";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DestinationCard } from "@/components/site/DestinationCard";
import { CuratedCard } from "@/components/site/CuratedCard";
import { FAQ } from "@/components/site/FAQ";
import { Testimonials } from "@/components/site/Testimonials";
import { ContactSection } from "@/components/site/ContactSection";
import { Stories } from "@/components/site/Stories";
import { WORLD_DESTINATIONS, INDIA_DESTINATIONS, CURATED_TOURS } from "@/lib/destinations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TML — Tour My Land · Bespoke Luxury Travel" },
      {
        name: "description",
        content:
          "Tour My Land crafts bespoke luxury journeys across the world — private itineraries, curated stays and experiences tailored entirely to you.",
      },
      { property: "og:title", content: "TML — Tour My Land · Bespoke Luxury Travel" },
      {
        property: "og:description",
        content:
          "Bespoke luxury journeys, curated stays and tailor-made experiences across the world.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout transparentHeader>
      <Hero />

      {/* Welcome */}
      <section className="py-24 md:py-32">
        <div className="container-tml grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Why Tour My Land"
              title={
                <>
                  Travel that feels
                  <span className="italic font-light"> personal.</span>
                </>
              }
            />
          </div>
          <div className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed font-light">
            <p>
              Tour My Land is built on the idea that travel should feel personal. We don't sell
              packages — we design journeys that feel thoughtful, immersive and quietly
              extraordinary.
            </p>
            <p>
              Whether you seek culture, wildlife, wellness, food, heritage or a private escape from
              the everyday, TML curates each detail around you — your pace, your party, your
              preferences.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 mt-4 border-t border-border">
              {[
                ["20+", "Destinations"],
                ["100%", "Tailor-made"],
                ["24/7", "On-trip support"],
                ["10yr+", "Curating travel"],
              ].map(([num, label]) => (
                <div key={label}>
                  <div className="font-serif text-3xl text-primary">{num}</div>
                  <div className="text-xs tracking-[0.18em] uppercase text-muted-foreground mt-1">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* World destinations */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="container-tml">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Tours around the world"
              title={
                <>
                  Destinations,
                  <span className="italic font-light"> reimagined.</span>
                </>
              }
              description="From the kingdoms of the Himalayas to the islands of the Indian Ocean — handpicked countries, each crafted into your own private journey."
            />
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary self-start md:self-end"
            >
              View all destinations
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {WORLD_DESTINATIONS.map((d) => (
              <DestinationCard key={d.title} {...d} />
            ))}
          </div>
        </div>
      </section>

      {/* India */}
      <section className="py-20 md:py-28">
        <div className="container-tml">
          <div className="mb-14 max-w-3xl">
            <SectionHeading
              eyebrow="India tours"
              title={
                <>
                  Discover India,
                  <span className="italic font-light"> in the slowest way.</span>
                </>
              }
              description="From Kerala's hush of backwaters to the royal forts of Rajasthan — curated journeys across our home."
            />
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {INDIA_DESTINATIONS.map((d) => (
              <DestinationCard key={d.title} {...d} />
            ))}
          </div>
        </div>
      </section>

      {/* Curated tours */}
      <section className="py-24 md:py-32 bg-ink text-background">
        <div className="container-tml">
          <div className="max-w-3xl mb-16">
            <div className="text-eyebrow text-background/70 mb-5">
              <span className="inline-block h-px w-12 bg-background/60 align-middle mr-3" />
              Curated tours
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-background leading-[1.05]">
              Travel by intent —
              <span className="block italic font-light text-background/90">not by template.</span>
            </h2>
            <p className="mt-6 text-background/70 text-lg font-light leading-relaxed">
              Choose the way you want to feel. We'll design the rest. Each TML experience is
              private, tailor-made and quoted on request.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-foreground">
            {CURATED_TOURS.map((c) => (
              <CuratedCard key={c.title} {...c} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/plan"
              className="inline-flex items-center gap-2 bg-background text-ink px-8 py-4 text-sm font-medium tracking-wide rounded-sm hover:shadow-elegant transition-all"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Plan trip CTA */}
      <section className="py-24 md:py-32">
        <div className="container-tml">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-secondary/50 rounded-sm p-10 md:p-16">
            <div>
              <SectionHeading
                eyebrow="Plan my trip"
                title={
                  <>
                    Tell us your dream.
                    <span className="block italic font-light">We'll plan the journey.</span>
                  </>
                }
                description="Share a few details — where you want to go, who you're travelling with, what you want to feel. Our curators will return with three handcrafted itinerary options."
              />
              <Link
                to="/plan"
                className="mt-9 inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium tracking-wide rounded-sm hover:shadow-elegant transition-all"
              >
                Begin planning
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Tell us your vision",
                "Receive 3 curated itineraries",
                "Refine with a specialist",
                "Travel — we handle the rest",
              ].map((step, i) => (
                <div key={step} className="bg-background p-6 rounded-sm border border-border">
                  <div className="font-serif text-3xl text-primary">0{i + 1}</div>
                  <div className="mt-3 text-sm font-medium text-ink">{step}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="container-tml">
          <div className="text-center mb-16">
            <SectionHeading
              eyebrow="In their words"
              align="center"
              title={
                <>
                  Stories from
                  <span className="italic font-light"> our travellers.</span>
                </>
              }
            />
          </div>
          <Testimonials />
        </div>
      </section>

      {/* Stories */}
      <section className="py-20 md:py-28">
        <div className="container-tml">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Travel journal"
              title={
                <>
                  Notes from
                  <span className="italic font-light"> the road.</span>
                </>
              }
            />
            <Link
              to="/blogs"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary self-start md:self-end"
            >
              All stories
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <Stories />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28 bg-secondary/40">
        <div className="container-tml grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Frequently asked"
              title={
                <>
                  Everything you
                  <span className="block italic font-light">might wonder.</span>
                </>
              }
              description="Or simply ask us — we love a conversation about travel."
            />
          </div>
          <div className="lg:col-span-8">
            <FAQ />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24 md:py-32">
        <div className="container-tml">
          <ContactSection />
        </div>
      </section>
    </SiteLayout>
  );
}
