"use client";

import { useEffect, useState, type MouseEvent } from "react";

import type { Project } from "@/lib/site-content";
import { allCaseStudies, cardOutcomes, workSections } from "@/lib/site-content";
import { ProjectThumb } from "@/components/project-media";
import { ProjectPanel } from "@/components/project-panel";

type SelectHandler = (project: Project) => void;

function open(event: MouseEvent<HTMLAnchorElement>, project: Project, onSelect: SelectHandler) {
  // Let new-tab and modified clicks go to the real /work/<slug> page.
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  onSelect(project);
}

function Feature({ project, onSelect }: { project: Project; onSelect: SelectHandler }) {
  return (
    <a
      href={`/work/${project.slug}`}
      onClick={(event) => open(event, project, onSelect)}
      className="row grid grid-cols-[minmax(0,1fr)] items-center gap-8 lg:grid-cols-12 lg:gap-10"
    >
      <div className="lg:col-span-7">
        <div className="aspect-[16/9] overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-black/10">
          <ProjectThumb project={project} sizes="(min-width: 1024px) 640px, 100vw" eager />
        </div>
      </div>
      <div className="lg:col-span-5">
        <h3 className="row-title underline decoration-border decoration-1 underline-offset-[0.25em] transition-colors">
          {project.title}
        </h3>
        <p className="mt-1 text-muted">
          {project.role}, {project.year}
        </p>
        <p className="mt-5">
          I led a team of up to 15 and owned UX and UI quality. The onboarding redesign raised
          first-video creation by about 20%. At its peak WOXO had 1,500 creators and 325K+ videos
          generated.
        </p>
        <p className="mt-5 text-accent">Read the case study</p>
      </div>
    </a>
  );
}

function Row({ project, onSelect }: { project: Project; onSelect: SelectHandler }) {
  return (
    <a
      href={`/work/${project.slug}`}
      onClick={(event) => open(event, project, onSelect)}
      className="row grid grid-cols-[minmax(0,1fr)] items-center gap-x-8 gap-y-4 py-8 sm:grid-cols-[13rem_minmax(0,1fr)] md:grid-cols-[16rem_minmax(0,1fr)_13rem]"
    >
      <div className="aspect-[16/10] overflow-hidden rounded-md outline outline-1 -outline-offset-1 outline-black/10">
        <ProjectThumb project={project} sizes="256px" />
      </div>
      <div>
        <h3 className="row-title underline decoration-border decoration-1 underline-offset-[0.25em] transition-colors">
          {project.title}
        </h3>
        {cardOutcomes[project.slug] ? (
          <p className="mt-2 max-w-[34rem]">{cardOutcomes[project.slug]}</p>
        ) : null}
      </div>
      <p className="text-[0.9375rem] text-muted sm:col-start-2 md:col-start-auto">
        {project.role}
        <br />
        {project.year}
      </p>
    </a>
  );
}

export function WorkGallery({ initialSlug }: { initialSlug?: string }) {
  const [selected, setSelectedState] = useState<Project | null>(
    () => allCaseStudies.find((project) => project.slug === initialSlug) ?? null,
  );

  const setSelected = (project: Project | null) => {
    setSelectedState(project);
    const path = project ? `/work/${project.slug}` : "/";
    if (window.location.pathname !== path) window.history.pushState(null, "", path);
  };

  useEffect(() => {
    const onPopState = () => {
      const match = window.location.pathname.match(/^\/work\/([^/]+)/);
      setSelectedState(
        allCaseStudies.find((project) => project.slug === match?.[1]) ?? null,
      );
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section id="work" className="container scroll-mt-8 pb-24 md:pb-32">
      <div className="space-y-24 md:space-y-32">
        {workSections.map((section, index) => {
          const [first, ...rest] = section.projects;
          const featured = index === 0 ? first : null;
          const list = featured ? rest : section.projects;
          return (
            <div key={section.id}>
              <h2>{section.title}</h2>
              <p className="mt-3 max-w-[34rem] text-muted">{section.description}</p>
              {featured ? (
                <div className="mt-12">
                  <Feature project={featured} onSelect={setSelected} />
                </div>
              ) : null}
              <div
                className={`divide-y divide-border border-y border-border ${featured ? "mt-14" : "mt-10"}`}
              >
                {list.map((project) => (
                  <Row key={project.slug} project={project} onSelect={setSelected} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selected ? (
        <ProjectPanel
          project={selected}
          onClose={() => setSelected(null)}
          onNavigate={(slug) => {
            const next = allCaseStudies.find((project) => project.slug === slug);
            if (next) setSelected(next);
          }}
        />
      ) : null}
    </section>
  );
}
