"use client";

import { useMemo, useState } from "react";
import type { SecurityItem } from "@/lib/types";
import { cn } from "@/lib/utils";

type SecurityAccordionProps = {
  title: string;
  items: SecurityItem[];
};

export function SecurityAccordion({ title, items }: SecurityAccordionProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  const activeItem = useMemo(
    () => items.find((item) => item.id === activeId) ?? items[0],
    [activeId, items],
  );

  if (!activeItem) {
    return null;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[470px_706px] lg:gap-[244px]">
      <div>
        <h2 className="max-w-[505px] text-[32px] leading-[1.1] font-medium tracking-[-0.02em] text-foreground md:text-[40px]">
          {title}
        </h2>

        <div className="mt-12 border-t border-black/10 lg:mt-[214px]">
          {items.map((item) => {
            const isActive = item.id === activeItem.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={cn(
                  "flex w-full border-b border-black/10 text-left transition-colors duration-200",
                  isActive ? "py-[20px]" : "py-[19px]",
                )}
                aria-expanded={isActive}
              >
                <div className="relative flex w-full gap-3">
                  <span
                    className={cn(
                      "mt-[3px] h-3 w-3 shrink-0 rounded-full bg-[#1f1f1f] transition-opacity duration-200",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  />
                  <div className="min-w-0">
                    <p
                      className={cn(
                        "text-[16px] leading-[1.1] font-medium tracking-[-0.01em] text-foreground",
                        !isActive && "text-foreground",
                      )}
                    >
                      {item.title}
                    </p>
                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out",
                        isActive
                          ? "mt-2 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <p className="max-w-[409px] overflow-hidden text-[14px] leading-[1.3] text-muted">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-[420px] rounded-[24px] bg-panel-muted lg:h-[686px]" />
    </div>
  );
}
