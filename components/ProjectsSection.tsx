import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import {
  otherProjects,
  pick,
  projects,
  type Locale,
  type Project,
} from "@/lib/site";
import ProjectShot from "./ProjectShot";
import ProjectCard from "./ProjectCard";

function ProjectCase({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("projects");
  const tc = useTranslations("common");
  const title = pick(project.title, locale);

  return (
    <article
      id={project.slug}
      className="shot-host grid scroll-mt-8 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-12"
    >
      <div className="lg:sticky lg:top-8 lg:self-start">
        <ProjectShot
          project={project}
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
        />
      </div>

      <div className="min-w-0">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
          {title}
        </h2>
        <p className="mt-1 text-sm text-ink-muted">{project.kind[locale]}</p>
        <p className="mt-4 text-base leading-relaxed">
          {project.summary[locale]}
        </p>

        {project.highlights && (
          <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-ink-muted">
            {project.highlights[locale].map((point) => (
              <li key={point} className="flex gap-3">
                <span
                  className="mt-[0.7em] h-px w-3 shrink-0 bg-brand-ink"
                  aria-hidden
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        <h3 className="mt-6 text-xs font-medium text-ink-muted">{t("stack")}</h3>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={pick(item, locale)} className="chip">
              {pick(item, locale)}
            </li>
          ))}
        </ul>

        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary mt-7"
        >
          <span className="sr-only">{title}: </span>
          {tc("visitSite")}
          <ArrowUpRight className="rtl:-scale-x-100" aria-hidden />
        </a>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const t = useTranslations("projects");

  return (
    <>
      <section className="border-b border-line">
        <div className="shell py-12 sm:py-16 lg:py-20">
          <header className="max-w-2xl">
            <h1 className="text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              {t("title")}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              {t("text")}
            </p>
          </header>

          <div className="mt-14 flex flex-col divide-y divide-line">
            {projects.map((project, index) => (
              <div
                key={project.slug}
                className="py-12 first:pt-0 last:pb-0 lg:py-16"
              >
                <ProjectCase project={project} priority={index === 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="other-title">
        <div className="shell py-14 lg:py-20">
          <h2
            id="other-title"
            className="text-2xl font-semibold tracking-tight"
          >
            {t("otherTitle")}
          </h2>
          <p className="mt-2 text-ink-muted">{t("otherText")}</p>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {otherProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
