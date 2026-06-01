import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ArrowRight, CalendarDays, Users } from "lucide-react";
import heroBhutan from "@/assets/dest-bhutan.jpg";
import heroMorocco from "@/assets/dest-morocco.jpg";
import heroJapan from "@/assets/dest-japan.jpg";

const GROUPS = [
  {
    image: heroBhutan,
    title: "Mystical Bhutan",
    dates: "Oct 12 – Oct 20, 2026",
    group: "Max 10 guests",
    price: "From ₹3,85,000",
  },
  {
    image: heroMorocco,
    title: "Imperial Morocco",
    dates: "Nov 3 – Nov 12, 2026",
    group: "Max 12 guests",
    price: "From ₹4,25,000",
  },
  {
    image: heroJapan,
    title: "Cherry Blossom Japan",
    dates: "Apr 4 – Apr 14, 2027",
    group: "Max 12 guests",
    price: "From ₹5,90,000",
  },
];

export const Route = createFileRoute("/group-tours")({
  head: () => ({
    meta: [
      { title: "Group Tours · TML — Tour My Land" },
      { name: "description", content: "Small-group curated departures across the world." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-16">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Group tours"
            title={
              <>
                Small groups, <span className="italic font-light">unforgettable journeys.</span>
              </>
            }
            description="Travel alongside a small, like-minded circle on curated departures led by TML's specialists."
          />
        </div>
      </section>
      <section className="pb-24">
        <div className="container-tml grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {GROUPS.map((g) => (
            <article
              key={g.title}
              className="hover-lift bg-card border border-border rounded-sm overflow-hidden"
            >
              <div className="image-zoom aspect-[5/4]">
                <img
                  src={g.image}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-7">
                <h3 className="font-serif text-2xl text-ink">{g.title}</h3>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-primary" />
                    {g.dates}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-primary" />
                    {g.group}
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-border pt-5">
                  <div className="font-serif text-lg text-ink">{g.price}</div>
                  <Link
                    to="/plan"
                    className="text-sm font-medium text-primary inline-flex items-center gap-1.5"
                  >
                    Enquire <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  ),
});
