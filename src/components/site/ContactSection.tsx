import { Mail, MessageCircle, ArrowRight } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
      <div>
        <div className="text-eyebrow mb-5">
          <span className="divider-line align-middle" />
          Let's connect
        </div>
        <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight">
          Begin a conversation with our travel curators.
        </h2>
        <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
          Tell us where you'd like to go — or simply how you'd like to feel. We'll take it from
          there.
        </p>

        <div className="mt-10 space-y-5">
          <a
            href="mailto:hello@tourmyland.com"
            className="flex items-start gap-5 p-6 border border-border rounded-sm hover:border-primary transition-colors group"
          >
            <span className="h-11 w-11 grid place-items-center bg-mist rounded-sm text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block text-eyebrow mb-1">Email</span>
              <span className="block font-serif text-xl text-ink">hello@tourmyland.com</span>
            </span>
            <ArrowRight className="h-4 w-4 text-muted-foreground self-center transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="https://wa.me/910000000000"
            className="flex items-start gap-5 p-6 border border-border rounded-sm hover:border-primary transition-colors group"
          >
            <span className="h-11 w-11 grid place-items-center bg-mist rounded-sm text-primary">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="flex-1">
              <span className="block text-eyebrow mb-1">WhatsApp</span>
              <span className="block font-serif text-xl text-ink">+91 00000 00000</span>
            </span>
            <ArrowRight className="h-4 w-4 text-muted-foreground self-center transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="bg-card border border-border rounded-sm p-8 md:p-10">
        <h3 className="font-serif text-2xl text-ink">Stay inspired</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Quiet, considered dispatches from the road — destinations, properties and stories.
        </p>
        <form
          className="mt-7 space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <Field label="Name" value={name} onChange={setName} placeholder="Your name" />
          <Field
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@email.com"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-4 text-sm font-medium tracking-wide rounded-sm hover:shadow-elegant transition-all"
          >
            {submitted ? "Thank you — we'll be in touch" : "Subscribe to TML Journal"}
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-eyebrow block mb-2">{label}</span>
      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full border-0 border-b border-input bg-transparent py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
      />
    </label>
  );
}
