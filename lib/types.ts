export type NavItem = {
  label: string;
  href: string;
};

export type LinkItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type ButtonConfig = LinkItem;

export type HeroHighlight = {
  label: string;
  value: string;
};

export type HeroContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta: ButtonConfig;
  secondaryCta: ButtonConfig;
  aside: {
    title: string;
    description: string;
    highlights: HeroHighlight[];
  };
  clientLogos: string[];
};

export type SolutionCard = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  cta: ButtonConfig;
};

export type IndustryMiniCard = {
  title: string;
  description: string;
};

export type IndustryLeadCard = IndustryMiniCard & {
  bullets: string[];
  caption: string;
};

export type IndustryTab = {
  id: string;
  label: string;
  description: string;
  lead: IndustryLeadCard;
  cards: IndustryMiniCard[];
};

export type CapabilityItem = {
  meta: string;
  title: string;
  description: string;
};

export type StatAnimation = {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  format?: "plain" | "space" | "decimal-comma";
};

export type StatItem = {
  value: string;
  label: string;
  animation?: StatAnimation;
};

export type ReliabilityContent = {
  title: string;
  description: string;
  cta: ButtonConfig;
  stats: StatItem[];
};

export type SecurityItem = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  points: string[];
  visualLabel: string;
  visualSteps: string[];
};

export type AdvantageCard = {
  label: string;
  title: string;
  summary: string;
  outcome: string;
  bullets: string[];
};

export type TariffRate = {
  value: string;
  label: string;
};

export type TariffCard = {
  title: string;
  description: string;
  rates: TariffRate[];
  footnote?: string;
};

export type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

export type ContactGroup = {
  title: string;
  channels: ContactChannel[];
};

export type ContactSection = {
  title: string;
  description: string;
  checklist: string[];
  primaryCta: ButtonConfig;
  secondaryCta: ButtonConfig;
  groups: ContactGroup[];
};

export type FooterGroup = {
  id: string;
  title: string;
  links: LinkItem[];
};

export type LandingContent = {
  siteConfig: {
    actions: {
      consultation: ButtonConfig;
      dashboard: ButtonConfig;
    };
    legal: {
      copyright: string;
      policyLabel: string;
      policyHref: string;
    };
  };
  navigation: NavItem[];
  hero: HeroContent;
  solutionCards: SolutionCard[];
  industryTabs: IndustryTab[];
  capabilities: CapabilityItem[];
  reliability: ReliabilityContent;
  securityItems: SecurityItem[];
  advantageCards: AdvantageCard[];
  tariffs: TariffCard[];
  contactSection: ContactSection;
  footerGroups: FooterGroup[];
};
