import { profile, socialLinks, summary, testimonials } from "@/lib/site-content";

export function AboutStrip() {
  const quote = testimonials[0];
  return (
    <section id="about" className="scroll-mt-8 border-t border-border">
      <div className="container grid grid-cols-[minmax(0,1fr)] gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <h2>About</h2>
          <p className="mt-6 max-w-[34rem] text-[1.25rem] leading-snug">{summary.short}</p>
          <p className="mt-5 max-w-[34rem] text-muted">{summary.long[1]}</p>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          {quote ? (
            <blockquote>
              <p>&ldquo;{quote.quote}&rdquo;</p>
              <footer className="mt-4 text-[0.9375rem] text-muted">
                {quote.name}, {quote.role} ({quote.relationship}, {quote.date})
              </footer>
            </blockquote>
          ) : null}
          <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem]">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-wrap items-baseline justify-between gap-x-8 gap-y-4 py-12">
        <p className="max-w-[28rem] text-[1.25rem] leading-snug">
          Want to work together? Write to{" "}
          <a href={`mailto:${profile.email}`} className="link">
            {profile.email}
          </a>
          .
        </p>
        <a href={profile.resumePath} download className="btn">
          Download resume
        </a>
      </div>
    </footer>
  );
}
