import { Star } from "lucide-react";

const REVIEWS = [
  {
    name: "Aarav & Meera S.",
    destination: "Bhutan — 9 nights",
    text: "Every detail felt considered. The private monastery visits, the hand-picked stays, even the chai breaks on mountain drives — TML designed a journey that felt deeply ours.",
  },
  {
    name: "James W.",
    destination: "Kerala & Tamil Nadu — 12 nights",
    text: "The most thoughtful travel team we have ever worked with. They listened, adjusted on the fly, and turned a two-week trip into a once-in-a-lifetime memory.",
  },
  {
    name: "Sophie L.",
    destination: "Morocco — 8 nights",
    text: "From the riads in Marrakech to a private dinner in the Atlas mountains — flawless, warm, and genuinely luxurious. We've already started planning our next journey.",
  },
];

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {REVIEWS.map((r) => (
        <figure
          key={r.name}
          className="bg-card border border-border p-8 md:p-9 rounded-sm flex flex-col gap-5 hover-lift"
        >
          <div className="flex gap-0.5 text-primary">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3.5 w-3.5 fill-current" />
            ))}
          </div>
          <blockquote className="font-serif text-xl md:text-2xl text-ink leading-snug flex-1">
            “{r.text}”
          </blockquote>
          <figcaption>
            <div className="font-medium text-foreground">{r.name}</div>
            <div className="text-xs text-muted-foreground mt-1 tracking-wide uppercase">
              {r.destination}
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
