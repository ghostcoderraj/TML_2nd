import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

const STORIES = [
  {
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80",
    tag: "Bhutan",
    title: "Notes from the cliffs of Paro",
    intro: "A morning walk to Tiger's Nest — and what the silence of the Himalayas teaches you.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&w=1200&q=80",
    tag: "Kerala",
    title: "Slow days on the backwaters",
    intro: "Why a private houseboat in Alleppey is the antidote to a hurried world.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1543248939-4296e1fea89b?auto=format&fit=crop&w=1200&q=80",
    tag: "Morocco",
    title: "A riad in Marrakech, after dark",
    intro: "Beyond the medina: the quiet luxury of staying within centuries-old walls.",
  },
];

export function Stories() {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {STORIES.map((s) => (
        <article key={s.title} className="group hover-lift">
          <div className="image-zoom aspect-[4/3] overflow-hidden rounded-sm bg-mist">
            <img
              src={s.image}
              alt={s.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="pt-6">
            <span className="text-eyebrow">{s.tag}</span>
            <h3 className="mt-2 font-serif text-2xl text-ink leading-snug">{s.title}</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.intro}</p>
            <Link
              to="/blogs"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-primary"
            >
              Read story
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
