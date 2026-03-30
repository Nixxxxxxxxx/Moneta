"use client";

import { useMemo, useState } from "react";
import type { IndustryTab } from "@/lib/types";
import { cn } from "@/lib/utils";

type IndustryShowcaseProps = {
  tabs: IndustryTab[];
};

export function IndustryShowcase({ tabs }: IndustryShowcaseProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "");

  const currentTab = useMemo(
    () => tabs.find((tab) => tab.id === activeTab) ?? tabs[0],
    [activeTab, tabs],
  );

  if (!currentTab) {
    return null;
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Сценарии Монеты"
        className="hide-scrollbar flex gap-6 overflow-x-auto border-b border-stroke pb-1"
      >
        {tabs.map((tab) => {
          const selected = tab.id === currentTab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative shrink-0 pb-4 text-left text-[18px] leading-7 font-medium transition",
                selected ? "text-foreground" : "text-black/45 hover:text-foreground",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-black transition-opacity",
                  selected ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-6">
        <p className="max-w-[44rem] text-sm leading-6 text-muted">
          {currentTab.description}
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <article className="rounded-[28px] bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-stroke px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-subtle">
              {currentTab.lead.caption}
            </span>
            <span className="rounded-full bg-panel-muted px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-subtle">
              {currentTab.label}
            </span>
          </div>
          <h3 className="mt-5 text-[28px] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
            {currentTab.lead.title}
          </h3>
          <p className="mt-4 max-w-[40rem] text-base leading-7 text-muted">
            {currentTab.lead.description}
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {currentTab.lead.bullets.map((bullet) => (
              <div
                key={bullet}
                className="rounded-[22px] bg-panel-muted px-4 py-4 text-sm leading-6 text-foreground"
              >
                {bullet}
              </div>
            ))}
          </div>
        </article>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {currentTab.cards.map((card) => (
            <article
              key={card.title}
              className="rounded-[24px] border border-black/5 bg-white p-6 shadow-card"
            >
              <p className="text-[22px] leading-[1.15] font-medium tracking-[-0.03em] text-foreground">
                {card.title}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
