import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function CuratedCard({
  image,
  title,
  description,
}: {
  image: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-sm bg-card hover-lift">
      <div className="image-zoom aspect-[5/4] overflow-hidden">
        <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <div className="p-6 md:p-8">
        <h3 className="font-serif text-2xl text-ink">{title}</h3>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{description}</p>
        <Link
          to="/plan"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-primary group/link"
        >
          Plan this experience
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
