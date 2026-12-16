import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Link } from "@/i18n/navigation";
import {
  coreStack,
  experience,
  pick,
  profile,
  projects,
  type Locale,
} from "@/lib/site";
import ProjectCard from "./ProjectCard";

const featuredSlugs = ["mizan", "yalla-book", "masar"];

export default function HomeSection() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  const featured = featuredSlugs
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
  const [lead, ...rest] = featured;

  return (
    <>
      {/* Intro */}
      <section className="border-b border-line">
        <div className="shell pb-12 pt-12 sm:pt-16 lg:pb-14 lg:pt-24">
          <h1 className="max-w-[20ch] text-[2.125rem] font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            {t("text")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-primary">
              {t("ctaProjects")}
              <ArrowRight className="rtl:-scale-x-100" aria-hidden />
            </Link>
            <a href={profile.cv} download className="btn btn-secondary">
              <Download aria-hidden />
              {tc("downloadCv")}
            </a>
          </div>

          <dl className="mt-12 grid gap-6 border-t border-line pt-6 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
            <div>
              <dt className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                <span className="size-1.5 rounded-full bg-ok" aria-hidden />
                {t("nowLabel")}
              </dt>
              <dd className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink-muted">
                {t.rich("now", {
                  strong: (chunks) => <strong>{chunks}</strong>,
                })}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-ink-muted">
                {t("stackLabel")}
              </dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {coreStack.map(({ name, icon: Icon }) => (
                    <li key={pick(name, locale)} className="chip">
                      {Icon && (
                        <Icon className="size-3.5 text-ink-muted" aria-hidden />
                      )}
                      {pick(name, locale)}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Selected work */}
      <section className="border-b border-line" aria-labelledby="work-title">
        <div className="shell py-14 lg:py-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                id="work-title"
                className="text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {t("workTitle")}
              </h2>
              <p className="mt-2 text-ink-muted">{t("workText")}</p>
            </div>
            <Link href="/projects" className="link-arrow">
              {t("allProjects")}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </div>

          <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {lead && (
              <div className="sm:col-span-2">
                <ProjectCard project={lead} featured priority />
              </div>
            )}
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="border-b border-line" aria-labelledby="experience-title">
        <div className="shell grid gap-8 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)] lg:gap-12 lg:py-20">
          <div>
            <h2
              id="experience-title"
              className="text-2xl font-semibold tracking-tight sm:text-3xl"
            >
              {t("experienceTitle")}
            </h2>
            <p className="mt-2 text-ink-muted">{t("experienceText")}</p>
            <Link href="/about" className="link-arrow mt-4">
              {t("moreAbout")}
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
          </div>

          <ol className="divide-y divide-line border-y border-line">
            {experience.map((job) => (
              <li
                key={job.company}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5"
              >
                <div className="min-w-0">
                  <p className="font-medium">
                    {job.role[locale]}
                    <span className="text-ink-muted"> · {job.company}</span>
                  </p>
                  {job.product && (
                    <p className="mt-1 text-sm text-ink-muted">
                      {job.product[locale]}
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-sm tabular-nums text-ink-muted">
                  {job.period ? (
                    job.period[locale]
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-ok">
                      <span className="size-1.5 rounded-full bg-ok" aria-hidden />
                      {tc("present")}
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Close */}
      <section aria-labelledby="close-title">
        <div className="shell py-14 lg:py-20">
          <div className="rounded-2xl bg-brand px-6 py-10 text-on-brand sm:px-10 sm:py-14 lg:px-14">
            <h2
              id="close-title"
              className="max-w-[18ch] text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
            >
              {t("closeTitle")}
            </h2>
            <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-on-brand/80 sm:text-lg">
              {t("closeText")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.emailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-on-brand text-brand hover:bg-on-brand/90"
              >
                <Mail aria-hidden />
                {t("closeCta")}
              </a>
              <a
                href={profile.cv}
                download
                className="btn border border-on-brand/25 text-on-brand hover:bg-on-brand/10"
              >
                <Download aria-hidden />
                {tc("downloadCv")}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
