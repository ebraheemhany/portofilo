import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { pick, type Locale, type Project } from "@/lib/site";
import ProjectShot from "./ProjectShot";

/** Compact project entry: screenshot, name, one-line summary, stack. */
export default function ProjectCard({
  project,
  featured = false,
  priority = false,
  headingLevel = "h3",
}: {
  project: Project;
  featured?: boolean;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("common");
  const title = pick(project.title, locale);
  const Heading = headingLevel;

  return (
    <article
      className={`shot-host flex flex-col gap-5 ${
        featured
          ? "lg:grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-10"
          : ""
      }`}
    >
      <ProjectShot
        project={project}
        priority={priority}
        sizes={
          featured
            ? "(min-width: 1024px) 640px, 100vw"
            : "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
        }
      />

      <div className="min-w-0">
        <Heading
          className={`font-semibold tracking-tight ${featured ? "text-2xl" : "text-lg"}`}
        >
          {title}
        </Heading>
        <p className="mt-1 text-sm text-ink-muted">{project.kind[locale]}</p>
        <p
          className={`mt-3 leading-relaxed ${featured ? "text-base" : "text-[15px]"}`}
        >
          {project.summary[locale]}
        </p>
        <p className="mt-3 text-[13px] leading-relaxed text-ink-muted">
          {project.stack.map((item) => pick(item, locale)).join(" · ")}
        </p>
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="link-arrow mt-4"
        >
          <span className="sr-only">{title}: </span>
          {t("visitSite")}
          <ArrowUpRight className="size-4 rtl:-scale-x-100" aria-hidden />
        </a>
      </div>
    </article>
  );
}
