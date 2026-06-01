import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const FAQS = [
  {
    q: "How does the trip planning process work?",
    a: "Share your travel style and preferences with our team. We'll design a bespoke itinerary, refine it together, and handle every detail — from luxury stays to private experiences and on-the-ground concierge support.",
  },
  {
    q: "Are itineraries fully customisable?",
    a: "Yes. Every TML journey is built around you — your pace, your interests, your dates and your party size. Nothing is off-the-shelf.",
  },
  {
    q: "Do you arrange luxury stays and private experiences?",
    a: "We curate stays at the world's finest hotels, private villas and boutique retreats — paired with private guides, exclusive access and unforgettable moments you won't find in any brochure.",
  },
  {
    q: "How early should I book my journey?",
    a: "For peak seasons and signature properties, we recommend reaching out 4–6 months in advance. For shorter escapes, 6–8 weeks is often enough — but the earlier, the better.",
  },
  {
    q: "Can I request private tours and chauffeured travel?",
    a: "Absolutely. Private cars, drivers, expert guides, charter flights and yachts can all be arranged seamlessly as part of your journey.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-border border-y border-border">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 py-6 text-left group"
            >
              <span className="font-serif text-xl md:text-2xl text-ink group-hover:text-primary transition-colors">
                {item.q}
              </span>
              <span className="shrink-0 h-9 w-9 grid place-items-center rounded-full border border-border text-primary">
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>
            <div
              className={`grid transition-all duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-muted-foreground leading-relaxed max-w-3xl">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
