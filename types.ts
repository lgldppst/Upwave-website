import { LucideIcon } from 'lucide-react';

export interface Feature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface PartnershipBenefit {
  title: string;
  desc: string;
}

export interface Partnership {
  title: string;
  subtitle: string;
  description: string;
  benefits: PartnershipBenefit[];
}

export interface ServiceModule {
  name: string;
  price?: string;
  description: string;
  featuresTitle?: string;
  features: string[];
  recommended?: boolean;
  badge?: string;
  partnership?: Partnership;
}

export interface Stat {
  label: string;
  value: string;
}

export interface FlywheelStep {
  step: string;
  title: string;
  items: string[];
  outcome: string;
}

export interface NavbarContent {
  methodology: string;
  process: string;
  aiDemo: string;
  services: string;
  contact: string;
  comingSoon: string;
}

export interface HeroContent {
  titleStart: string;
  titleHighlight: string;
  subtitle: string;
  tags: string[];
  description: string;
  badge: string;
  ctaPrimary: string;
  ctaSecondary: string;
}

export interface PyramidContent {
  title: string;
  steps: {
    title: string;
    description: string;
    // We don't store icon/color in content as they are UI config
  }[];
}

export interface ProcessContent {
  labels: {
    insight: string;
    strategy: string;
    activation: string;
    system: string;
  };
  centerText: string;
  steps: FlywheelStep[];
}

export interface ComparisonItem {
  feature: string;
  saas: string;
  consulting: string;
}

export interface ComparisonContent {
  title: string;
  subtitle: string;
  highlightBox: string;
  saasTitle: string;
  consultingTitle: string;
  items: ComparisonItem[];
}

export interface DemoContent {
  title: string;
  subtitle: string;
  placeholder: string;
  buttonLoading: string;
  button: string;
  resultTitle: string;
  resultDesc: string;
}

export interface PricingContent {
  title: string;
  description: string;
  tabs: {
    core: string;
    modules: string;
    standard: string;
  };
  categories: {
    standard: {
      title: string;
      subtitle: string;
      items: ServiceModule[];
    };
    modules: {
      title: string;
      subtitle: string;
      items: ServiceModule[];
    };
    core: {
      title: string;
      subtitle: string;
      items: ServiceModule[];
    };
  };
  ctaCore: string;
  ctaStandard: string;
  ctaBook: string;
}

export interface FooterContent {
  companyName: string;
  description: string;
  contactTitle: string;
  wechatTitle: string;
  wechatDesc: string;
  rights: string;
  privacy: string;
  terms: string;
}

export interface ModalContent {
  title: string;
  subtitle: string;
  highlight: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQSection {
  category: string;
  description: string;
  items: FAQItem[];
}

export interface FAQContent {
  badge: string;
  title: string;
  subtitle: string;
  sections: FAQSection[];
}

export interface ContentDictionary {
  navbar: NavbarContent;
  hero: HeroContent;
  pyramid: PyramidContent;
  process: ProcessContent;
  comparison: ComparisonContent;
  demo: DemoContent;
  pricing: PricingContent;
  footer: FooterContent;
  modal: ModalContent;
  faq: FAQContent;
}