import { Reveal } from "@/components/reveal";
import type { AdvantageCard as AdvantageCardType } from "@/lib/types";

type AdvantageStackProps = {
  cards: AdvantageCardType[];
};

export function AdvantageStack({ cards }: AdvantageStackProps) {
  return (
    <>
      <div className="space-y-6 lg:hidden">
        {cards.map((card, index) => (
          <Reveal key={card.title} delay={index * 90}>
            <AdvantageCard card={card} />
          </Reveal>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="relative space-y-8">
          {cards.map((card, index) => (
            <div
              key={card.title}
              className="sticky"
              style={{ top: `${96 + index * 24}px` }}
            >
              <Reveal delay={index * 80}>
                <AdvantageCard card={card} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AdvantageCard({ card }: { card: AdvantageCardType }) {
  return (
    <article className="overflow-hidden rounded-[30px] bg-white shadow-card">
      <div className="flex items-center gap-3 bg-[#f7f7f7] px-6 py-4">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-white text-xs font-medium text-foreground">
          И
        </span>
        <p className="text-sm text-foreground">{card.label}</p>
      </div>

      <div className="grid gap-8 px-6 py-8 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(360px,0.72fr)] lg:px-10">
        <div>
          <h3 className="max-w-[20ch] text-[28px] leading-[1.08] font-medium tracking-[-0.03em] text-foreground">
            {card.title}
          </h3>
          <p className="mt-5 max-w-[34rem] text-base leading-7 text-muted">
            {card.summary}
          </p>
          <p className="mt-8 max-w-[32rem] text-sm leading-6 text-subtle">
            {card.outcome}
          </p>
        </div>

        <div className="stack-grid rounded-[26px] bg-panel-muted p-4">
          <div className="rounded-[22px] border border-black/6 bg-white p-5">
            <div className="grid gap-3">
              {card.bullets.map((bullet, index) => (
                <div
                  key={bullet}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-panel-muted px-4 py-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-foreground">
                      {bullet}
                    </span>
                  </div>
                  <span className="h-2.5 w-2.5 rounded-full bg-black/30" />
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-dashed border-black/10 px-4 py-4 text-sm leading-6 text-muted">
              Схема потоков и маршрутов показывается в упрощенном виде, чтобы в
              v1 сохранить читаемость и при этом дать ощущение живой механики,
              а не пустой заглушки.
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
