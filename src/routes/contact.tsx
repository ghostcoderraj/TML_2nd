import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { ContactSection } from "@/components/site/ContactSection";
import { SectionHeading } from "@/components/site/SectionHeading";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact · TML — Tour My Land" },
      { name: "description", content: "Speak with a TML travel curator — by email or WhatsApp." },
    ],
  }),
  component: () => (
    <SiteLayout>
      <section className="pt-16 md:pt-24 pb-12">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Contact us"
            title={
              <>
                Let's plan something <span className="italic font-light">extraordinary.</span>
              </>
            }
          />
        </div>
      </section>
      <section className="pb-24">
        <div className="container-tml">
          <ContactSection />
        </div>
      </section>
    </SiteLayout>
  ),
});
