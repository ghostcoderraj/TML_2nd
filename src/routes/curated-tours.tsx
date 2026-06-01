import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { CuratedCard } from "@/components/site/CuratedCard";
import { CURATED_TOURS } from "@/lib/destinations";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/curated-tours")({
  head: () => ({
    meta: [
      { title: "Curated Tours · TML — Tour My Land" },
      {
        name: "description",
        content:
          "Tailor-made luxury, cultural, wildlife, culinary, heritage, wellness and cruise journeys.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-16">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Curated tours"
            title={
              <>
                Travel by intent — <span className="italic font-light">not by template.</span>
              </>
            }
            description="Each TML experience is private, tailor-made and quoted on request."
          />
        </div>
      </section>
      <section className="pb-24">
        <div className="container-tml grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {CURATED_TOURS.map((c) => (
            <CuratedCard key={c.title} {...c} />
          ))}
        </div>
        <div className="container-tml mt-14 text-center">
          <Link
            to="/plan"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium rounded-sm"
          >
            Request a Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </SiteLayout>
  ),
});
