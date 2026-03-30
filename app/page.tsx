import { AdvantageStack } from "@/components/advantage-stack";
import { AnimatedMetric } from "@/components/animated-metric";
import { ButtonLink } from "@/components/button-link";
import { ArrowUpRightIcon } from "@/components/icons";
import { IndustryShowcase } from "@/components/industry-showcase";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SecurityAccordion } from "@/components/security-accordion";
import { SiteHeader } from "@/components/site-header";
import { landingContent } from "@/lib/content";

export default function Home() {
  const {
    siteConfig,
    navigation,
    hero,
    solutionCards,
    industryTabs,
    capabilities,
    reliability,
    securityItems,
    advantageCards,
    tariffs,
    contactSection,
    footerGroups,
  } = landingContent;

  return (
    <>
      <SiteHeader
        navigation={navigation}
        consultationHref={siteConfig.actions.consultation.href}
        dashboardHref={siteConfig.actions.dashboard.href}
      />
      <main className="px-4 pb-6 sm:px-6 lg:px-8">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6">
          <section
            id="top"
            className="scroll-mt-32 rounded-[32px] bg-panel-bg px-6 py-8 shadow-soft sm:px-10 lg:px-16 lg:py-12"
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.62fr)] lg:items-end">
              <Reveal className="space-y-8">
                <div className="inline-flex w-fit items-center gap-3 rounded-full border border-stroke px-4 py-2 text-[13px] font-medium tracking-[0.12em] text-muted uppercase">
                  <span className="h-2.5 w-2.5 rounded-full bg-black" />
                  {hero.eyebrow}
                </div>
                <div className="space-y-5">
                  <h1 className="max-w-[14ch] text-[40px] leading-[1.05] font-medium tracking-[-0.04em] text-foreground sm:text-[56px] lg:text-[64px]">
                    {hero.title}
                  </h1>
                  <p className="max-w-[38rem] text-base leading-7 text-muted sm:text-lg">
                    {hero.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <ButtonLink
                    href={hero.primaryCta.href}
                    size="lg"
                    variant="primary"
                  >
                    {hero.primaryCta.label}
                  </ButtonLink>
                  <ButtonLink
                    href={hero.secondaryCta.href}
                    size="lg"
                    variant="secondary"
                    showIcon
                  >
                    {hero.secondaryCta.label}
                  </ButtonLink>
                </div>
              </Reveal>

              <Reveal className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                <article className="rounded-[28px] bg-panel-muted p-6 surface-border shadow-card">
                  <p className="text-sm font-medium text-foreground">
                    {hero.aside.title}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-muted">
                    {hero.aside.description}
                  </p>
                  <div className="mt-6 space-y-3">
                    {hero.aside.highlights.map((highlight) => (
                      <div
                        key={highlight.label}
                        className="rounded-2xl border border-black/8 bg-white px-4 py-3"
                      >
                        <p className="text-xl font-medium tracking-[-0.03em] text-foreground">
                          {highlight.value}
                        </p>
                        <p className="mt-1 text-sm text-muted">
                          {highlight.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              </Reveal>
            </div>

            <Reveal className="mt-12">
              <div className="hide-scrollbar flex gap-3 overflow-x-auto pb-2">
                {hero.clientLogos.map((logo, index) => (
                  <div
                    key={`${logo}-${index}`}
                    className="min-w-[220px] rounded-[22px] bg-panel-muted px-5 py-6 text-sm text-muted surface-border sm:min-w-[240px]"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-subtle">
                      Кейсы {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-3 text-sm font-medium text-foreground">
                      {logo}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <section
            id="solutions"
            className="scroll-mt-32 grid gap-6 lg:grid-cols-2"
          >
            {solutionCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 100}>
                <article className="h-full rounded-[32px] bg-panel-bg p-8 shadow-card sm:p-10">
                  <p className="text-sm font-medium uppercase tracking-[0.14em] text-subtle">
                    {card.eyebrow}
                  </p>
                  <h2 className="mt-5 max-w-[18ch] text-[28px] leading-[1.1] font-medium tracking-[-0.03em] text-foreground sm:text-[34px]">
                    {card.title}
                  </h2>
                  <p className="mt-4 max-w-[34rem] text-base leading-7 text-muted">
                    {card.description}
                  </p>
                  <div className="mt-8 space-y-4">
                    {card.bullets.map((bullet) => (
                      <div
                        key={bullet}
                        className="flex gap-3 rounded-2xl bg-panel-muted px-4 py-4"
                      >
                        <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-black" />
                        <p className="text-sm leading-6 text-foreground">
                          {bullet}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <ButtonLink href={card.cta.href} variant="primary" size="lg">
                      {card.cta.label}
                    </ButtonLink>
                  </div>
                </article>
              </Reveal>
            ))}
          </section>

          <section className="rounded-[32px] bg-panel-muted px-6 py-10 sm:px-10 lg:px-16 lg:py-14">
            <Reveal>
              <SectionHeading
                title="Помогаем бизнесу развиваться независимо от размера и отрасли"
                description="Собрали сценарии, в которых Монета закрывает платежную часть без перегруза интерфейса и без тяжелой кастомной разработки."
              />
            </Reveal>
            <div className="mt-8">
              <IndustryShowcase tabs={industryTabs} />
            </div>
          </section>

          <section
            id="capabilities"
            className="scroll-mt-32 rounded-[32px] bg-panel-bg px-6 py-10 shadow-card sm:px-10 lg:px-16 lg:py-14"
          >
            <div className="grid gap-10 lg:grid-cols-[minmax(0,0.74fr)_minmax(0,1fr)]">
              <Reveal>
                <SectionHeading
                  title="Закрываем задачи бизнеса на всех этапах работы с платежами"
                  description="Разбили возможности на понятные модули, чтобы решение читалось блоками и быстро собиралось под конкретный сценарий."
                />
                <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-stroke px-4 py-2 text-sm text-muted">
                  <span className="h-2.5 w-2.5 rounded-full bg-black" />
                  Интернет-эквайринг, прием платежей, платежные ссылки, API и интеграции
                </div>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {capabilities.map((capability, index) => (
                  <Reveal key={capability.title} delay={index * 90}>
                    <article className="h-full rounded-[24px] bg-panel-muted p-6 surface-border">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">
                        {capability.meta}
                      </p>
                      <h3 className="mt-4 text-[22px] leading-[1.15] font-medium tracking-[-0.03em] text-foreground">
                        {capability.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        {capability.description}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section
            id="company"
            className="scroll-mt-32 rounded-[32px] bg-page-bg px-2 py-4 sm:px-4 lg:px-8"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(340px,0.72fr)] lg:items-start">
              <Reveal>
                <div className="px-4 py-4 sm:px-6 lg:px-8">
                  <SectionHeading
                    title={reliability.title}
                    description={reliability.description}
                  />
                  <div className="mt-8">
                    <ButtonLink
                      href={reliability.cta.href}
                      variant="secondary"
                      size="lg"
                    >
                      {reliability.cta.label}
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
              <div className="rounded-[32px] bg-panel-bg px-6 py-4 shadow-card sm:px-8">
                {reliability.stats.map((stat, index) => (
                  <Reveal key={stat.label} delay={index * 80}>
                    <div className="grid gap-2 border-b border-stroke py-6 last:border-b-0 sm:grid-cols-[minmax(0,0.78fr)_minmax(220px,0.5fr)] sm:items-end">
                      <p className="text-base leading-7 text-muted">{stat.label}</p>
                      <div className="text-[40px] leading-none font-medium tracking-[-0.04em] text-foreground sm:text-[48px]">
                        <AnimatedMetric
                          value={stat.value}
                          animation={stat.animation}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section
            id="security"
            className="scroll-mt-32 rounded-[32px] bg-panel-bg px-6 py-10 shadow-card sm:px-10 lg:px-16 lg:py-14"
          >
            <SecurityAccordion items={securityItems} />
          </section>

          <section className="scroll-mt-32 rounded-[32px] bg-page-bg px-2 py-4 sm:px-4 lg:px-8">
            <Reveal>
              <SectionHeading
                align="center"
                title="Почему компании выбирают нас"
                description="Собрали преимущества в последовательные сценарии, чтобы сложные платежные механики читались как понятный продуктовый стек."
              />
            </Reveal>
            <div className="mt-10">
              <AdvantageStack cards={advantageCards} />
            </div>
          </section>

          <section
            id="tariffs"
            className="scroll-mt-32 rounded-[32px] bg-panel-bg px-6 py-10 shadow-card sm:px-10 lg:px-16 lg:py-14"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,1fr)]">
              <Reveal>
                <SectionHeading
                  title="Тарифы и условия"
                  description="Вынесли условия в отдельные карточки, чтобы ставка и пороги считывались с первого взгляда и не тонули в длинном тексте."
                />
                <div className="mt-8">
                  <ButtonLink href="#contacts" variant="secondary" size="lg">
                    Все тарифы
                  </ButtonLink>
                </div>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2">
                {tariffs.map((tariff, index) => (
                  <Reveal key={tariff.title} delay={index * 90}>
                    <article className="flex h-full flex-col rounded-[24px] bg-panel-muted p-6 surface-border">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {tariff.title}
                        </p>
                        <p className="mt-3 text-sm leading-6 text-muted">
                          {tariff.description}
                        </p>
                      </div>
                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        {tariff.rates.map((rate) => (
                          <div
                            key={`${tariff.title}-${rate.value}`}
                            className="rounded-2xl bg-white px-4 py-4"
                          >
                            <p className="text-[28px] leading-none font-medium tracking-[-0.03em] text-foreground">
                              {rate.value}
                            </p>
                            <p className="mt-2 text-xs leading-5 text-muted">
                              {rate.label}
                            </p>
                          </div>
                        ))}
                      </div>
                      {tariff.footnote ? (
                        <p className="mt-6 text-xs leading-5 text-subtle">
                          {tariff.footnote}
                        </p>
                      ) : null}
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section
            id="contacts"
            className="scroll-mt-32 rounded-[32px] bg-panel-muted px-6 py-10 shadow-card sm:px-10 lg:px-16 lg:py-14"
          >
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(360px,0.72fr)]">
              <Reveal>
                <SectionHeading
                  title={contactSection.title}
                  description={contactSection.description}
                />
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {contactSection.checklist.map((item) => (
                    <div
                      key={item}
                      className="rounded-[22px] bg-white px-5 py-4 text-sm leading-6 text-foreground surface-border"
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink
                    href={contactSection.primaryCta.href}
                    variant="primary"
                    size="lg"
                    showIcon
                  >
                    {contactSection.primaryCta.label}
                  </ButtonLink>
                  <ButtonLink
                    href={contactSection.secondaryCta.href}
                    variant="secondary"
                    size="lg"
                  >
                    {contactSection.secondaryCta.label}
                  </ButtonLink>
                </div>
              </Reveal>

              <div className="space-y-4">
                {contactSection.groups.map((group, index) => (
                  <Reveal key={group.title} delay={index * 90}>
                    <article className="rounded-[28px] bg-white p-6 surface-border">
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-subtle">
                        {group.title}
                      </p>
                      <div className="mt-5 space-y-4">
                        {group.channels.map((channel) => (
                          <a
                            key={channel.value}
                            className="group flex items-center justify-between gap-4 rounded-2xl bg-panel-muted px-4 py-4 transition hover:bg-black hover:text-white"
                            href={channel.href}
                          >
                            <div>
                              <p className="text-xs uppercase tracking-[0.16em] text-subtle transition group-hover:text-white/70">
                                {channel.label}
                              </p>
                              <p className="mt-1 text-sm font-medium text-foreground transition group-hover:text-white">
                                {channel.value}
                              </p>
                            </div>
                            <ArrowUpRightIcon className="h-4 w-4 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <footer className="rounded-[32px] bg-panel-bg px-6 py-10 shadow-card sm:px-10 lg:px-16 lg:py-14">
            <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-4">
              {footerGroups.map((group) => (
                <Reveal key={group.title}>
                  <div id={group.id} className="scroll-mt-32">
                    <p className="text-sm font-medium text-foreground">
                      {group.title}
                    </p>
                    <ul className="mt-5 space-y-3">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <a
                            className="text-sm leading-6 text-muted transition hover:text-foreground"
                            href={link.href}
                            target={
                              link.external && link.href.startsWith("http")
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              link.external && link.href.startsWith("http")
                                ? "noreferrer"
                                : undefined
                            }
                          >
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 flex flex-col gap-4 border-t border-stroke pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>{siteConfig.legal.copyright}</p>
              <a
                id="footer-policy"
                className="transition hover:text-foreground"
                href={siteConfig.legal.policyHref}
              >
                {siteConfig.legal.policyLabel}
              </a>
            </div>
          </footer>
        </div>
      </main>
    </>
  );
}
