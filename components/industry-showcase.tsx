"use client";

import { useMemo, useState } from "react";
import type { IndustryTab } from "@/lib/types";
import { cn } from "@/lib/utils";

type IndustryShowcaseProps = {
  tabs: IndustryTab[];
};

export function IndustryShowcase({ tabs }: IndustryShowcaseProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "");

  const active = useMemo(
    () => tabs.find((tab) => tab.id === activeTab) ?? tabs[0],
    [activeTab, tabs],
  );

  if (!active) {
    return null;
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="Категории отраслей"
        className="relative flex gap-10 border-b border-black/8"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative pb-[17px] pt-[10px] text-[18px] leading-[1.3] font-medium transition-colors",
                isActive
                  ? "text-foreground"
                  : "text-[rgba(31,31,31,0.48)] hover:text-foreground",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#0044ff] transition-opacity",
                  isActive ? "opacity-100" : "opacity-0",
                )}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-[42px] overflow-hidden">
        <div
          key={active.id}
          className={cn(
            "hide-scrollbar flex gap-3 overflow-x-auto pb-2 transition duration-300 ease-out lg:overflow-visible lg:pb-0",
            active.id === tabs[0]?.id && "lg:w-max",
          )}
        >
          {active.cards.map((card) => (
            <article
              key={`${active.id}-${card.title}`}
              className="flex h-[428px] min-w-[320px] flex-col rounded-[20px] bg-panel-muted p-6 sm:min-w-[452px] lg:w-[452px]"
            >
              <h3 className="max-w-[22ch] text-[20px] leading-[1.1] font-medium tracking-[-0.01em] text-foreground">
                {card.title}
              </h3>
              <p className="mt-[2px] max-w-[409px] text-[20px] leading-[1.1] font-medium tracking-[-0.01em] text-black/30">
                {card.headline}
              </p>
              <p className="mt-auto max-w-[343px] text-[14px] leading-[1.3] text-muted">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
