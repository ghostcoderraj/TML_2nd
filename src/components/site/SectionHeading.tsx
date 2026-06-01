import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  children,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <div className="text-eyebrow mb-5">
          <span className="divider-line align-middle" />
          {eyebrow}
          <span className="divider-line align-middle" />
        </div>
      )}
      <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-ink leading-[1.05] tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed font-light">
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
