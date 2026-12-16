"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import {
  Download,
  FolderGit2,
  House,
  Layers,
  Mail,
  MapPin,
  UserRound,
  X,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { Link, usePathname } from "@/i18n/navigation";
import { profile } from "@/lib/site";
import avatar from "@/public/hema.png";
import ThemeToggle from "./ThemeToggle";
import LocaleSwitcher from "./LocaleSwitcher";

const navItems = [
  { key: "home", href: "/", icon: House },
  { key: "about", href: "/about", icon: UserRound },
  { key: "skills", href: "/skills", icon: Layers },
  { key: "projects", href: "/projects", icon: FolderGit2 },
  { key: "contact", href: "/contact", icon: Mail },
] as const;

function VerifiedBadge({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M9.593 3.322c.717-.884 2.098-.884 2.815 0 .378.466.995.66 1.567.487.72-.217 1.504.19 1.736.914l.146.454c.13.407.446.727.85.86l.437.144c.718.238 1.117 1.008.897 1.73-.17.56.015 1.166.469 1.541.68.564.68 1.62 0 2.184-.454.375-.639.98-.469 1.541.22.722-.179 1.492-.897 1.73l-.436.144a1.4 1.4 0 0 0-.851.86l-.146.454c-.232.723-1.016 1.131-1.736.914-.572-.173-1.19.021-1.567.487-.717.884-2.098.884-2.815 0a1.4 1.4 0 0 0-1.567-.487c-.72.217-1.504-.19-1.736-.914l-.146-.454a1.4 1.4 0 0 0-.85-.86l-.437-.144c-.718-.238-1.117-1.008-.897-1.73.17-.56-.015-1.166-.469-1.541-.68-.564-.68-1.62 0-2.184.454-.375.639-.981.469-1.541-.22-.722.179-1.492.897-1.73l.436-.144c.404-.133.72-.453.85-.86l.146-.454c.232-.723 1.016-1.131 1.736-.914.572.173 1.19-.021 1.567-.487Z" />
      <path
        d="m9 12.75 1.75 1.75 3.5-3.5"
        transform="translate(0 -1.5)"
        stroke="#fff"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default function Sidebar() {
  const t = useTranslations("nav");
  const ts = useTranslations("sidebar");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [showPhoto, setShowPhoto] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!showPhoto) return;
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowPhoto(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [showPhoto]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <aside className="flex w-full shrink-0 flex-col gap-4 border-b border-line p-4 sm:px-8 lg:sticky lg:top-0 lg:h-dvh lg:w-[264px] lg:gap-8 lg:border-e lg:border-b-0 lg:px-6 lg:py-8">
        {/* Identity */}
        <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-5">
          <button
            type="button"
            onClick={() => setShowPhoto(true)}
            aria-label={ts("viewImage")}
            className="group relative size-12 shrink-0 overflow-hidden rounded-full ring-1 ring-line transition-shadow hover:ring-2 hover:ring-brand lg:size-20"
          >
            <Image
              src={avatar}
              alt=""
              fill
              sizes="80px"
              placeholder="blur"
              priority
              className="object-cover"
            />
          </button>

          <div className="min-w-0 flex-1">
            <div dir="ltr" className="flex items-center gap-1.5 rtl:justify-end">
              <p className="truncate text-[15px] font-semibold tracking-tight lg:text-lg">
                {profile.name}
              </p>
              <VerifiedBadge className="size-4 shrink-0 text-sky-500 lg:size-5" />
            </div>
            <p className="truncate text-[13px] text-ink-muted lg:mt-0.5 lg:text-sm">
              {ts("role")}
            </p>
            <p className="mt-0.5 hidden items-center gap-1.5 text-sm text-ink-muted lg:flex">
              <MapPin className="size-3.5" aria-hidden />
              {ts("location")}
            </p>
            <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-ok/30 bg-ok-bg px-2 py-0.5 text-[11px] font-medium text-ok lg:mt-4 lg:px-2.5 lg:py-1 lg:text-xs">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inset-0 animate-ping rounded-full bg-ok opacity-60 motion-reduce:hidden" />
                <span className="relative size-1.5 rounded-full bg-ok" />
              </span>
              {ts("status")}
            </p>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <LocaleSwitcher />
          </div>
        </div>

        {/* Navigation */}
        <nav className="mobile-nav -mx-4 overflow-x-auto px-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0">
          <ul className="flex gap-1 lg:flex-col">
            {navItems.map(({ key, href, icon: Icon }) => {
              const active = isActive(href);
              return (
                <li key={key} className="shrink-0">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 sm:px-3 text-sm transition-colors lg:py-2.5 ${
                      active
                        ? "bg-surface-2 font-medium text-ink"
                        : "text-ink-muted hover:bg-surface-2/60 hover:text-ink"
                    }`}
                  >
                    <Icon
                      className={`hidden size-4 shrink-0 sm:block ${active ? "text-brand-ink" : ""}`}
                      aria-hidden
                    />
                    {t(key)}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer (desktop) */}
        <div className="mt-auto hidden flex-col gap-4 lg:flex">
          <a href={profile.cv} download className="btn btn-secondary w-full">
            <Download aria-hidden />
            {tc("downloadCv")}
          </a>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                <SiGithub className="size-4" aria-hidden />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <FaLinkedinIn className="size-4" aria-hidden />
              </a>
            </div>
            <div className="flex items-center gap-1.5">
              <ThemeToggle />
              <LocaleSwitcher />
            </div>
          </div>

          <p
            dir="ltr"
            className="border-t border-line pt-4 text-xs text-ink-muted rtl:text-right"
          >
            {ts("copyright", { year: new Date().getFullYear() })}
          </p>
        </div>
      </aside>

      {showPhoto &&
        createPortal(
          <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm animate-in fade-in-0 duration-200"
            onClick={() => setShowPhoto(false)}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={() => setShowPhoto(false)}
              aria-label={ts("closeImage")}
              className="absolute inset-e-5 top-5 inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="size-5" aria-hidden />
            </button>
            <div
              role="dialog"
              aria-modal="true"
              aria-label={profile.name}
              className="relative aspect-square w-[min(80vw,560px)] overflow-hidden rounded-full ring-4 ring-white/80 shadow-2xl animate-in zoom-in-95 duration-200"
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={avatar}
                alt={profile.name}
                fill
                sizes="560px"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
