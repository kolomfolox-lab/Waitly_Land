import type { LucideIcon } from 'lucide-react';

export type FeatureCard = {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
};

export type FlowStep = {
  title: string;
  description: string;
};

export type StatItem = {
  value: string;
  label: string;
};

export type NavItem = {
  label: string;
  href: string;
  sectionId: string;
};

export type LandingContent = {
  badge: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  heroLead: string;
  heroBullets: string[];
  heroStats: StatItem[];
  heroSignalsLabel: string;
  heroSignals: string[];
  featureTitle: string;
  featureSubtitle: string;
  flowTitle: string;
  flowSubtitle: string;
  flowSteps: FlowStep[];
  features: FeatureCard[];
  controlTitle: string;
  controlCopy: string;
  controlCards: string[];
  controlMetrics: StatItem[];
  menuTitle: string;
  menuCopy: string;
  menuPoints: string[];
  finalTitle: string;
  finalCopy: string;
  finalPrimary: string;
  finalSecondary: string;
  ctaPills: string[];
  navItems: NavItem[];
  localeLabel: string;
  modulesLabel: string;
  guestLayerLabel: string;
  readyLabel: string;
  stackBadge: string;
  stackTitle: string;
  stackLive: string;
  tableCardTitle: string;
  tableCardSubtitle: string;
  waiterCardTitle: string;
  waiterCardSubtitle: string;
  paymentCardTitle: string;
  paymentCardSubtitle: string;
  waiterItems: { label: string; status: string; statusColor: string }[];
  paymentTotalLabel: string;
  paymentTotalValue: string;
  dashboardCardTitle: string;
  dashboardCardSubtitle: string;
  dashboardStats: { value: string; label: string }[];
  menuSampleTitle: string;
  menuSampleSubtitle: string;
  guestRatingLabel: string;
  guestRatingValue: string;
  popularDishLabel: string;
  popularDishValue: string;
  popularDishSubtitle: string;
};
