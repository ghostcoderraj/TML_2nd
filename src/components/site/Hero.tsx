import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";

const SLIDES = [
  {
    image: hero1,
    location: "Maldives",
    caption: "Private oceanfront escapes",
  },
  {
    image: hero2,
    location: "Bhutan",
    caption: "Monasteries above the clouds",
  },
  {
    image: hero3,
    location: "Kerala, India",
    caption: "Backwater serenity",
  },
];

export function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 6500);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.location}
            className="h-full w-full object-cover"
            style={{
              animation: i === index ? "ken-burns 8s ease-out forwards" : undefined,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-ink/15 to-ink/80" />
        </div>
      ))}

      <div className="relative z-10 h-full container-tml flex flex-col justify-end pb-24 md:pb-32">
        <div className="max-w-3xl">
          <div className="text-eyebrow text-background/85 mb-6 fade-up" key={`eb-${index}`}>
            <span className="inline-block h-px w-10 bg-background/60 align-middle mr-3" />
            {SLIDES[index].location} · {SLIDES[index].caption}
          </div>
          <h1
            key={index}
            className="font-serif text-background text-5xl md:text-7xl lg:text-[5.5rem] leading-[1.02] tracking-tight fade-up"
          >
            Journeys crafted
            <span className="block italic font-light text-background/95">around you.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base md:text-lg text-background/85 font-light leading-relaxed">
            Discover meaningful luxury travel across the world with bespoke itineraries, expert
            planning and experiences tailored entirely to your style.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/plan"
              className="group inline-flex items-center gap-2 bg-background text-ink px-7 py-4 text-sm font-medium tracking-wide rounded-sm transition-all duration-500 hover:shadow-elegant hover:gap-3"
            >
              Start Planning
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/destinations"
              className="inline-flex items-center gap-2 border border-background/60 text-background px-7 py-4 text-sm font-medium tracking-wide rounded-sm hover:bg-background hover:text-ink transition-colors duration-500"
            >
              Explore Destinations
            </Link>
          </div>
        </div>

        <div className="absolute right-6 md:right-10 bottom-10 flex items-center gap-3 z-20">
          <button
            aria-label="Previous slide"
            onClick={() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)}
            className="h-11 w-11 grid place-items-center border border-background/40 text-background hover:bg-background hover:text-ink transition-colors rounded-sm"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-background/85 text-xs tracking-[0.25em] tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          </span>
          <button
            aria-label="Next slide"
            onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
            className="h-11 w-11 grid place-items-center border border-background/40 text-background hover:bg-background hover:text-ink transition-colors rounded-sm"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
