import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { FAQ } from "@/components/site/FAQ";
import hero from "@/assets/hero-2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us · TML — Tour My Land" },
      {
        name: "description",
        content: "TML crafts bespoke luxury journeys with care, craft and conscience.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-16">
        <div className="container-tml grid lg:grid-cols-2 gap-12 items-center">
          <SectionHeading
            eyebrow="About TML"
            title={
              <>
                Travel, designed <span className="italic font-light">around you.</span>
              </>
            }
            description="We are a small team of travel curators who believe a journey should feel as considered as the place itself. Every TML trip is private, hand-built and quietly luxurious."
          />
          <div className="aspect-[5/4] image-zoom rounded-sm overflow-hidden">
            <img src={hero} alt="Bhutan monastery" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary/40">
        <div className="container-tml grid md:grid-cols-3 gap-10">
          {[
            {
              t: "Why TML",
              d: "Bespoke design, exceptional access, and considered hospitality from start to finish.",
            },
            {
              t: "Sustainable travel",
              d: "Local partners, low-impact stays and journeys that give back to the places we love.",
            },
            {
              t: "Our team",
              d: "Specialists who have lived, walked and stayed in every destination they recommend.",
            },
          ].map((c) => (
            <div key={c.t} className="bg-background p-8 border border-border rounded-sm">
              <h3 className="font-serif text-2xl text-ink">{c.t}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{c.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24">
        <div className="container-tml grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title={
                <>
                  Good to <span className="italic font-light">know.</span>
                </>
              }
            />
          </div>
          <div className="lg:col-span-8">
            <FAQ />
          </div>
        </div>
      </section>
    </SiteLayout>
  ),
});
