import React, { useState } from 'react';
import Navbar from './components/Navbar';
import InteractiveBrowser from './components/InteractiveBrowser';
import StatsSection from './components/StatsSection';
import FeaturesGrid from './components/FeaturesGrid';
import HowItWorks from './components/HowItWorks';
import SecurityDashboard from './components/SecurityDashboard';
import BenefitsSection from './components/BenefitsSection';
import PopupSimulator from './components/PopupSimulator';
import PhishingQuiz from './components/PhishingQuiz';
import DownloadModal from './components/DownloadModal';
import DownloadSection from './components/DownloadSection';
import SettingsSection from './components/SettingsSection';
import CybersecurityAwareness from './components/CybersecurityAwareness';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import { 
  ShieldCheck, ArrowRight, Chrome, Laptop, CheckCircle, 
  HelpCircle, Sparkles, Compass, KeyRound, Globe, LayoutGrid, Download
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadBrowser, setDownloadBrowser] = useState<'chrome' | 'firefox' | 'safari' | 'edge' | undefined>(undefined);
  const [simulatorTrigger, setSimulatorTrigger] = useState(0);

  const handleDownloadClick = (browser: 'chrome' | 'firefox' | 'safari' | 'edge') => {
    setDownloadBrowser(browser);
    setIsDownloadOpen(true);
  };

  const handleScrollToSection = (sectionId: string) => {
    // Check if sectionId is 'simulator' or similar and map to container if needed
    const targetId = sectionId === 'simulator' ? 'browser-sandbox-container' : sectionId;
    const element = document.getElementById(targetId);
    if (element) {
      // Offset for sticky navbar
      const navbarOffset = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleTrySimulator = () => {
    handleScrollToSection('simulator');
    setSimulatorTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-navy-950 text-slate-100 flex flex-col relative" id="app-root">
      {/* Dynamic Background Noise/Glow Overlays */}
      <div className="absolute top-0 left-0 right-0 h-[650px] bg-radial from-brand-blue/15 via-transparent to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-[1200px] right-0 w-[400px] h-[400px] bg-radial from-cyan-500/10 to-transparent -z-10 pointer-events-none" />
      <div className="absolute top-[2200px] left-0 w-[450px] h-[450px] bg-radial from-indigo-500/8 to-transparent -z-10 pointer-events-none" />

      {/* Navigation Bar */}
      <Navbar 
        onOpenDownload={() => setIsDownloadOpen(true)} 
        onScrollToSection={handleScrollToSection} 
      />

      {/* Core Main Sections */}
      <main className="flex-1 flex flex-col pt-16 sm:pt-20">
        
        {/* HERO SECTION */}
        <section 
          className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24" 
          id="hero"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 flex flex-col text-center lg:text-left">
              {/* Product Badge Tag */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-widest mb-6 mx-auto lg:mx-0 w-fit">
                <Sparkles className="w-3.5 h-3.5" />
                Voted #1 Browser Security Extension
              </div>

              {/* Headline */}
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white mb-6 leading-[1.1]">
                Browse Safely.<br />
                <span className="bg-gradient-to-r from-brand-light via-brand-blue to-cyan-400 bg-clip-text text-transparent">
                  Detect Phishing Instantly.
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl mb-8 mx-auto lg:mx-0">
                PhishShield protects users from phishing attacks by scanning websites in real time and warning against malicious pages.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => setIsDownloadOpen(true)}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-brand-blue to-cyan-500 hover:from-brand-dark hover:to-cyan-600 text-white font-bold text-sm tracking-wider uppercase rounded-2xl transition-all shadow-lg shadow-brand-blue/30 hover:shadow-brand-blue/50 cursor-pointer flex items-center justify-center gap-2"
                  id="hero-download-btn"
                >
                  <Chrome className="w-4.5 h-4.5" />
                  Download Extension
                </button>
                <button
                  onClick={handleTrySimulator}
                  className="w-full sm:w-auto px-6 py-3.5 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-200 hover:text-white font-bold text-sm tracking-wider uppercase rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  id="hero-learn-more-btn"
                >
                  <Compass className="w-4.5 h-4.5" />
                  Try Live Simulator
                </button>
              </div>

              {/* Micro specs */}
              <div className="flex items-center justify-center lg:justify-start gap-6 mt-8 text-xs text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-brand-light" />
                  <span>Free to install</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-brand-light" />
                  <span>No data tracking</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-brand-light" />
                  <span>Manifest v3 Secure</span>
                </div>
              </div>
            </div>

            {/* Right Illustration Column: Browser Sandbox */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <InteractiveBrowser triggerCount={simulatorTrigger} />
            </div>

          </div>
        </section>

        {/* BRANDS / SECURITY COMPLIANCE TAGS */}
        <section className="bg-slate-900/40 border-y border-white/5 py-8" id="compliance">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                Works seamlessly across major browser platforms:
              </span>
              <div className="flex flex-wrap items-center gap-6 sm:gap-10 grayscale opacity-45 hover:grayscale-0 hover:opacity-80 transition-all duration-300">
                <span className="text-sm font-display font-extrabold text-white">CHROME</span>
                <span className="text-sm font-display font-extrabold text-white">FIREFOX</span>
                <span className="text-sm font-display font-extrabold text-white">SAFARI</span>
                <span className="text-sm font-display font-extrabold text-white">EDGE</span>
                <span className="text-sm font-display font-extrabold text-white">BRAVE</span>
              </div>
            </div>
          </div>
        </section>

        {/* STATS SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="statistics"
        >
          <StatsSection />
        </section>

        {/* FEATURES SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="features"
        >
          <FeaturesGrid />
        </section>

        {/* HOW IT WORKS SECTION */}
        <section 
          className="w-full bg-slate-900/30 border-y border-white/5 py-16 sm:py-24" 
          id="how-it-works"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HowItWorks />
          </div>
        </section>

        {/* SECURITY TELEMETRY DASHBOARD SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="dashboard"
        >
          <SecurityDashboard />
        </section>

        {/* BENEFITS SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-navy-950" 
          id="benefits"
        >
          <BenefitsSection />
        </section>

        {/* DETAILED INTERACTIVE POPUP SIMULATOR */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="extension-demo"
        >
          <PopupSimulator />
        </section>

        {/* GAMIFIED THREAT DETECTION QUIZ */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 bg-navy-950" 
          id="quiz"
        >
          <PhishingQuiz />
        </section>

        {/* CYBERSECURITY AWARENESS SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/5" 
          id="awareness"
        >
          <CybersecurityAwareness />
        </section>

        {/* DOWNLOAD & INSTALLATION WALKTHROUGH SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="download"
        >
          <DownloadSection />
        </section>

        {/* SETTINGS SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-t border-white/5" 
          id="settings"
        >
          <SettingsSection />
        </section>

        {/* FAQ SECTION */}
        <section 
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24" 
          id="faq"
        >
          <FaqSection />
        </section>

        {/* CTA BANNER */}
        <section className="relative overflow-hidden py-16 sm:py-20" id="final-cta">
          {/* Inner background glow card */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative glass rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden flex flex-col items-center text-center bg-gradient-to-br from-slate-900 to-navy-950 border-white/10 shadow-2xl">
              {/* Flare glows */}
              <div className="absolute -left-20 -bottom-20 w-64 h-64 rounded-full bg-brand-blue/10 blur-3xl pointer-events-none" />
              <div className="absolute -right-20 -top-20 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-3xl flex flex-col items-center">
                <div className="w-12 h-12 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-light mb-6">
                  <ShieldCheck className="w-6 h-6 text-brand-light animate-pulse" />
                </div>
                
                <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white mb-4">
                  Start Browsing Securely Today
                </h2>
                
                <p className="text-xs sm:text-base text-slate-300 leading-relaxed mb-10 max-w-2xl">
                  Install PhishShield and protect yourself against phishing attacks with intelligent real-time website detection.
                </p>

                {/* Grid of the three specified browser buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
                  {/* Download for Chrome */}
                  <button
                    onClick={() => handleDownloadClick('chrome')}
                    className="group relative flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/10 bg-slate-950/40 hover:bg-slate-950/80 text-white transition-all duration-300 cursor-pointer overflow-hidden hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/5 hover:-translate-y-0.5"
                    id="cta-download-chrome"
                  >
                    <Chrome className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase font-mono text-slate-500 group-hover:text-amber-400 transition-colors">Extension</span>
                      <span className="block text-xs font-bold text-slate-200 group-hover:text-white">Download for Chrome</span>
                    </div>
                  </button>

                  {/* Download for Edge */}
                  <button
                    onClick={() => handleDownloadClick('edge')}
                    className="group relative flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/10 bg-slate-950/40 hover:bg-slate-950/80 text-white transition-all duration-300 cursor-pointer overflow-hidden hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/5 hover:-translate-y-0.5"
                    id="cta-download-edge"
                  >
                    <Compass className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">Extension</span>
                      <span className="block text-xs font-bold text-slate-200 group-hover:text-white">Download for Edge</span>
                    </div>
                  </button>

                  {/* Download for Firefox */}
                  <button
                    onClick={() => handleDownloadClick('firefox')}
                    className="group relative flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/10 bg-slate-950/40 hover:bg-slate-950/80 text-white transition-all duration-300 cursor-pointer overflow-hidden hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5 hover:-translate-y-0.5"
                    id="cta-download-firefox"
                  >
                    <Globe className="w-5 h-5 text-orange-400 group-hover:scale-110 transition-transform" />
                    <div className="text-left">
                      <span className="block text-[10px] uppercase font-mono text-slate-500 group-hover:text-orange-400 transition-colors">Extension</span>
                      <span className="block text-xs font-bold text-slate-200 group-hover:text-white">Download for Firefox</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer component */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* Pop up Download & Setup Modal Component */}
      <DownloadModal 
        isOpen={isDownloadOpen} 
        onClose={() => setIsDownloadOpen(false)} 
        initialBrowser={downloadBrowser}
      />
    </div>
  );
}
