import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ArrowRight, Check } from "lucide-react";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "Plan My Trip · TML — Tour My Land" },
      {
        name: "description",
        content:
          "Share your travel preferences and receive curated itinerary options from TML's specialists.",
      },
    ],
  }),
  component: PlanPage,
});

const INTERESTS = [
  "Culture",
  "Wildlife",
  "Wellness",
  "Culinary",
  "Heritage",
  "Adventure",
  "Beaches",
  "Family",
];

function PlanPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    destination: "",
    dates: "",
    travelers: "2",
    budget: "",
    interests: [] as string[],
    stay: "",
    notes: "",
  });

  const toggleInterest = (i: string) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(i) ? f.interests.filter((x) => x !== i) : [...f.interests, i],
    }));

  return (
    <SiteLayout>
      <section className="pt-16 md:pt-20 pb-20 bg-secondary/40">
        <div className="container-tml">
          <SectionHeading
            eyebrow="Plan my trip"
            title={
              <>
                Tell us your dream —{" "}
                <span className="italic font-light">we'll plan the journey.</span>
              </>
            }
            description="A few thoughtful details help our curators design three handcrafted itinerary options for you."
          />
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-tml max-w-3xl">
          {step === 1 && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setStep(2);
              }}
              className="space-y-7"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <Input
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  required
                />
                <Input
                  label="Phone"
                  value={form.phone}
                  onChange={(v) => setForm({ ...form, phone: v })}
                />
                <Input
                  label="Country of residence"
                  value={form.country}
                  onChange={(v) => setForm({ ...form, country: v })}
                />
                <Input
                  label="Preferred destination"
                  value={form.destination}
                  onChange={(v) => setForm({ ...form, destination: v })}
                  placeholder="e.g. Bhutan, Kerala, Morocco"
                />
                <Input
                  label="Travel dates"
                  value={form.dates}
                  onChange={(v) => setForm({ ...form, dates: v })}
                  placeholder="Approx. month / year"
                />
                <Input
                  label="Number of travellers"
                  value={form.travelers}
                  onChange={(v) => setForm({ ...form, travelers: v })}
                />
                <Input
                  label="Budget (per person)"
                  value={form.budget}
                  onChange={(v) => setForm({ ...form, budget: v })}
                  placeholder="e.g. ₹2,00,000+"
                />
                <Input
                  label="Accommodation preference"
                  value={form.stay}
                  onChange={(v) => setForm({ ...form, stay: v })}
                  placeholder="Boutique, 5-star, private villa..."
                />
              </div>

              <div>
                <span className="text-eyebrow block mb-3">Interests</span>
                <div className="flex flex-wrap gap-2">
                  {INTERESTS.map((i) => {
                    const active = form.interests.includes(i);
                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => toggleInterest(i)}
                        className={`px-4 py-2 text-sm rounded-sm border transition-colors ${
                          active
                            ? "bg-primary text-primary-foreground border-primary"
                            : "border-border text-foreground hover:border-primary"
                        }`}
                      >
                        {i}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="text-eyebrow block mb-2">Special requests</span>
                <textarea
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full border border-input rounded-sm bg-transparent p-4 text-base focus:outline-none focus:border-primary transition-colors"
                  placeholder="Anniversaries, dietary needs, special access..."
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium rounded-sm hover:shadow-elegant transition-all"
              >
                See itinerary suggestions <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="text-eyebrow">
                <span className="divider-line align-middle" />
                Three curated journeys for {form.name || "you"}
              </div>
              {[
                {
                  title: "Signature Discovery",
                  days: "7 nights",
                  h: "Hand-picked stays, private guides and the essential icons — refined.",
                },
                {
                  title: "Immersive Journey",
                  days: "10 nights",
                  h: "A deeper journey with cultural access, slow days and hidden corners.",
                },
                {
                  title: "Private Indulgence",
                  days: "12 nights",
                  h: "Top-tier suites, private transfers, chef-led dining and exclusive experiences.",
                },
              ].map((o, i) => (
                <div
                  key={o.title}
                  className="bg-card border border-border p-7 md:p-9 rounded-sm hover-lift"
                >
                  <div className="flex items-start justify-between gap-6 flex-wrap">
                    <div>
                      <div className="text-eyebrow">Option 0{i + 1}</div>
                      <h3 className="font-serif text-3xl text-ink mt-2">{o.title}</h3>
                      <div className="text-sm text-muted-foreground mt-1">
                        {o.days} · {form.destination || "Your destination"}
                      </div>
                    </div>
                    <a
                      href={`mailto:hello@tourmyland.com?subject=Quote request — ${o.title}`}
                      className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 text-sm font-medium rounded-sm"
                    >
                      Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <p className="mt-5 text-muted-foreground leading-relaxed">{o.h}</p>
                  <ul className="mt-5 grid md:grid-cols-2 gap-2 text-sm text-foreground/80">
                    {[
                      "Luxury accommodations",
                      "Private guides & transfers",
                      "Curated experiences",
                      "24/7 concierge",
                    ].map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-primary" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link to="/" className="inline-flex items-center gap-2 text-sm text-primary">
                ← Back to home
              </Link>
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-eyebrow block mb-2">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border-0 border-b border-input bg-transparent py-3 text-base focus:outline-none focus:border-primary transition-colors"
      />
    </label>
  );
}
