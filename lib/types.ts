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

export type HeroContent = {
  title: string;
  description: string;
  clientLogos: string[];
  primaryCta: ButtonConfig;
};

export type SolutionPoint = {
  title: string;
  description?: string;
};

export type SolutionCard = {
  title: string;
  description: string;
  points: SolutionPoint[];
  cta: ButtonConfig;
};

export type IndustryCard = {
  title: string;
  headline: string;
  description: string;
};

export type IndustryTab = {
  id: string;
  label: string;
  cards: IndustryCard[];
};

export type CapabilityPrompt = {
  label: string;
  active?: boolean;
};

export type CapabilityCard = {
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

export type ReliabilityStat = {
  value: string;
  label: string;
  animation?: StatAnimation;
};

export type ReliabilityContent = {
  title: string;
  cta: ButtonConfig;
  stats: ReliabilityStat[];
};

export type SecurityItem = {
  id: string;
  title: string;
  summary: string;
};

export type AdvantageCard = {
  label: string;
  title: string;
  summary: string;
  outcome: string;
  visualText: string;
};

export type TariffRate = {
  value: string;
  label?: string;
};

export type TariffCard = {
  title: string;
  rates: TariffRate[];
  note?: string;
};

export type FormField = {
  id: string;
  label: string;
  type: "text" | "tel" | "email" | "url";
  autoComplete: string;
};

export type ContactSection = {
  title: string;
  description: string;
  fields: FormField[];
  submitLabel: string;
  consent: string;
};

export type FooterColumn = {
  id: string;
  title: string;
  links: LinkItem[];
};

export type FooterContactGroup = {
  id: string;
  label: string;
  phone: LinkItem;
  email: LinkItem;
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
  capabilityPrompts: CapabilityPrompt[];
  capabilityCards: CapabilityCard[];
  reliability: ReliabilityContent;
  securityItems: SecurityItem[];
  advantageCards: AdvantageCard[];
  tariffs: TariffCard[];
  contactSection: ContactSection;
  footerTopColumns: FooterColumn[];
  footerColumns: FooterColumn[];
  footerContacts: FooterContactGroup[];
};
