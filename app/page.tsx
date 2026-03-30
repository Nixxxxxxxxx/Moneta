import { AdvantageStack } from "@/components/advantage-stack";
import { AnimatedMetric } from "@/components/animated-metric";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { IndustryShowcase } from "@/components/industry-showcase";
import { Reveal } from "@/components/reveal";
import { SecurityAccordion } from "@/components/security-accordion";
import { SiteHeader } from "@/components/site-header";
import { landingContent } from "@/lib/content";
import type { FooterColumn, LinkItem } from "@/lib/types";

function linkProps(link: LinkItem) {
  const isExternalLink = link.external && link.href.startsWith("http");

  return {
    href: link.href,
    target: isExternalLink ? "_blank" : undefined,
    rel: isExternalLink ? "noreferrer" : undefined,
  };
}

function FooterColumnBlock({
  column,
  largeTitle = false,
}: {
  column: FooterColumn;
  largeTitle?: boolean;
}) {
  return (
    <div id={column.id}>
      <p
        className={
          largeTitle
            ? "text-[20px] leading-[1.3] font-medium text-foreground"
            : "text-[20px] leading-[1.3] font-medium text-foreground"
        }
      >
        {column.title}
      </p>
      <ul className="mt-[12px] space-y-[12px]">
        {column.links.map((link) => (
          <li key={`${column.id}-${link.label}`}>
            <a
              {...linkProps(link)}
              className="text-[20px] leading-[1.3] text-foreground/68 transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  const {
    siteConfig,
    navigation,
    hero,
    solutionCards,
    industryTabs,
    capabilityPrompts,
    capabilityCards,
    reliability,
    securityItems,
    advantageCards,
    tariffs,
    contactSection,
    footerTopColumns,
    footerColumns,
    footerContacts,
  } = landingContent;

  return (
    <main className="overflow-x-hidden pb-16">
      <div className="mx-auto w-full max-w-[1600px]">
        <section id="top" className="px-3 pt-3 md:px-[23px] md:pt-[23px]">
          <div className="overflow-hidden rounded-[24px] bg-white px-5 pb-[14px] pt-6 shadow-card md:h-[719px] md:px-[67px] md:pt-[32px]">
            <SiteHeader
              navigation={navigation}
              consultationHref={siteConfig.actions.consultation.href}
              dashboardHref={siteConfig.actions.dashboard.href}
            />

            <Reveal className="mt-16 md:mt-[138px]">
              <h1 className="max-w-[940px] text-[34px] leading-[1.08] font-medium tracking-[-0.04em] text-foreground md:text-[48px] md:leading-[1.1]">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-[566px] text-[18px] leading-[1.3] text-muted md:text-[20px]">
                {hero.description}
              </p>
              <ButtonLink
                href={hero.primaryCta.href}
                variant="primary"
                size="lg"
                className="mt-8 w-full max-w-[299px]"
              >
                {hero.primaryCta.label}
              </ButtonLink>
            </Reveal>

            <Reveal className="mt-12 md:mt-[123px]">
              <div className="hide-scrollbar -mx-2 flex gap-5 overflow-x-auto px-2 pb-2 md:-translate-x-[79px] md:px-0 md:pb-0">
                {hero.clientLogos.map((logo, index) => (
                  <div
                    key={`${logo}-${index}`}
                    className="flex h-[90px] min-w-[300px] items-center justify-center rounded-[24px] bg-panel-muted px-6 text-[14px] leading-[1.3] text-foreground"
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="solutions"
          className="px-4 pt-[50px] md:px-[90px] md:pt-[50px]"
        >
          <div className="grid gap-[22px] md:grid-cols-2">
            {solutionCards.map((card, index) => (
              <Reveal key={card.title} delay={index * 80}>
                <article className="flex h-full min-h-[520px] flex-col rounded-[24px] bg-white px-7 py-8 shadow-card md:px-9 md:py-9">
                  <h2 className="max-w-[510px] text-[30px] leading-[1.1] font-medium tracking-[-0.02em] text-foreground md:text-[32px]">
                    {card.title}
                  </h2>
                  <p className="mt-4 max-w-[566px] text-[16px] leading-[1.3] text-muted">
                    {card.description}
                  </p>

                  <div className="mt-[36px] space-y-4">
                    {card.points.map((point) => (
                      <div key={`${card.title}-${point.title}`}>
                        <p className="text-[16px] leading-[1.3] font-medium text-foreground">
                          {point.title}
                        </p>
                        {"description" in point && point.description ? (
                          <p className="mt-1 max-w-[410px] text-[16px] leading-[1.3] text-muted">
                            {point.description}
                          </p>
                        ) : null}
                      </div>
                    ))}
                  </div>

                  <ButtonLink
                    href={card.cta.href}
                    variant="primary"
                    size="lg"
                    className="mt-auto w-full max-w-[299px]"
                  >
                    {card.cta.label}
                  </ButtonLink>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="industries" className="px-4 pt-[83px] md:px-[101px]">
          <Reveal>
            <h2 className="max-w-[767px] text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
              Помогаем бизнесу развиваться независимо от размера и отрасли
            </h2>
          </Reveal>
          <div className="mt-[36px]">
            <IndustryShowcase tabs={industryTabs} />
          </div>
        </section>

        <section
          id="capabilities"
          className="px-4 pt-[114px] md:px-[90px] md:pt-[114px]"
        >
          <div className="grid gap-12 md:grid-cols-[404px_1fr] md:gap-[76px]">
            <Reveal>
              <h2 className="max-w-[767px] text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
                Закрываем задачи бизнеса на всех этапах работы с платежами
              </h2>

              <div className="mt-[54px] space-y-[18px] md:mt-[82px] md:space-y-[20px]">
                {capabilityPrompts.map((prompt, index) => (
                  <p
                    key={`${prompt.label}-${index}`}
                    className={
                      prompt.active
                        ? "text-[18px] leading-[1.3] text-foreground"
                        : "text-[18px] leading-[1.3] text-black/32"
                    }
                  >
                    {prompt.label}
                  </p>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2 md:pt-[154px]">
              {capabilityCards.map((card, index) => (
                <Reveal
                  key={card.title}
                  delay={index * 70}
                  className={index === 2 ? "md:col-start-1" : undefined}
                >
                  <article className="flex h-[130px] flex-col rounded-[24px] bg-white px-6 py-7 shadow-card">
                    <h3 className="text-[20px] leading-[1.3] font-medium text-foreground">
                      {card.title}
                    </h3>
                    <p className="mt-auto max-w-[371px] text-[16px] leading-[1.3] text-muted">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="company"
          className="px-4 pt-[141px] md:px-[90px] md:pt-[145px]"
        >
          <div className="grid gap-12 md:grid-cols-[620px_620px] md:gap-[180px]">
            <Reveal>
              <h2 className="max-w-[620px] text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
                {reliability.title}
              </h2>
              <ButtonLink
                href={reliability.cta.href}
                variant="secondary"
                size="lg"
                className="mt-[50px] w-full max-w-[299px]"
              >
                {reliability.cta.label}
              </ButtonLink>
            </Reveal>

            <div className="space-y-8 md:space-y-[47px]">
              {reliability.stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 80}>
                  <div>
                    <div className="text-[42px] leading-[1.1] font-medium tracking-[-0.03em] text-foreground md:text-[48px]">
                      <AnimatedMetric value={stat.value} animation={stat.animation} />
                    </div>
                    <p className="mt-[11px] text-[18px] leading-[1.3] text-muted md:text-[20px]">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="security" className="pt-[146px]">
          <div className="overflow-hidden rounded-[24px] bg-white px-4 py-8 shadow-card md:px-[90px] md:py-[34px]">
            <SecurityAccordion
              title="Гарантируем безопасность каждой транзакции"
              items={securityItems}
            />
          </div>
        </section>

        <section className="px-4 pt-[109px] md:px-0 md:pt-[109px]">
          <Reveal>
            <div className="mx-auto max-w-[419px] text-center">
              <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
                Почему компании выбирают нас
              </h2>
              <ButtonLink
                href={hero.primaryCta.href}
                variant="primary"
                size="xs"
                className="mx-auto mt-6 w-[166px]"
              >
                {hero.primaryCta.label}
              </ButtonLink>
            </div>
          </Reveal>

          <div className="mt-12 md:mt-[48px]">
            <AdvantageStack cards={advantageCards} />
          </div>
        </section>

        <section
          id="tariffs"
          className="px-4 pt-[121px] md:px-[90px] md:pt-[121px]"
        >
          <div className="grid gap-12 md:grid-cols-[420px_1fr] md:gap-[220px]">
            <Reveal>
              <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
                Тарифы и условия
              </h2>
              <ButtonLink
                href="#contacts"
                variant="secondary"
                size="lg"
                className="mt-7 w-full max-w-[299px]"
              >
                Все тарифы
              </ButtonLink>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-2">
              {tariffs.map((tariff, index) => (
                <Reveal key={tariff.title} delay={index * 60}>
                  <article className="flex h-[380px] flex-col rounded-[24px] bg-white px-8 py-8 shadow-card">
                    <h3 className="max-w-[250px] text-[20px] leading-[1.3] font-medium text-foreground">
                      {tariff.title}
                    </h3>

                    <div className="mt-auto">
                      {tariff.rates.length > 1 ? (
                        <div className="grid grid-cols-2 gap-6">
                          {tariff.rates.map((rate) => (
                            <div key={`${tariff.title}-${rate.value}`}>
                              <p className="text-[24px] leading-[1.1] font-medium tracking-[-0.02em] text-foreground">
                                {rate.value}
                              </p>
                              {"label" in rate && rate.label ? (
                                <p className="mt-[10px] text-[16px] leading-[1.3] text-muted">
                                  {rate.label}
                                </p>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="max-w-[295px]">
                          <p className="text-[24px] leading-[1.1] font-medium tracking-[-0.02em] text-foreground">
                            {tariff.rates[0]?.value}
                          </p>
                          {tariff.note ? (
                            <p className="mt-[12px] text-[16px] leading-[1.3] text-muted">
                              {tariff.note}
                            </p>
                          ) : null}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contacts"
          className="px-4 pt-[141px] md:px-[90px] md:pt-[141px]"
        >
          <div className="grid gap-12 md:grid-cols-[620px_533px] md:gap-[257px]">
            <Reveal>
              <h2 className="max-w-[620px] text-[32px] leading-[1.08] font-medium tracking-[-0.02em] text-foreground md:text-[40px] md:leading-[1.1]">
                {contactSection.title}
              </h2>
              <p className="mt-[32px] max-w-[498px] text-[18px] leading-[1.3] text-muted md:text-[20px]">
                {contactSection.description}
              </p>
            </Reveal>

            <Reveal delay={60}>
              <ContactForm
                fields={contactSection.fields}
                submitLabel={contactSection.submitLabel}
                consent={contactSection.consent}
              />
            </Reveal>
          </div>
        </section>

        <footer className="px-4 pt-20 md:px-[90px] md:pt-20">
          <div className="grid gap-10 md:grid-cols-4 md:gap-[73px]">
            {footerTopColumns.map((column, index) => (
              <Reveal key={column.id} delay={index * 50}>
                <FooterColumnBlock column={column} largeTitle />
              </Reveal>
            ))}
          </div>

          <div className="mt-[74px] grid gap-10 md:grid-cols-4 md:gap-[73px]">
            {footerColumns.map((column, index) => (
              <Reveal key={column.id} delay={index * 50}>
                <FooterColumnBlock column={column} />
              </Reveal>
            ))}

            <Reveal delay={150}>
              <div className="space-y-[33px]">
                {footerContacts.map((group) => (
                  <div key={group.id}>
                    <p className="text-[20px] leading-[1.3] font-medium text-foreground">
                      {group.label}
                    </p>
                    <div className="mt-[12px] space-y-[12px]">
                      <a
                        href={group.phone.href}
                        className="block text-[20px] leading-[1.3] text-foreground/68 transition-colors hover:text-foreground"
                      >
                        {group.phone.label}
                      </a>
                      <a
                        href={group.email.href}
                        className="block text-[20px] leading-[1.3] text-foreground/68 transition-colors hover:text-foreground"
                      >
                        {group.email.label}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="mt-[74px] flex flex-col gap-4 pb-16 text-[20px] leading-[1.3] text-foreground/68 md:flex-row md:items-center md:justify-between">
            <p>{siteConfig.legal.copyright}</p>
            <a
              {...linkProps({
                label: siteConfig.legal.policyLabel,
                href: siteConfig.legal.policyHref,
                external: true,
              })}
              className="transition-colors hover:text-foreground"
            >
              {siteConfig.legal.policyLabel}
            </a>
          </div>
        </footer>
      </div>
    </main>
  );
}
