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