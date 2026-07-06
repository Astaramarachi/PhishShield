import { PhishingUrl, QuizQuestion, Benefit, Statistic, FaqItem } from './types';

export const PRESET_SITES: PhishingUrl[] = [
  {
    url: 'https://paypal-security-update.com/login',
    domain: 'paypal-security-update.com',
    isPhishing: true,
    riskScore: 98,
    reason: 'Suspicious domain mimicking PayPal. Registered 2 days ago in a high-risk jurisdiction.',
    category: 'Credential Harvester',
    screenshotLabel: 'PayPal Fake Login',
    brandMimicked: 'PayPal'
  },
  {
    url: 'https://www.paypal.com/signin',
    domain: 'paypal.com',
    isPhishing: false,
    riskScore: 0,
    reason: 'Verified official PayPal website. Extended Validation SSL certificate matches PayPal, Inc.',
    category: 'Secure Financial Website',
    screenshotLabel: 'Official PayPal Login'
  },
  {
    url: 'https://netflix-verify-billing.info/renew',
    domain: 'netflix-verify-billing.info',
    isPhishing: true,
    riskScore: 94,
    reason: 'Sloppy domain redirect using an info TLD. No SSL verification, structural anomalies detected.',
    category: 'Billing scam / Credit Card Theft',
    screenshotLabel: 'Netflix Fake Portal',
    brandMimicked: 'Netflix'
  },
  {
    url: 'https://www.netflix.com/youraccount',
    domain: 'netflix.com',
    isPhishing: false,
    riskScore: 1,
    reason: 'Verified official Netflix website. SSL matches Netflix Inc. globally.',
    category: 'Secure Entertainment Site',
    screenshotLabel: 'Official Netflix Portal'
  },
  {
    url: 'https://bankofamerica-login-support.net',
    domain: 'bankofamerica-login-support.net',
    isPhishing: true,
    riskScore: 99,
    reason: 'High-severity phishing. Mimics Bank of America layout. The server is blacklisted for hosting malware.',
    category: 'Bank Fraud',
    screenshotLabel: 'Fake Banking Page',
    brandMimicked: 'Bank of America'
  },
  {
    url: 'https://www.bankofamerica.com',
    domain: 'bankofamerica.com',
    isPhishing: false,
    riskScore: 0,
    reason: 'Verified Official Bank of America Domain. High-security financial protection active.',
    category: 'Secure Financial Institution',
    screenshotLabel: 'Official Bank of America Portal'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    scenario: 'You receive an urgent notification claiming your parcel is on hold.',
    sender: 'USPS Shipping Support <delivery-notices@usps-tracking-package.com>',
    subject: 'Action Required: Redelivery Attempt Failed - Package ID: 48910',
    body: 'Your package could not be delivered on July 04 due to an incomplete address. Please pay the redelivery fee of $1.50 immediately to avoid return-to-sender procedures.',
    linkText: 'Update Delivery Address & Pay Fee',
    actualUrl: 'https://usps-tracking-package.com/update-address',
    isPhishing: true,
    explanation: 'Look at the domain: `usps-tracking-package.com`. The official USPS domain is `usps.com`. Attackers register similar names to trick victims into entering credit card details for fake delivery fees!'
  },
  {
    id: 2,
    scenario: 'Your supervisor shares a document for your immediate review.',
    sender: 'Sarah Jenkins (via Google Docs) <sarah.jenkins@yourcompany.com>',
    subject: 'Sarah Jenkins shared "Q3 Budget Plan Final" with you',
    body: 'Sarah Jenkins has invited you to view the document "Q3 Budget Plan Final" in Google Drive. This document contains sensitive information; please sign in with corporate credentials.',
    linkText: 'Open in Docs',
    actualUrl: 'https://docs.google.com/document/d/1vA5WbYF-g288B/edit',
    isPhishing: false,
    explanation: 'The email address is genuine (`@yourcompany.com`) and the hyperlink directs to the verified `docs.google.com` domain. This is a secure file sharing notification.'
  },
  {
    id: 3,
    scenario: 'You get a security notification warning of an unauthorized sign-in.',
    sender: 'Meta Security Alert <security@meta-help-support.com>',
    subject: 'Security Alert: Suspected login from Moscow, Russia',
    body: 'We detected an unusual login to your Facebook account from Moscow, Russia. If this was not you, please secure your account immediately to prevent permanent suspension.',
    linkText: 'Secure My Account Now',
    actualUrl: 'https://meta-help-support.com/security/login-challenge',
    isPhishing: true,
    explanation: 'The sender name says Meta, but the email domain is `meta-help-support.com`, which is a malicious lookup registered by phishers. Meta security alerts always come from official domains like `facebookmail.com` or `meta.com`.'
  }
];

export const STATS: Statistic[] = [
  {
    id: 'accuracy',
    value: '99.7%',
    label: 'Detection Accuracy',
    sublabel: 'Powered by advanced local heuristics and dynamic URL reputation analysis.',
    iconName: 'ShieldAlert'
  },
  {
    id: 'realtime',
    value: 'Instant',
    label: 'Real-Time Protection',
    sublabel: 'Average scan takes under 45ms, blocking malicious threats before pages load.',
    iconName: 'Zap'
  },
  {
    id: 'daily',
    value: '1.2M+',
    label: 'Daily Scanned Sites',
    sublabel: 'Globally crowd-sourced security database, updated continuously.',
    iconName: 'Activity'
  },
  {
    id: 'alerts',
    value: '0ms',
    label: 'Instant Alerts',
    sublabel: 'Directly injected in-browser warnings with zero navigation delays.',
    iconName: 'BellRing'
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: 'personal',
    title: 'Protect Personal Information',
    description: 'Shield names, addresses, Social Security numbers, and personal details from stealthy phishing forms designed to harvesting identities.',
    iconName: 'UserCheck',
    colorClass: 'text-blue-400',
    bgGradient: 'from-blue-500/10 to-transparent',
    interactiveDemo: 'Simulates automatic high-security lock on form textfields when phishing patterns are detected.'
  },
  {
    id: 'credential',
    title: 'Prevent Credential Theft',
    description: 'Never type passwords into fake portals again. PhishShield freezes keyboard input on verified copycat screens, safeguarding login details.',
    iconName: 'KeyRound',
    colorClass: 'text-cyan-400',
    bgGradient: 'from-cyan-500/10 to-transparent',
    interactiveDemo: 'Blocks logins on 15,000+ registered copycat interfaces mimicking Microsoft, Google, and corporate SSO.'
  },
  {
    id: 'banking',
    title: 'Safe Online Banking',
    description: 'Ensure absolute authenticity when carrying out banking operations. Verify the origin server certificate matches the official bank register.',
    iconName: 'Landmark',
    colorClass: 'text-emerald-400',
    bgGradient: 'from-emerald-500/10 to-transparent',
    interactiveDemo: 'Automatically compares SSL certificates with verified corporate registries to detect lookalike bank logins.'
  },
  {
    id: 'shopping',
    title: 'Secure Online Shopping',
    description: 'Block rogue ecommerce portals and credit card stealers trying to mimic favorite fashion, electronics, and ticketing brands.',
    iconName: 'ShoppingCart',
    colorClass: 'text-indigo-400',
    bgGradient: 'from-indigo-500/10 to-transparent',
    interactiveDemo: 'Checks payment gateways to make sure checkout portals do not leak credit card information to dark-web relays.'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: 'How does PhishShield detect phishing sites in real time?',
    answer: 'PhishShield uses a hybrid detection engine. It continuously evaluates page structures, SSL certificates, domain creation dates, and visual elements locally inside your browser within milliseconds. Simultaneously, it cross-references high-risk URLs with our ultra-fast reputation registry without ever leaking your full browsing history.'
  },
  {
    question: 'Does the extension slow down my browsing experience?',
    answer: 'No, absolutely not. The core scan runs in a non-blocking background thread and takes under 45 milliseconds on average. Safe websites are whitelisted instantly, meaning you will not feel any lag or delay while browsing.'
  },
  {
    question: 'How is my privacy protected?',
    answer: 'Privacy is one of our fundamental pillars. PhishShield does not track, store, or sell your search history. URL components are hashed before cross-referencing, and all heuristic parsing of page structures is done completely on-device. No personal identifiers are ever sent to our servers.'
  },
  {
    question: 'Is PhishShield compatible with my browser?',
    answer: 'Yes! PhishShield is fully compatible with Google Chrome, Mozilla Firefox, Microsoft Edge, Brave, Opera, and Apple Safari. You can install it on Windows, macOS, Linux, and iOS/Android mobile browsers that support extensions.'
  }
];
