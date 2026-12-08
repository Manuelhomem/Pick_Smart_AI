export type NavSectionId =
  | 'inicio'
  | 'como-funciona'
  | 'planos'
  | 'equipa'
  | 'faq';

export interface StoreOffer {
  id: string;
  storeName: string;
  basePriceEur: number;
  shippingEur: number;
  totalPriceEur: number;
  deliveryEstimate: string;
  trustLevel: 'Verificada' | 'Excelente' | 'Atenção';
  trustSummary: string;
  isRecommended: boolean;
}

export interface ProductScenario {
  id: string;
  queryLabel: string;
  category: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
  recommendedBadgeLabel: string;
  bestTotalPriceEur: number;
  averageMarketPriceEur: number;
  savingsEur: number;
  authenticReviewSharePct: number;
  filteredReviewsCount: number;
  totalReviewsAnalyzed: number;
  sentimentSummary: string;
  explanationTitle: string;
  explanationBody: string;
  keyHighlights: string[];
  pros: string[];
  cons: string[];
  specs: {
    label: string;
    value: string;
  }[];
  offers: StoreOffer[];
}

export interface WorkflowStep {
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  detail: string;
  sampleInput: string;
  sampleOutput: string;
}

export interface PricingTier {
  id: 'freemium' | 'premium';
  name: string;
  tagline: string;
  monthlyPriceEur: number;
  annualMonthlyEquivalentEur: number;
  ctaLabel: string;
  highlighted: boolean;
  features: {
    label: string;
    included: boolean;
    note?: string;
  }[];
}

export interface DifferentiationRow {
  criterion: string;
  staticComparators: string;
  marketplaces: string;
  genericAi: string;
  pickSmart: string;
}

export interface SocialProofCase {
  id: string;
  personaTag: string;
  personName: string;
  personRole: string;
  scenarioTitle: string;
  beforeProblem: string;
  pickSmartSolution: string;
  outcomeMetric: string;
}

export interface ProjectNewsArticle {
  id: string;
  category: string;
  dateLabel: string;
  readTimeLabel: string;
  title: string;
  excerpt: string;
  bodyParagraphs: string[];
  keyTakeaway: string;
}

export interface TeamMember {
  id: string;
  name: string;
  studentNumber: string;
  initials: string;
  trackCode: 'MATD' | 'DSA' | 'TDA';
  role: string;
}

export interface TeamAreaGroup {
  trackCode: 'MATD' | 'DSA' | 'TDA';
  trackFullName: string;
  areaResponsibility: string;
  members: TeamMember[];
}

export interface ValuePrinciple {
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}
