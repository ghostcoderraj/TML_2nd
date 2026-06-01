import { Link } from "@tanstack/react-router";
import { Menu, X, Search, Instagram, Facebook } from "lucide-react";
import { useEffect, useState } from "react";

const NAV = [
  { to: "/destinations", label: "Destinations" },
  { to: "/curated-tours", label: "Curated Tours" },
  { to: "/group-tours", label: "Group Tours" },
  { to: "/blogs", label: "Travel Stories" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/60 shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container-tml flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-primary text-primary-foreground font-serif text-lg tracking-tight transition-transform duration-500 group-hover:scale-105">
            T
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl tracking-tight text-foreground">Tour My Land</span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-1">
              Bespoke Journeys
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              activeProps={{ className: "text-primary after:w-full" as never }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <button
            aria-label="Search"
            className="p-2 text-foreground/70 hover:text-primary transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>
          <a
            href="https://instagram.com"
            aria-label="Instagram"
            className="p-2 text-foreground/70 hover:text-primary transition-colors"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            className="p-2 text-foreground/70 hover:text-primary transition-colors"
          >
            <Facebook className="h-4 w-4" />
          </a>
          <Link
            to="/plan"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 px-6 py-3 text-sm tracking-wide font-medium rounded-sm hover:shadow-elegant"
          >
            Start Planning
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen((s) => !s)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <nav className="container-tml flex flex-col py-6 gap-4">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-foreground/80 py-1"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/plan"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 text-sm font-medium rounded-sm"
            >
              Start Planning
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
