import type { Project } from "@/lib/site-content";

export function ProjectLogo({
  project,
  size = 24,
  className = "",
}: {
  project: Project;
  size?: number;
  className?: string;
}) {
  return (
    <img
      src={project.logo}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`}
      aria-hidden
    />
  );
}

/** A real screenshot when the project has one, otherwise its logo on a plain tile. */
export function ProjectThumb({
  project,
  sizes,
  eager = false,
}: {
  project: Project;
  sizes?: string;
  eager?: boolean;
}) {
  if (project.coverImage) {
    return (
      <img
        src={project.coverImage}
        alt=""
        width={1024}
        height={640}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="thumb-img h-full w-full object-cover object-top"
      />
    );
  }
  return (
    <span className="flex h-full w-full items-center justify-center bg-tint">
      <img
        src={project.logo}
        alt=""
        width={96}
        height={96}
        loading="lazy"
        decoding="async"
        className="thumb-img h-14 w-14 object-contain"
      />
    </span>
  );
}
