import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { DestinationCard } from "@/components/site/DestinationCard";
import { WORLD_DESTINATIONS, INDIA_DESTINATIONS } from "@/lib/destinations";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations · TML — Tour My Land" },
      {
        name: "description",
        content: "Explore TML's handpicked destinations across India and the world.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-20 md:pb-28">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Destinations"
            title={
              <>
                Places we love — <span className="italic font-light">crafted into journeys.</span>
              </>
            }
            description="From the Himalayas to the Indian Ocean, every destination is shaped into a private journey just for you."
          />
        </div>
      </section>
      <section className="pb-20">
        <div className="container-tml">
          <h2 className="font-serif text-3xl text-ink mb-10">India</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {INDIA_DESTINATIONS.map((d) => (
              <DestinationCard key={d.title} {...d} />
            ))}
          </div>
        </div>
      </section>
      <section className="pb-24">
        <div className="container-tml">
          <h2 className="font-serif text-3xl text-ink mb-10">Around the world</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {WORLD_DESTINATIONS.map((d) => (
              <DestinationCard key={d.title} {...d} />
            ))}
          </div>
          <div className="mt-14">
            <Link
              to="/plan"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-7 py-4 text-sm font-medium rounded-sm"
            >
              Plan your journey <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  ),
});
