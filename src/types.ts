export interface PhishingUrl {
  url: string;
  domain: string;
  isPhishing: boolean;
  riskScore: number;
  reason: string;
  category: string;
  screenshotLabel: string;
  brandMimicked?: string;
}

export interface QuizQuestion {
  id: number;
  scenario: string;
  sender: string;
  subject: string;
  body: string;
  linkText: string;
  actualUrl: string;
  isPhishing: boolean;
  explanation: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
  bgGradient: string;
  interactiveDemo: string;
}

export interface Statistic {
  id: string;
  value: string;
  label: string;
  sublabel: string;
  iconName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
