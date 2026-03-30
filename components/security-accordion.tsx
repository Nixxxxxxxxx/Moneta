"use client";

import { useMemo, useState } from "react";
import { MinusIcon, PlusIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import type { SecurityItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type SecurityAccordionProps = {
  items: SecurityItem[];
};

export function SecurityAccordion({ items }: SecurityAccordionProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? items[0],
    [activeId, items],
  );

  if (!activeItem) {
    return null;
  }

  return (
    <div className="grid gap-8 xl:grid-cols-[minmax(260px,0.58fr)_minmax(320px,0.88fr)_minmax(320px,0.74fr)]">
      <div className="xl:pr-4">
        <SectionHeading
          title="Гарантируем безопасность каждой транзакции"
          description="Сложный набор мер безопасности разбили на отдельные пункты. Так пользователь видит структуру: от базового аудита до шифрования и антифрод-логики."
        />
      </div>

      <div className="rounded-[30px] bg-panel-muted p-4 shadow-card sm:p-6">
        <div className="stack-grid flex min-h-[420px] flex-col rounded-[24px] border border-black/6 bg-white p-6">
          <div className="flex items-center justify-between gap-3 rounded-full bg-panel-muted px-4 py-3">
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">
              {activeItem.visualLabel}
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-foreground">
              Активный сценарий
            </span>
          </div>
          <h3 className="mt-8 max-w-[18ch] text-[28px] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
            {activeItem.title}
          </h3>
          <p className="mt-4 max-w-[30rem] text-sm leading-6 text-muted">
            {activeItem.summary}
          </p>

          <div className="mt-8 space-y-4">
            {activeItem.visualSteps.map((step, index) => (
              <div
                key={step}
                className="relative rounded-[22px] border border-black/7 bg-panel-muted px-5 py-4"
              >
                {index < activeItem.visualSteps.length - 1 ? (
                  <span className="pulse-line absolute left-9 top-full h-5 w-px bg-black/18" />
                ) : null}
                <div className="flex gap-4">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-6 text-foreground">{step}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            {activeItem.points.map((point) => (
              <span
                key={point}
                className="rounded-full border border-black/8 bg-white px-3 py-2 text-xs font-medium text-foreground"
              >
                {point}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const isActive = item.id === activeItem.id;
          const panelId = `${item.id}-panel`;
          const buttonId = `${item.id}-button`;

          return (
            <article
              key={item.id}
              className={cn(
                "rounded-[24px] border border-black/6 bg-panel-muted px-5 py-3 transition",
                isActive && "bg-white shadow-card",
              )}
            >
              <button
                id={buttonId}
                type="button"
                aria-expanded={isActive}
                aria-controls={panelId}
                onClick={() => setActiveId(item.id)}
                className="flex w-full items-start justify-between gap-4 py-2 text-left"
              >
                <span className="text-base font-medium leading-6 text-foreground">
                  {item.title}
                </span>
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/8 bg-white text-foreground">
                  {isActive ? (
                    <MinusIcon className="h-4 w-4" />
                  ) : (
                    <PlusIcon className="h-4 w-4" />
                  )}
                </span>
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className={cn(
                  "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                  isActive
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-70",
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-4 pr-12">
                    <p className="text-sm leading-6 text-muted">{item.summary}</p>
                    <p className="mt-3 text-sm leading-6 text-subtle">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
