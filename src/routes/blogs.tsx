import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { Stories } from "@/components/site/Stories";

export const Route = createFileRoute("/blogs")({
  head: () => ({
    meta: [
      { title: "Travel Stories · TML — Tour My Land" },
      {
        name: "description",
        content: "Editorial stories, dispatches and notes from TML's curators around the world.",
      },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-16">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Travel journal"
            title={
              <>
                Notes from <span className="italic font-light">the road.</span>
              </>
            }
            description="Reflections, recommendations and quiet discoveries from our specialists and their travels."
          />
        </div>
      </section>
      <section className="pb-24">
        <div className="container-tml">
          <Stories />
        </div>
      </section>
    </SiteLayout>
  ),
});
