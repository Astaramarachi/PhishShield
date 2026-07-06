import React, { useState } from 'react';
import { Shield, Mail, CheckCircle, ArrowRight, Github, Twitter, Linkedin, ExternalLink } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full bg-slate-950 border-t border-white/10" id="saas-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Info (col-span-4) */}
          <div className="md:col-span-4 space-y-4">
            <div 
              className="flex items-center space-x-2 cursor-pointer group w-fit"
              onClick={() => onScrollToSection('hero')}
              id="footer-logo"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-light flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Phish<span className="text-brand-light">Shield</span>
              </span>
            </div>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              PhishShield protects global internet users from advanced phishing attacks, credential harvesting forms, and lookalike brand scams in real time.
            </p>

            {/* Social Icons */}
            <div className="flex items-center space-x-3.5 pt-2">
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 hover:border-brand-blue/30 text-slate-400 hover:text-white transition-all flex items-center justify-center" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 hover:border-brand-blue/30 text-slate-400 hover:text-white transition-all flex items-center justify-center" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-lg bg-white/5 border border-white/5 hover:border-brand-blue/30 text-slate-400 hover:text-white transition-all flex items-center justify-center" aria-label="GitHub">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column (col-span-2) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button onClick={() => onScrollToSection('features')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Features
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('download')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Downloads
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('awareness')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Awareness Academy
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('settings')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Engine Settings
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('simulator')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Live Simulator
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('statistics')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Key Statistics
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('quiz')} className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left">
                  Phishing Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Core Resources & Mandatory Legal Links Column (col-span-2) */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#faq" onClick={(e) => { e.preventDefault(); onScrollToSection('faq'); }} className="text-slate-400 hover:text-white transition-colors cursor-pointer block">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-400 hover:text-white transition-colors cursor-pointer block">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="mailto:support@phishshield.example.com" className="text-slate-400 hover:text-white transition-colors cursor-pointer block">
                  Contact
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1">
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Form (col-span-4) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Stay Protected</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Get the latest security briefings, zero-day alerts, and browser security patches direct to your inbox.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2 pt-1">
              {!subscribed ? (
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter security email"
                      className="w-full bg-slate-900 border border-white/5 pl-10 pr-4 py-2 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-blue/50"
                      id="newsletter-email-input"
                    />
                  </div>
                  <button
                    type="submit"
                    className="p-2.5 bg-brand-blue hover:bg-brand-dark rounded-xl text-white transition-colors cursor-pointer"
                    id="newsletter-subscribe-btn"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 rounded-xl flex items-center gap-2 text-xs text-emerald-300">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Subscribed! Check email for briefings.</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Separator line */}
        <div className="border-t border-white/5 my-10" />

        {/* Bottom copyright alignment */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>Copyright © 2026 PhishShield</span>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">GDPR Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
