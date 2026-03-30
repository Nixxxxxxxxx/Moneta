"use client";

import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/button-link";
import { CloseIcon, MenuIcon } from "@/components/icons";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  navigation: NavItem[];
  consultationHref: string;
  dashboardHref: string;
  className?: string;
};

export function SiteHeader({
  navigation,
  consultationHref,
  dashboardHref,
  className,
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

  return (
    <div className={cn("relative", className)}>
      <div className="flex items-center gap-6">
        <a
          href="#top"
          className="flex h-12 w-[128px] shrink-0 items-center justify-between overflow-hidden"
          aria-label="Монета"
        >
          <span className="text-[24px] leading-none font-semibold tracking-[-0.08em] text-foreground">
            монета
          </span>
          <span className="h-full w-[6px] rounded-full bg-[#f9a000]" />
        </a>

        <nav className="hidden items-center gap-[24px] lg:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[14px] leading-[1.3] font-medium text-foreground transition hover:opacity-60"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-3 lg:flex">
          <ButtonLink
            href={consultationHref}
            variant="ghost"
            size="md"
            className="w-[165px]"
          >
            Консультация
          </ButtonLink>
          <ButtonLink
            href={dashboardHref}
            variant="secondary"
            size="md"
            className="w-[214px]"
            showIcon
          >
            Личный кабинет
          </ButtonLink>
        </div>

        <div className="ml-auto flex items-center gap-2 lg:hidden">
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

      {open ? (
        <div className="mt-4 rounded-[24px] bg-white p-4 shadow-soft lg:hidden">
          <nav className="space-y-1">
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
          <div className="mt-3 grid gap-2">
            <ButtonLink
              href={consultationHref}
              variant="ghost"
              size="sm"
              className="w-full border border-black/8"
            >
              Консультация
            </ButtonLink>
            <ButtonLink
              href={dashboardHref}
              variant="secondary"
              size="sm"
              className="w-full"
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
