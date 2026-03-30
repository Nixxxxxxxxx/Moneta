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
          <Reveal key={card.label} delay={index * 80}>
            <AdvantageCard card={card} />
          </Reveal>
        ))}
      </div>

      <div className="hidden lg:block">
        <div className="relative mx-auto w-[1135px] space-y-0">
          {cards.map((card, index) => (
            <div
              key={card.label}
              className="sticky"
              style={{ top: `${124 + index * 48}px` }}
            >
              <Reveal delay={index * 70}>
                <AdvantageCard card={card} desktop />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AdvantageCard({
  card,
  desktop = false,
}: {
  card: AdvantageCardType;
  desktop?: boolean;
}) {
  return (
    <article className="overflow-hidden rounded-[24px] bg-white shadow-card">
      <div className="flex h-12 items-center gap-2 bg-[#f7f7f7] px-6">
        <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-[7.5px] bg-white text-[15px] leading-none font-medium text-foreground">
          И
        </span>
        <p className="text-[14px] leading-[1.3] text-foreground">{card.label}</p>
      </div>

      <div
        className={desktop
          ? "grid h-[531px] grid-cols-[444px_1fr] gap-[186px] px-8 py-9"
          : "grid gap-8 px-6 py-8"}
      >
        <div className="flex flex-col">
          <h3 className="max-w-[420px] text-[24px] leading-[1.1] font-medium tracking-[-0.01em] text-foreground">
            {card.title}
          </h3>
          <p className="mt-4 max-w-[444px] text-[16px] leading-[1.3] text-muted">
            {card.summary}
          </p>
          <p className="mt-auto max-w-[357px] pt-10 text-[16px] leading-[1.3] text-black/30">
            {card.outcome}
          </p>
        </div>

        <div className="flex min-h-[260px] items-center justify-center rounded-[24px] bg-panel-muted px-10 text-center">
          <p className="max-w-[404px] text-[24px] leading-[1.1] font-medium tracking-[-0.01em] text-foreground">
            {card.visualText}
          </p>
        </div>
      </div>
    </article>
  );
}
