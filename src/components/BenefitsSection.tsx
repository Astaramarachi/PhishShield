import React, { useState } from 'react';
import { BENEFITS } from '../data';
import { UserCheck, KeyRound, Landmark, ShoppingCart, ShieldCheck, ArrowRight, EyeOff, Sparkles, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BenefitsSection() {
  const [activeTab, setActiveTab] = useState<string>('personal');

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'UserCheck':
        return <UserCheck className={`w-6 h-6 ${className}`} />;
      case 'KeyRound':
        return <KeyRound className={`w-6 h-6 ${className}`} />;
      case 'Landmark':
        return <Landmark className={`w-6 h-6 ${className}`} />;
      case 'ShoppingCart':
        return <ShoppingCart className={`w-6 h-6 ${className}`} />;
      default:
        return <ShieldCheck className={`w-6 h-6 ${className}`} />;
    }
  };

  const getInteractivePreview = (id: string) => {
    switch (id) {
      case 'personal':
        return (
          <div className="flex flex-col gap-3 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">FORM INTERCEPTOR STATUS:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                ACTIVE PROTECTION
              </span>
            </div>
            <div className="space-y-2 mt-1">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-white/5 relative overflow-hidden">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>Full Name Input</span>
                  <span className="text-emerald-400 font-semibold font-sans">Shielded</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-300 font-semibold">Robert J. Harrison</span>
                  <EyeOff className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900 border border-white/5 relative overflow-hidden">
                <div className="flex justify-between text-[10px] text-slate-500 mb-1">
                  <span>Social Security Number</span>
                  <span className="text-red-400 font-semibold flex items-center gap-1">
                    🔒 Intercepted Form Input Blocked
                  </span>
                </div>
                <span className="text-slate-500 tracking-widest font-mono">•••-••-••••</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 font-sans italic leading-relaxed">
              *PhishShield detects suspicious form configurations and alerts you before personal identifiers are sent to unauthorized domains.
            </p>
          </div>
        );
      case 'credential':
        return (
          <div className="flex flex-col gap-3 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">SSO SAFEGUARD STATUS:</span>
              <span className="text-cyan-400 font-bold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                KEY-FREEZE ENABLED
              </span>
            </div>
            <div className="bg-red-500/10 border border-red-500/20 p-3 rounded-lg flex items-start gap-2 mt-1">
              <span className="text-red-400 text-sm">⚠️</span>
              <div className="flex-1 text-[11px] font-sans leading-relaxed text-red-300">
                <strong className="block text-red-200">Credential Input Locked</strong>
                This site is mimicing Google SSO. To prevent credential theft, input fields are disabled and password-autofill has been suspended.
              </div>
            </div>
            <div className="flex justify-between items-center bg-slate-900 p-2.5 rounded-lg border border-white/5 text-[10px]">
              <span className="text-slate-500">Credential Safety Log:</span>
              <span className="text-cyan-400">0 Leaks Prevented</span>
            </div>
          </div>
        );
      case 'banking':
        return (
          <div className="flex flex-col gap-3 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">FINANCIAL SSL CHECKER:</span>
              <span className="text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                VERIFIED MATCH
              </span>
            </div>
            <div className="space-y-1.5 mt-1 text-[11px] font-sans text-slate-400">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span>Domain Authority Match:</span>
                <span className="text-emerald-400 font-bold font-mono">100/100</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span>SSL Registrant:</span>
                <span className="text-slate-200 truncate max-w-[130px] font-mono">Chase Bank, N.A.</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span>DNS Poisoning Shield:</span>
                <span className="text-emerald-400 font-mono">ACTIVE (No anomalies)</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">
              Checks domain records against physical company locations to confirm authentic banking environments.
            </p>
          </div>
        );
      case 'shopping':
        return (
          <div className="flex flex-col gap-3 font-mono text-xs text-slate-300">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-slate-500">PAYMENT NODE TRACKER:</span>
              <span className="text-indigo-400 font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                GATEWAY SECURE
              </span>
            </div>
            <div className="flex flex-col gap-2 mt-1">
              <div className="p-2.5 rounded-lg bg-slate-900 border border-white/5">
                <div className="flex justify-between text-[10px] text-slate-500">
                  <span>Merchant Gateway:</span>
                  <span className="text-emerald-400 font-mono">Stripe API (Official)</span>
                </div>
              </div>
              <div className="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-sans leading-relaxed text-indigo-200">
                🚀 Payment gateway validated. Third-party redirection matches reputable payment networks.
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full flex flex-col gap-8" id="benefits-section-container">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-xs font-semibold text-cyan-400 uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Proactive Threat Neutralization
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          How PhishShield Protects You
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          PhishShield intercepts attacks at every threat stage. From simple form captures to highly sophisticated lookalike domains, we secure all browser inputs.
        </p>
      </div>

      {/* Modern Two-Column Layout (Interactive Tab Navigation + Real-Time Playground Display) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-4">
        {/* Left Column: 4 Benefit Cards (Toggles active states) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {BENEFITS.map((benefit) => {
            const isActive = activeTab === benefit.id;
            return (
              <button
                key={benefit.id}
                onClick={() => setActiveTab(benefit.id)}
                className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-300 flex items-start gap-4 cursor-pointer relative overflow-hidden group ${
                  isActive
                    ? 'bg-gradient-to-r from-slate-900 via-slate-900/90 to-navy-950 border-brand-blue/30 shadow-xl shadow-brand-blue/5'
                    : 'bg-slate-900/40 border-white/5 hover:border-white/10 hover:bg-slate-900/60'
                }`}
                id={`benefit-btn-${benefit.id}`}
              >
                {/* Active Indicator Strip */}
                {isActive && (
                  <motion.div 
                    layoutId="active-benefit-indicator" 
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-blue to-cyan-500"
                  />
                )}

                {/* Icon Circle Container */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                  isActive
                    ? 'bg-brand-blue/10 border-brand-blue/30 scale-105 shadow-inner'
                    : 'bg-white/5 border-white/5 group-hover:bg-white/10 group-hover:border-white/10'
                }`}>
                  {getIcon(benefit.iconName, benefit.colorClass)}
                </div>

                {/* Text Block */}
                <div className="flex-1 min-w-0 pr-4">
                  <h3 className="font-display font-bold text-base sm:text-lg text-white mb-1.5 flex items-center gap-2">
                    {benefit.title}
                    {isActive && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-brand-blue/20 text-brand-light border border-brand-blue/25">
                        Interactive Demo
                      </span>
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Arrow indicator icon */}
                <div className={`self-center text-slate-500 group-hover:text-slate-300 transition-transform duration-300 ${
                  isActive ? 'translate-x-1 text-brand-light' : 'opacity-0 md:opacity-100 group-hover:translate-x-1'
                }`}>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Dynamic Live Safeguard Preview Dashboard (Interactive Glassmorphic representation) */}
        <div className="lg:col-span-5 flex">
          <div className="w-full glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between border-white/10 relative overflow-hidden bg-gradient-to-br from-slate-950 via-navy-950 to-slate-950 shadow-2xl">
            {/* Ambient visual gradient flare */}
            <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-brand-blue/5 blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-cyan-500/5 blur-3xl" />

            {/* Header / Sandbox status info */}
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">
                  Live Extension Core Simulator
                </span>
              </div>
              
              <h4 className="font-display font-extrabold text-xl text-white tracking-tight mb-2">
                {BENEFITS.find(b => b.id === activeTab)?.title} Protection
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed mb-6 font-sans">
                Observe how the extension scans, traps, and neutralizes data-gathering scripts in your active tabs:
              </p>

              {/* Central Active Preview Box */}
              <div className="bg-slate-950/80 rounded-2xl border border-white/5 p-5 relative min-h-[200px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="w-full"
                  >
                    {getInteractivePreview(activeTab)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Footer of card */}
            <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono relative z-10 shrink-0">
              <span>Sandbox node: PS_ACTIVE_04</span>
              <span>Encrypted SSL session</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
