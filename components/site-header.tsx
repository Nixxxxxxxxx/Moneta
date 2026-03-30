"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { CloseIcon, MenuIcon } from "@/components/icons";
import type { NavItem } from "@/lib/types";

type SiteHeaderProps = {
  navigation: NavItem[];
  consultationHref: string;
  dashboardHref: string;
};

export function SiteHeader({
  navigation,
  consultationHref,
  dashboardHref,
}: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      document.documentElement.style.removeProperty("overflow");
      return;
    }

    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.removeProperty("overflow");
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="sticky top-4 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] rounded-full border border-black/6 bg-white/90 px-4 py-3 shadow-card backdrop-blur-xl sm:px-5">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-3 rounded-full px-1 py-1 text-foreground"
          >
            <span className="text-[21px] leading-none font-medium tracking-[-0.05em]">
              монета
            </span>
            <span className="h-7 w-1 rounded-full bg-[#f9a000]" />
          </a>

          <nav className="ml-4 hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-foreground transition hover:text-black/60"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto hidden items-center gap-2 sm:flex">
            <ButtonLink href={consultationHref} variant="ghost" size="md">
              Консультация
            </ButtonLink>
            <ButtonLink href={dashboardHref} variant="secondary" size="md" showIcon>
              Личный кабинет
            </ButtonLink>
          </div>

          <div className="ml-auto flex items-center gap-2 sm:hidden">
            <ButtonLink href={consultationHref} variant="primary" size="sm">
              Связаться
            </ButtonLink>
            <button
              type="button"
              aria-label={open ? "Закрыть меню" : "Открыть меню"}
              aria-expanded={open}
              onClick={() => setOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/8 bg-white text-foreground transition hover:bg-black/4"
            >
              {open ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-3 max-w-[1600px] rounded-[28px] border border-black/8 bg-white p-5 shadow-soft sm:hidden">
          <nav className="space-y-2">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base text-foreground transition hover:bg-black/4"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 grid gap-2">
            <ButtonLink
              href={consultationHref}
              variant="secondary"
              className="w-full"
            >
              Консультация
            </ButtonLink>
            <ButtonLink
              href={dashboardHref}
              variant="ghost"
              className="w-full border border-black/8"
              showIcon
            >
              Личный кабинет
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
