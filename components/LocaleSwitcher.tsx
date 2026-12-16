"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Check, ChevronDown } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: "en", label: "English", flag: "https://flagcdn.com/w40/gb.png" },
  { code: "ar", label: "العربية", flag: "https://flagcdn.com/w40/eg.png" },
] as const;

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("sidebar");

  const current =
    languages.find((lang) => lang.code === locale) ?? languages[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={t("language")}
        className="flex h-9 items-center gap-1.5 rounded-[0.625rem] border border-line bg-surface px-2.5 text-sm text-ink transition-colors hover:border-line-strong hover:bg-surface-2"
      >
        <span className="relative h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px]">
          <Image src={current.flag} alt="" fill sizes="20px" className="object-cover" />
        </span>
        <span className="font-medium">{current.code.toUpperCase()}</span>
        <ChevronDown className="size-3.5 text-ink-muted" aria-hidden />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-40">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => router.replace(pathname, { locale: lang.code })}
            className="flex cursor-pointer items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2">
              <span className="relative h-3.5 w-5 shrink-0 overflow-hidden rounded-[3px]">
                <Image src={lang.flag} alt="" fill sizes="20px" className="object-cover" />
              </span>
              <span lang={lang.code}>{lang.label}</span>
            </span>
            {lang.code === locale && (
              <Check className="size-3.5 text-brand-ink" aria-hidden />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
