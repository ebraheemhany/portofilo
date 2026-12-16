import { useTranslations } from "next-intl";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import type { ComponentType } from "react";
import { profile } from "@/lib/site";
import CopyButton from "./CopyButton";

type Channel = {
  key: "email" | "phone" | "linkedin" | "github" | "location";
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  value: string;
  href?: string;
  external?: boolean;
  copyable?: boolean;
  ltr?: boolean;
};

export default function ContactSection() {
  const t = useTranslations("contact");
  const tc = useTranslations("common");
  const ts = useTranslations("sidebar");

  const channels: Channel[] = [
    {
      key: "email",
      icon: Mail,
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true,
      ltr: true,
    },
    {
      key: "phone",
      icon: Phone,
      value: profile.phone,
      href: profile.phoneHref,
      copyable: true,
      ltr: true,
    },
    {
      key: "linkedin",
      icon: FaLinkedinIn,
      value: profile.linkedinLabel,
      href: profile.linkedin,
      external: true,
      ltr: true,
    },
    {
      key: "github",
      icon: SiGithub,
      value: profile.githubLabel,
      href: profile.github,
      external: true,
      ltr: true,
    },
    { key: "location", icon: MapPin, value: ts("location") },
  ];

  return (
    <section>
      <div className="shell grid items-start gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:py-20">
        <div>
          <h1 className="max-w-[16ch] text-[2rem] font-semibold leading-tight tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink-muted sm:text-lg">
            {t("text")}
          </p>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-ok/30 bg-ok-bg px-3 py-1 text-xs font-medium text-ok">
            <span className="size-1.5 rounded-full bg-ok" aria-hidden />
            {t("status")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.emailCompose}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Mail aria-hidden />
              {t("cta")}
            </a>
            <a href={profile.cv} download className="btn btn-secondary">
              <Download aria-hidden />
              {tc("downloadCv")}
            </a>
          </div>
        </div>

        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
          {channels.map(({ key, icon: Icon, value, href, external, copyable, ltr }) => {
            const body = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ink-muted transition-colors group-hover:text-brand-ink">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-ink-muted">
                    {t(`labels.${key}`)}
                  </span>
                  <span
                    dir={ltr ? "ltr" : undefined}
                    className="block truncate text-[15px] font-medium"
                  >
                    {value}
                  </span>
                </span>
              </>
            );

            return (
              <li key={key} className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                {href ? (
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex min-w-0 flex-1 items-center gap-4 rounded-lg"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex min-w-0 flex-1 items-center gap-4">{body}</div>
                )}
                {copyable && <CopyButton value={value} />}
                {external && (
                  <ArrowUpRight
                    className="size-4 shrink-0 text-ink-muted rtl:-scale-x-100"
                    aria-hidden
                  />
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
