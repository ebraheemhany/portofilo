import { useLocale, useTranslations } from "next-intl";
import { pick, skillGroups, type Locale } from "@/lib/site";

export default function SkillsSection() {
  const t = useTranslations("skills");
  const locale = useLocale() as Locale;

  return (
    <section>
      <div className="shell py-12 sm:py-16 lg:py-20">
        <header className="max-w-2xl">
          <h1 className="text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
            {t("title")}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
            {t("subtitle")}
          </p>
        </header>

        <dl className="mt-12 divide-y divide-line border-y border-line">
          {skillGroups.map((group) => (
            <div
              key={group.key}
              className="grid gap-3 py-6 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-12"
            >
              <dt className="text-sm font-medium md:pt-1.5">
                {t(`categories.${group.key}`)}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map(({ name, icon: Icon }) => (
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
          ))}
        </dl>
      </div>
    </section>
  );
}
