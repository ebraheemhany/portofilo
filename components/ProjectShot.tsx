import Image from "next/image";
import type { Project } from "@/lib/site";

/**
 * Screenshot frame for a project. Pans through the capture when its
 * nearest `.shot-host` ancestor is hovered (see `.shot` in globals.css).
 * Hidden from assistive tech: the visible "Visit live site" link next to
 * it is the accessible way in.
 */
export default function ProjectShot({
  project,
  sizes,
  priority = false,
  className = "",
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
      aria-hidden="true"
      className={`relative block aspect-16/10 overflow-hidden rounded-xl border border-line bg-surface-2 shadow-soft transition-colors hover:border-line-strong ${className}`}
    >
      <Image
        src={project.image}
        alt=""
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        className="shot"
      />
    </a>
  );
}
