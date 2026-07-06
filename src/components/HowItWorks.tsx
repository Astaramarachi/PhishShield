import React from 'react';
import { 
  Globe, SearchCode, Cpu, ShieldAlert, ArrowRight, ArrowDown, HelpCircle, Laptop,
  Activity, CheckCircle, Database, AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
  colorClass: string;
  borderColorClass: string;
  bgGlowClass: string;
  details: string[];
  illustrationText: string;
}

export default function HowItWorks() {
  const steps: ProcessStep[] = [
    {
      number: '01',
      title: 'User Visits a Website',
      description: 'You type an address or click a link from an email, messaging app, or search engine result.',
      iconName: 'Globe',
      colorClass: 'text-blue-400',
      borderColorClass: 'group-hover:border-blue-500/30',
      bgGlowClass: 'from-blue-500/5 to-transparent',
      details: ['Navigation initiated', 'Browser registers URL', 'Dynamic hook triggered'],
      illustrationText: 'GET https://secure-login.com/auth'
    },
    {
      number: '02',
      title: 'PhishShield Scans the URL',
      description: 'The extension immediately extracts domain components and metadata in a non-blocking background thread.',
      iconName: 'SearchCode',
      colorClass: 'text-cyan-400',
      borderColorClass: 'group-hover:border-cyan-500/30',
      bgGlowClass: 'from-cyan-500/5 to-transparent',
      details: ['Domain entropy calculated', 'SSL certificates retrieved', 'Creation age evaluated'],
      illustrationText: 'Parsing: Subdomain count = 3'
    },
    {
      number: '03',
      title: 'AI Indicators & Database Match',
      description: 'On-device heuristics and our global high-speed reputation index run a fast comparative visual analysis.',
      iconName: 'Cpu',
      colorClass: 'text-indigo-400',
      borderColorClass: 'group-hover:border-indigo-500/30',
      bgGlowClass: 'from-indigo-500/5 to-transparent',
      details: ['Visual layout classification', 'Threat registry cross-ref', 'SSO mimicry matches'],
      illustrationText: 'Confidence score: 98% Phish'
    },
    {
      number: '04',
      title: 'Instant Action Rendered',
      description: 'The threat is isolated. Safe sites load immediately; suspicious links trigger a locked quarantine block.',
      iconName: 'ShieldAlert',
      colorClass: 'text-emerald-400',
      borderColorClass: 'group-hover:border-emerald-500/30',
      bgGlowClass: 'from-emerald-500/5 to-transparent',
      details: ['Keyboard input locked', 'Interception overlay shown', 'One-click rescue redirect'],
      illustrationText: 'STATUS: WARNING BLOCKED'
    }
  ];

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Globe':
        return <Globe className={`w-6 h-6 ${className}`} />;
      case 'SearchCode':
        return <SearchCode className={`w-6 h-6 ${className}`} />;
      case 'Cpu':
        return <Cpu className={`w-6 h-6 ${className}`} />;
      case 'ShieldAlert':
        return <ShieldAlert className={`w-6 h-6 ${className}`} />;
      default:
        return <Globe className={`w-6 h-6 ${className}`} />;
    }
  };

  const getIllustrationPanel = (stepIdx: number) => {
    switch (stepIdx) {
      case 0:
        return (
          <div className="w-full bg-slate-950 rounded-xl border border-white/5 p-3 flex flex-col gap-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between text-slate-500">
              <span>REQUEST HEADERS</span>
              <span className="text-blue-400 font-bold">OUTBOUND</span>
            </div>
            <div className="h-0.5 w-full bg-white/5" />
            <div className="text-slate-300 truncate font-mono">Host: chase-verify-secure.net</div>
            <div className="text-slate-500">User-Agent: Chrome/121.0.0</div>
            <div className="flex items-center gap-1 text-[9px] text-blue-400/80 mt-1">
              <Activity className="w-3 h-3 animate-pulse" />
              <span>Hooking navigation callback...</span>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="w-full bg-slate-950 rounded-xl border border-white/5 p-3 flex flex-col gap-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between text-slate-500">
              <span>SCAN DETAILS</span>
              <span className="text-cyan-400 font-bold">45ms SCAN</span>
            </div>
            <div className="h-0.5 w-full bg-white/5" />
            <div className="flex justify-between">
              <span className="text-slate-500">Domain Length:</span>
              <span className="text-slate-300">28 chars</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">SSL Issuer:</span>
              <span className="text-red-400 font-bold">Let's Encrypt (Recent)</span>
            </div>
            <div className="flex justify-between text-[9px] mt-1 text-cyan-400/80">
              <span>Running entropy scan...</span>
              <span>Pass</span>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="w-full bg-slate-950 rounded-xl border border-white/5 p-3 flex flex-col gap-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between text-slate-500">
              <span>AI HEURISTIC ENGINE</span>
              <span className="text-indigo-400 font-bold">ACTIVE</span>
            </div>
            <div className="h-0.5 w-full bg-white/5" />
            <div className="flex justify-between items-center bg-indigo-500/10 p-1.5 rounded text-[9px] text-indigo-300 border border-indigo-500/15">
              <span>Brand Spoofing Class:</span>
              <span className="font-bold">Chase bank (Match)</span>
            </div>
            <div className="flex justify-between text-[9px] text-slate-400 mt-1">
              <span>Database Sync hash:</span>
              <span className="text-slate-500">df83a210</span>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="w-full bg-slate-950 rounded-xl border border-white/5 p-3 flex flex-col gap-1.5 font-mono text-[10px]">
            <div className="flex items-center justify-between text-slate-500">
              <span>FIREWALL INTERCEPT</span>
              <span className="text-red-400 font-bold animate-pulse">BLOCKED</span>
            </div>
            <div className="h-0.5 w-full bg-white/5" />
            <div className="text-center py-1 text-red-400 font-extrabold flex items-center justify-center gap-1 bg-red-500/5 rounded border border-red-500/10">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>LOCKING INPUT FIELDS</span>
            </div>
            <p className="text-[8.5px] text-slate-500 text-center font-sans">
              Warning injected. Form keys suspended.
            </p>
          </div>
        );
      default:
        return null;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <div className="w-full flex flex-col gap-10" id="how-it-works-wrapper">
      {/* Header section */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4">
          <CheckCircle className="w-3.5 h-3.5 text-cyan-400" />
          Seamless Real-Time Pipeline
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          How PhishShield Works in Real Time
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          From the instant you click a hyperlink to the full warning rendering, our non-blocking inspection workflow finishes before your browser registers a single keystroke.
        </p>
      </div>

      {/* Connected Steps Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative w-full mt-4" id="how-it-works-grid">
        {/* Connection arrow lines for large screens */}
        <div className="hidden lg:block absolute top-[28%] left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-500/10 via-cyan-500/20 to-emerald-500/10 -z-10" />

        {steps.map((step, idx) => (
          <motion.div
            custom={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={cardVariants}
            whileHover={{ 
              y: -8,
              borderColor: 'rgba(255, 255, 255, 0.12)',
              boxShadow: '0 20px 30px -10px rgba(56, 189, 248, 0.08)'
            }}
            key={step.number}
            className="group glass rounded-2xl p-6 flex flex-col justify-between border-white/5 transition-all duration-300 relative overflow-hidden"
            id={`step-card-${step.number}`}
          >
            {/* Soft decorative background spotlight */}
            <div className={`absolute -right-16 -bottom-16 w-36 h-36 rounded-full bg-gradient-to-tr ${step.bgGlowClass} blur-xl`} />

            {/* Step header: Number + Icon */}
            <div className="flex items-start justify-between relative z-10 mb-5">
              <span className="font-display font-black text-4xl text-slate-800 group-hover:text-slate-700 tracking-tight transition-colors">
                {step.number}
              </span>
              
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative shadow-sm group-hover:scale-105 transition-transform duration-300">
                {getIcon(step.iconName, step.colorClass)}
              </div>
            </div>

            {/* Step description */}
            <div className="relative z-10 flex-1 flex flex-col gap-2 mb-6">
              <h3 className="font-display font-bold text-base text-slate-100 group-hover:text-white transition-colors">
                {step.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {step.description}
              </p>
            </div>

            {/* Cybersecurity live illustration/telemetry preview panel */}
            <div className="relative z-10 mb-6 shrink-0">
              {getIllustrationPanel(idx)}
            </div>

            {/* Checklists */}
            <div className="relative z-10 space-y-1.5 border-t border-white/5 pt-4">
              {step.details.map((detail, dIdx) => (
                <div key={dIdx} className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono">
                  <span className={`w-1 h-1 rounded-full ${step.colorClass} shrink-0`} />
                  <span className="truncate">{detail}</span>
                </div>
              ))}
            </div>

            {/* Connection Indicators */}
            {idx < 3 && (
              <>
                {/* Horizontal Arrow (Desktop) */}
                <div className="hidden lg:flex absolute top-[22%] -right-3 w-6 h-6 rounded-full bg-slate-900 border border-white/5 items-center justify-center text-slate-500 group-hover:text-brand-light group-hover:border-brand-blue/30 transition-all z-20 shadow">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                {/* Vertical Arrow (Mobile/Tablet) */}
                <div className="flex lg:hidden absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900 border border-white/5 items-center justify-center text-slate-500 z-20 shadow">
                  <ArrowDown className="w-3.5 h-3.5" />
                </div>
              </>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
