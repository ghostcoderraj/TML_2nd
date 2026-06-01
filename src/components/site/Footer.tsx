import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Mail, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-ink text-background/85 mt-32">
      <div className="container-tml py-20 grid gap-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3 mb-6">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-background text-ink font-serif text-xl">
              T
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-2xl text-background">Tour My Land</span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-background/50 mt-1">
                Bespoke Journeys
              </span>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-background/65 max-w-xs">
            Crafting meaningful luxury travel across the world — designed entirely around the way
            you want to travel.
          </p>
          <div className="flex gap-3 mt-6">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-9 w-9 grid place-items-center border border-background/20 rounded-sm hover:bg-background hover:text-ink transition-colors"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <FooterCol
          title="Explore"
          links={[
            { to: "/destinations", label: "Destinations" },
            { to: "/curated-tours", label: "Curated Tours" },
            { to: "/group-tours", label: "Group Tours" },
            { to: "/blogs", label: "Travel Stories" },
          ]}
        />
        <FooterCol
          title="Company"
          links={[
            { to: "/about", label: "About Us" },
            { to: "/about", label: "Sustainable Travel" },
            { to: "/contact", label: "Contact" },
            { to: "/about", label: "FAQ" },
          ]}
        />
        <div>
          <h4 className="font-serif text-lg text-background mb-5">Let's connect</h4>
          <ul className="space-y-3 text-sm text-background/70">
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4" />
              <a href="mailto:hello@tourmyland.com" className="hover:text-background">
                hello@tourmyland.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <MessageCircle className="h-4 w-4" />
              <a href="https://wa.me/910000000000" className="hover:text-background">
                WhatsApp us
              </a>
            </li>
          </ul>
          <Link
            to="/plan"
            className="mt-6 inline-flex items-center justify-center bg-background text-ink px-5 py-2.5 text-sm font-medium rounded-sm hover:bg-background/90 transition"
          >
            Plan my journey
          </Link>
        </div>
      </div>

      <div className="border-t border-background/15">
        <div className="container-tml py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-background/55">
          <p>© {new Date().getFullYear()} TML — Tour My Land. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-background">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-background">
              Terms & Conditions
            </a>
            <a href="#" className="hover:text-background">
              Sustainable Travel
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-serif text-lg text-background mb-5">{title}</h4>
      <ul className="space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-background/70 hover:text-background transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
