"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import type { Project } from "@/lib/site-content";
import { ProjectLogo } from "@/components/project-media";
import { caseStudies } from "@/lib/case-studies";

function MetaField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.9375rem] text-muted">{label}</dt>
      <dd className="mt-1">{value}</dd>
    </div>
  );
}

function TextBlock({ text }: { text: string }) {
  const paragraphs = text.split("\n\n").filter(Boolean);

  return (
    <div className="mt-3 max-w-[40rem] space-y-4 leading-relaxed">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[1.5rem] leading-tight">
      {children}
    </h3>
  );
}

function HighlightCard({
  project,
  text,
}: {
  project: Project;
  text: string;
}) {
  return (
    <div className="border-l-2 border-accent pl-4">
      <p className="leading-relaxed">{text}</p>
    </div>
  );
}

function ProjectGallery({ images }: { images: NonNullable<Project["gallery"]> }) {
  const [zoomed, setZoomed] = useState<{ src: string; caption: string } | null>(null);

  return (
    <div className="mt-4 space-y-8">
      {images.map((image) => (
        <figure key={image.src} className="overflow-hidden rounded-md bg-white outline outline-1 -outline-offset-1 outline-black/10">
          <button
            type="button"
            onClick={() => setZoomed(image)}
            aria-label={`Zoom: ${image.caption}`}
            className="block w-full cursor-zoom-in bg-white p-2 sm:p-3"
          >
            <img
              src={image.src}
              alt={image.caption}
              loading="lazy"
              decoding="async"
              className="mx-auto h-auto w-full max-w-full object-contain [image-rendering:auto]"
            />
          </button>
          <figcaption className="border-t border-border bg-background px-4 py-3 text-[0.9375rem] leading-relaxed text-muted">
            {image.caption}
          </figcaption>
        </figure>
      ))}
      {zoomed
        ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.caption}
          className="fixed inset-0 z-[60] flex cursor-zoom-out flex-col items-center justify-center bg-background p-4 sm:p-8"
          onClick={() => setZoomed(null)}
        >
          <img
            src={zoomed.src}
            alt={zoomed.caption}
            className="max-h-[88vh] max-w-[96vw] rounded-md object-contain outline outline-1 -outline-offset-1 outline-black/10"
          />
          <p className="mt-3 max-w-3xl text-center text-[0.9375rem] text-muted">
            {zoomed.caption}. Click anywhere to close.
          </p>
        </div>,
            document.body,
          )
        : null}
    </div>
  );
}

function ProjectFinancials({
  rows,
}: {
  rows: NonNullable<Project["financials"]>;
}) {
  return (
    <div tabIndex={0} role="region" aria-label="Yearly financials" className="mt-4 overflow-x-auto border-y border-border">
      <table className="w-full min-w-[28rem] table-fixed text-left text-sm">
        <thead>
          <tr className="border-b border-border">
            <th className="w-[7.5rem] px-3 py-3 font-medium text-muted">
              Year
            </th>
            <th className="px-3 py-3 font-medium text-muted">Expenses</th>
            <th className="px-3 py-3 font-medium text-muted">Revenue</th>
            <th className="px-3 py-3 font-medium text-muted">Profit</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.year}
              className="border-b border-border last:border-b-0"
            >
              <td className="w-[7.5rem] align-top px-3 py-3 text-foreground">
                {row.year}
                {row.note ? (
                  <span className="mt-0.5 block text-xs leading-snug text-muted">
                    {row.note}
                  </span>
                ) : null}
              </td>
              <td className="whitespace-nowrap px-3 py-3 tabular-nums text-foreground">
                {row.expenses}
              </td>
              <td className="whitespace-nowrap px-3 py-3 tabular-nums text-foreground">
                {row.revenue}
              </td>
              <td className="whitespace-nowrap px-3 py-3 tabular-nums text-foreground">
                {row.profit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ProjectEmbeds({ embeds }: { embeds: NonNullable<Project["embeds"]> }) {
  return (
    <div className="mt-4 space-y-6">
      {embeds.map((embed) => (
        <figure
          key={embed.embedUrl}
          className="overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-black/10"
        >
          <div
            className={
              embed.type === "youtube"
                ? "aspect-video w-full bg-black"
                : "w-full bg-[#F7F6F2]"
            }
          >
            <iframe
              src={embed.embedUrl}
              title={embed.label}
              className="h-full w-full"
              style={
                embed.type === "linkedin"
                  ? { minHeight: "560px", height: "560px" }
                  : undefined
              }
              allow={
                embed.type === "youtube"
                  ? "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  : undefined
              }
              allowFullScreen={embed.type === "youtube"}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <figcaption className="border-t border-border/80 px-4 py-3 text-sm text-muted">
            {embed.label}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function ProjectPanel({
  project,
  onClose,
  onNavigate,
}: {
  project: Project;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}) {
  const caseStudy = caseStudies[project.slug];
  const dialogRef = useRef<HTMLDivElement>(null);

  // Move focus into the dialog, and hand it back to whatever opened it on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus({ preventScroll: true });
    return () => opener?.focus?.({ preventScroll: true });
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:p-6 sm:pt-[5vh]">
      <button
        type="button"
        aria-label="Close project details"
        className="fixed inset-0 bg-foreground/40"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        tabIndex={0}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} project details`}
        className="modal-in outline-none relative w-full max-w-[min(1100px,92vw)] max-h-[90vh] overflow-y-auto rounded-md bg-background shadow-[0_24px_64px_-16px_rgba(22,24,27,0.35)]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-sm p-3 text-muted transition-colors hover:text-foreground"
        >
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </button>

        <header className="px-6 pb-6 pt-12 sm:px-10">
          <ProjectLogo project={project} size={48} />
          <h2 className="mt-5">{project.title}</h2>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-2 inline-block"
            >
              View live
            </a>
          ) : null}
          {project.links && project.links.length > 0 ? (
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ) : null}
        </header>

        <div className="space-y-10 px-6 pb-12 sm:px-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
            {project.location ? (
              <MetaField label="Location" value={project.location} />
            ) : null}
            <MetaField label="Date" value={project.year} />
            <MetaField label="Category" value={project.category} />
            <MetaField label="Role" value={project.role} />
            <MetaField label="Project" value={project.client} />
          </dl>

          <hr className="border-border" />

          <blockquote className="border-l-2 border-accent pl-4 text-[1.25rem] leading-snug">
            {project.summary}
          </blockquote>

          {project.relatedLinks && project.relatedLinks.length > 0 ? (
            <nav className="space-y-2">
              {project.relatedLinks.map((link) => (
                <button
                  key={link.slug}
                  type="button"
                  onClick={() => onNavigate(link.slug)}
                  className="block text-left link"
                >
                  {link.label}
                </button>
              ))}
            </nav>
          ) : null}

          <hr className="border-border" />

          {caseStudy ? (
            <>
              <section>
                <SectionTitle>Overview</SectionTitle>
                <dl className="mt-4 space-y-3">
                  <div>
                    <dt className="text-[0.9375rem] text-muted">Role</dt>
                    <dd className="mt-1">{project.role}</dd>
                  </div>
                  {caseStudy.team ? (
                    <div>
                      <dt className="text-[0.9375rem] text-muted">Team</dt>
                      <dd className="mt-1">{caseStudy.team}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt className="text-[0.9375rem] text-muted">Timeline</dt>
                    <dd className="mt-1">{caseStudy.timeline}</dd>
                  </div>
                  <div>
                    <dt className="text-[0.9375rem] text-muted">Tools</dt>
                    <dd className="mt-1">{project.tools.join(", ")}</dd>
                  </div>
                </dl>
              </section>

              <section>
                <SectionTitle>Problem</SectionTitle>
                <TextBlock text={caseStudy.problem} />
              </section>

              <section>
                <SectionTitle>Process</SectionTitle>
                <ol className="mt-4 max-w-[40rem] space-y-4">
                  {caseStudy.process.map((step, index) => (
                    <li key={step.label} className="border-t border-border pt-4 first:border-t-0 first:pt-0">
                      <p className="font-semibold">
                        {index + 1}. {step.label}
                      </p>
                      <p className="mt-1.5 leading-relaxed">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </section>

              <section>
                <SectionTitle>Solution</SectionTitle>
                <TextBlock text={caseStudy.solution} />
              </section>

              <section>
                <SectionTitle>Outcome</SectionTitle>
                <div className="mt-4 space-y-3">
                  {caseStudy.outcome.map((result) => (
                    <HighlightCard key={result} project={project} text={result} />
                  ))}
                </div>
              </section>

              {caseStudy.learnings ? (
                <section>
                  <SectionTitle>Learnings</SectionTitle>
                  <TextBlock text={caseStudy.learnings} />
                </section>
              ) : null}
            </>
          ) : (
            <>
              <section>
                <SectionTitle>Highlights</SectionTitle>
                <div className="mt-4 space-y-3">
                  {project.results.map((result) => (
                    <HighlightCard key={result} project={project} text={result} />
                  ))}
                </div>
              </section>
              <section>
                <SectionTitle>Problem</SectionTitle>
                <TextBlock text={project.problem} />
              </section>
              <section>
                <SectionTitle>Process</SectionTitle>
                <TextBlock text={project.process} />
              </section>
            </>
          )}

          {project.gallery && project.gallery.length > 0 ? (
            <section>
              <SectionTitle>Screens</SectionTitle>
              <ProjectGallery images={project.gallery} />
            </section>
          ) : null}

          {project.financials && project.financials.length > 0 ? (
            <section>
              <p className="text-[1.5rem] font-semibold leading-tight">
                Financials
              </p>
              <ProjectFinancials rows={project.financials} />
            </section>
          ) : null}

          {project.embeds && project.embeds.length > 0 ? (
            <section>
              <p className="text-[1.5rem] font-semibold leading-tight">
                Video
              </p>
              <ProjectEmbeds embeds={project.embeds} />
            </section>
          ) : null}

          {!caseStudy ? (
            <>
          <section>
            <p className="text-[1.5rem] font-semibold leading-tight">
              Tools
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-sm bg-tint px-3 py-1 text-[0.9375rem]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </section>

            </>
          ) : null}

          {project.keywords.length > 0 ? (
            <section>
              <p className="text-[1.5rem] font-semibold leading-tight">
                Keywords
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-sm bg-tint px-3 py-1 text-[0.9375rem]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
