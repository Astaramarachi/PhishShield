import React from 'react';
import { 
  ShieldAlert, Sparkles, BellRing, Link2, EyeOff, Gauge, Check, ArrowUpRight 
} from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
  details: string[];
}

export default function FeaturesGrid() {
  const features: FeatureItem[] = [
    {
      id: 'real-time',
      title: 'Real-Time Phishing Detection',
      description: 'Scans web page structures, DOM elements, and visual assets locally in milliseconds before the page fully loads.',
      iconName: 'ShieldAlert',
      badge: 'Critical Defense',
      details: ['Zero-latency checks', 'On-device DOM parsing', 'Form-hijack defense']
    },
    {
      id: 'ai-analysis',
      title: 'AI-Powered Threat Analysis',
      description: 'Leverages localized lightweight heuristics to identify lookalike login portals, suspicious CSS layers, and brand mimicry attempts.',
      iconName: 'Sparkles',
      badge: 'Smart Engine',
      details: ['Visual brand classification', 'Heuristic text evaluation', 'Adaptive learning weights']
    },
    {
      id: 'instant-alerts',
      title: 'Instant Security Alerts',
      description: 'Triggers clear, contextual browser alert warnings immediately when entering a suspected high-risk URL environment.',
      iconName: 'BellRing',
      badge: 'Instant Alert',
      details: ['Overlay warnings', 'Audio-tactile notifications', 'Bypass quarantine locks']
    },
    {
      id: 'url-reputation',
      title: 'URL Reputation Checking',
      description: 'Cross-references destination paths with a globally crowd-sourced, cryptographically protected URL reputation ledger.',
      iconName: 'Link2',
      details: ['Encrypted registry checks', 'DNS poisoning detection', 'Subdomain entropy analytics']
    },
    {
      id: 'privacy-protection',
      title: 'Browser Privacy Protection',
      description: 'Maintains absolute compliance with client-side requirements. Web histories are never transmitted, logged, or monetized.',
      iconName: 'EyeOff',
      badge: 'Zero Tracking',
      details: ['Local-only history hashes', 'No server telemetry logs', 'Ad-tracker integration blocks']
    },
    {
      id: 'fast-performance',
      title: 'Lightweight & Fast Performance',
      description: 'Operates quietly in isolated threads, utilizing less than 9MB of system RAM and requiring under 45ms average scan time.',
      iconName: 'Gauge',
      details: ['Non-blocking event loop', 'Minimal hardware footprint', 'Optimized battery profile']
    }
  ];

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-6 h-6 text-brand-blue" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-brand-light" />;
      case 'BellRing':
        return <BellRing className="w-6 h-6 text-amber-400" />;
      case 'Link2':
        return <Link2 className="w-6 h-6 text-cyan-400" />;
      case 'EyeOff':
        return <EyeOff className="w-6 h-6 text-emerald-400" />;
      case 'Gauge':
        return <Gauge className="w-6 h-6 text-indigo-400" />;
      default:
        return <ShieldAlert className="w-6 h-6 text-brand-blue" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  };

  return (
    <div className="w-full flex flex-col gap-10" id="features-grid-wrapper">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          Enterprise-Grade Capability Stack
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Engineered to Defeat Sophisticated Attacks
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Standard antivirus lists fail against short-lived, zero-hour phishing links. PhishShield deploys a multi-layered, active inspection framework right inside your tab.
        </p>
      </div>

      {/* Grid containing 6 cards */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
        id="features-cards-grid"
      >
        {features.map((feature) => (
          <motion.div
            key={feature.id}
            variants={cardVariants}
            whileHover={{ 
              y: -8,
              borderColor: 'rgba(56, 189, 248, 0.25)',
              boxShadow: '0 20px 30px -10px rgba(56, 189, 248, 0.1)'
            }}
            className="group relative glass rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 overflow-hidden"
            id={`feature-card-${feature.id}`}
          >
            {/* Soft decorative background spotlight */}
            <div className="absolute -right-16 -top-16 w-36 h-36 rounded-full bg-brand-blue/5 blur-2xl group-hover:bg-brand-blue/8 transition-colors duration-500" />
            
            <div className="relative z-10 flex flex-col gap-4">
              {/* Card top row: Icon + optional badge */}
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform duration-300 relative">
                  <div className="absolute inset-0 rounded-xl bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {getIcon(feature.iconName)}
                </div>
                {feature.badge && (
                  <span className="text-[9px] font-bold uppercase tracking-wider bg-brand-blue/15 text-brand-light border border-brand-blue/20 px-2 py-0.5 rounded-full">
                    {feature.badge}
                  </span>
                )}
              </div>

              {/* Title & description */}
              <div>
                <h3 className="font-display font-bold text-base sm:text-lg text-white group-hover:text-brand-light transition-colors duration-200 flex items-center gap-1">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mt-2">
                  {feature.description}
                </p>
              </div>

              {/* Specs bullet points with checkmark */}
              <div className="space-y-1.5 border-t border-white/5 pt-4 mt-2">
                {feature.details.map((detail, index) => (
                  <div key={index} className="flex items-center gap-2 text-[11px] text-slate-300">
                    <Check className="w-3.5 h-3.5 text-brand-blue shrink-0" />
                    <span className="truncate">{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle bottom-right hover link indicator */}
            <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono relative z-10 shrink-0">
              <span>Secure telemetry node</span>
              <span className="group-hover:text-brand-light transition-colors flex items-center gap-0.5 opacity-0 group-hover:opacity-100 duration-300">
                Detailed Guide <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
