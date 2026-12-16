import { useLocale, useTranslations } from "next-intl";
import { Download } from "lucide-react";
import { education, experience, profile, type Locale } from "@/lib/site";

export default function AboutSection() {
  const t = useTranslations("about");
  const ts = useTranslations("sidebar");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  const facts = [
    { label: t("factLocation"), value: ts("location") },
    { label: t("factCurrent"), value: t("factCurrentValue") },
    { label: t("factStudy"), value: t("factStudyValue") },
  ];

  return (
    <>
      {/* Story */}
      <section className="border-b border-line">
        <div className="shell grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16 lg:py-20">
          <div>
            <h1 className="max-w-[22ch] text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
              {t("title")}
            </h1>
            <div className="mt-8 flex max-w-[65ch] flex-col gap-5 text-base leading-relaxed sm:text-[17px]">
              <p>{t("p1")}</p>
              <p className="text-ink-muted">{t("p2")}</p>
              <p className="text-ink-muted">{t("p3")}</p>
            </div>
          </div>

          <aside aria-label={t("factsLabel")} className="lg:pt-3">
            <dl className="divide-y divide-line border-y border-line">
              {facts.map((fact) => (
                <div key={fact.label} className="py-4">
                  <dt className="text-xs font-medium text-ink-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 text-[15px]">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a href={profile.cv} download className="btn btn-secondary mt-6 w-full">
              <Download aria-hidden />
              {tc("downloadCv")}
            </a>
          </aside>
        </div>
      </section>

      {/* Experience */}
      <section className="border-b border-line" aria-labelledby="experience-title">
        <div className="shell py-14 lg:py-20">
          <h2
            id="experience-title"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {t("experienceTitle")}
          </h2>

          <ol className="mt-10 border-b border-line">
            {experience.map((job) => (
              <li
                key={job.company}
                className="grid gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)]"
              >
                <p className="text-sm tabular-nums text-ink-muted md:pt-1">
                  {job.period ? (
                    job.period[locale]
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-medium text-ok">
                      <span className="size-1.5 rounded-full bg-ok" aria-hidden />
                      {tc("present")}
                    </span>
                  )}
                </p>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {job.role[locale]}
                    <span className="font-normal text-ink-muted"> · {job.company}</span>
                  </h3>
                  {job.product && (
                    <p className="mt-1 text-sm text-ink-muted">
                      {job.product[locale]}
                    </p>
                  )}
                  <ul className="mt-5 max-w-[72ch] space-y-2.5 text-[15px] leading-relaxed text-ink-muted">
                    {job.points[locale].map((point) => (
                      <li key={point} className="flex gap-3">
                        <span
                          className="mt-[0.7em] h-px w-3 shrink-0 bg-brand-ink"
                          aria-hidden
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Education */}
      <section aria-labelledby="education-title">
        <div className="shell py-14 lg:py-20">
          <h2
            id="education-title"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {t("educationTitle")}
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-3 border-y border-line py-8 md:grid-cols-[11rem_minmax(0,1fr)]">
            <span className="hidden md:block" aria-hidden />
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {education.institution[locale]}
              </h3>
              <p className="mt-1 text-[15px] text-ink-muted">
                {education.detail[locale]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
