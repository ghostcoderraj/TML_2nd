import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export function DestinationCard({
  image,
  title,
  region,
  description,
  to = "/destinations",
}: {
  image: string;
  title: string;
  region?: string;
  description: string;
  to?: string;
}) {
  return (
    <Link to={to} className="group block hover-lift">
      <div className="image-zoom relative aspect-[4/5] overflow-hidden rounded-sm bg-mist">
        <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0 gradient-overlay opacity-90" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-background">
          {region && (
            <span className="text-[10px] tracking-[0.28em] uppercase text-background/80">
              {region}
            </span>
          )}
          <h3 className="mt-2 font-serif text-3xl text-background">{title}</h3>
        </div>
      </div>
      <div className="pt-5 flex items-start justify-between gap-4">
        <p className="text-sm text-muted-foreground leading-relaxed flex-1">{description}</p>
        <span className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-border text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
