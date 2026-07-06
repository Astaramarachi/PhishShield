import React, { useState } from 'react';
import { 
  Chrome, Globe, Compass, Download, ArrowRight, HelpCircle, 
  CheckCircle, Settings, ToggleRight, Puzzle, Eye, ShieldCheck, ExternalLink, ArrowDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrowserCard {
  id: 'chrome' | 'edge' | 'firefox';
  name: string;
  version: string;
  compatibility: string;
  fileSize: string;
  rating: string;
  users: string;
  colorClass: string;
  btnText: string;
}

export default function DownloadSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [downloadingBrowser, setDownloadingBrowser] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const browsers: BrowserCard[] = [
    {
      id: 'chrome',
      name: 'Google Chrome',
      version: 'v2.4.1 (Latest)',
      compatibility: 'Chrome 102+ • Brave • Opera',
      fileSize: '1.4 MB',
      rating: '4.9/5 (1,280+ reviews)',
      users: '100,000+ active users',
      colorClass: 'from-amber-500/20 via-red-500/10 to-emerald-500/10 hover:border-amber-500/40',
      btnText: 'Add to Chrome'
    },
    {
      id: 'edge',
      name: 'Microsoft Edge',
      version: 'v2.4.1 (Manifest V3)',
      compatibility: 'Edge 100+',
      fileSize: '1.4 MB',
      rating: '4.8/5 (420+ reviews)',
      users: '20,000+ active users',
      colorClass: 'from-cyan-500/20 via-blue-500/10 to-brand-blue/10 hover:border-cyan-500/40',
      btnText: 'Get for MS Edge'
    },
    {
      id: 'firefox',
      name: 'Mozilla Firefox',
      version: 'v2.3.8 (WebExtensions)',
      compatibility: 'Firefox 96+',
      fileSize: '1.6 MB',
      rating: '4.8/5 (650+ reviews)',
      users: '35,000+ active users',
      colorClass: 'from-orange-500/20 via-red-500/10 to-indigo-500/10 hover:border-orange-500/40',
      btnText: 'Add to Firefox'
    }
  ];

  const installSteps = [
    {
      title: 'Download PhishShield',
      desc: 'Click on the download button for your preferred browser above to acquire the signed secure extension package file (.zip or .crx).',
      badge: 'Step 1',
      illustration: (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900 border-b border-white/5 px-4 flex items-center gap-2">
            <div className="flex gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/75" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/75" />
            </div>
            <div className="h-5 flex-1 bg-slate-950/80 rounded-md border border-white/5 flex items-center px-2">
              <span className="text-[9px] text-slate-500 truncate">phishshield.com/download</span>
            </div>
          </div>
          
          <div className="mt-6 flex flex-col items-center gap-4 text-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center text-brand-light relative">
              <Download className="w-8 h-8 animate-bounce" />
              <div className="absolute -inset-1 bg-brand-blue/10 rounded-2xl blur-md -z-10" />
            </div>
            <div>
              <span className="block text-xs font-mono font-bold text-slate-300">phishshield_v2.4.1.zip</span>
              <span className="text-[10px] text-slate-500 font-mono">1.4 MB • GPG Signed SHA-256 Verified</span>
            </div>
            {/* Mock download progress */}
            <div className="w-48 h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-brand-blue rounded-full w-4/5 animate-pulse" style={{ width: '100%', transition: 'width 2s' }} />
            </div>
            <span className="text-[10px] text-brand-light flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5" /> Download ready
            </span>
          </div>
        </div>
      )
    },
    {
      title: 'Open Extension Settings',
      desc: 'Type browser://extensions in your URL address bar or select "Manage Extensions" from your browser settings menu to reveal the config page.',
      badge: 'Step 2',
      illustration: (
        <div className="w-full h-full flex flex-col p-4 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          {/* Mock Browser Header */}
          <div className="h-10 bg-slate-900 border-b border-white/5 rounded-t-xl px-4 flex items-center gap-2">
            <div className="flex gap-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-red-500/75" />
              <span className="w-2 h-2 rounded-full bg-yellow-500/75" />
              <span className="w-2 h-2 rounded-full bg-green-500/75" />
            </div>
            <div className="h-5 flex-1 bg-slate-950 rounded border border-white/10 flex items-center px-2 min-w-0">
              <span className="text-[9px] text-brand-light font-mono truncate">chrome://extensions</span>
            </div>
            <Settings className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* Settings Mockup Body */}
          <div className="p-4 flex-1 flex flex-col gap-3 justify-center">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-bold text-white flex items-center gap-1.5">
                <Puzzle className="w-4 h-4 text-brand-light" /> Extensions Manager
              </span>
              <span className="text-[8px] font-mono text-slate-500 bg-white/5 px-1.5 py-0.5 rounded">v124.0.2 Active</span>
            </div>
            <div className="p-3 bg-white/2 rounded-xl border border-white/5 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400">
                  <Puzzle className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="w-24 h-2.5 bg-slate-800 rounded animate-pulse" />
                  <div className="w-16 h-2 bg-slate-900 rounded mt-1.5 animate-pulse" />
                </div>
                <div className="w-6 h-3 bg-slate-800 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Enable Developer Mode',
      desc: 'In the top right corner of the browser Extensions dashboard, toggle on "Developer Mode". This is necessary to load packed local security utilities.',
      badge: 'Step 3',
      illustration: (
        <div className="w-full h-full flex flex-col p-4 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          {/* Header */}
          <div className="h-10 bg-slate-900 border-b border-white/5 rounded-t-xl px-4 flex items-center justify-between">
            <span className="text-[10px] text-slate-400 font-mono">Extensions Dashboard</span>
            
            {/* Highlighted developer mode toggle */}
            <div className="flex items-center gap-1.5 bg-brand-blue/10 border border-brand-blue/30 px-2 py-1 rounded-lg">
              <span className="text-[8px] font-mono font-bold text-brand-light">DEVELOPER MODE</span>
              <ToggleRight className="w-4.5 h-4.5 text-brand-light animate-pulse" />
            </div>
          </div>

          {/* Body */}
          <div className="p-4 flex-1 flex flex-col items-center justify-center text-center gap-3">
            <div className="p-3 bg-brand-blue/5 rounded-2xl border border-brand-blue/20 relative">
              <ToggleRight className="w-10 h-10 text-brand-light" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-brand-light rounded-full animate-ping" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Enable unpacked security scripts</p>
              <p className="text-[10px] text-slate-400 leading-normal max-w-[240px] mx-auto mt-1">
                Toggling this reveals the options: "Load unpacked", "Pack extension", and "Update".
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Load or Install Extension',
      desc: 'Click on "Load Unpacked" and select the extracted folder of PhishShield, or drag-and-drop the downloaded archive directly into the dashboard.',
      badge: 'Step 4',
      illustration: (
        <div className="w-full h-full flex flex-col p-4 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          {/* Header with Load Unpacked Action */}
          <div className="h-10 bg-slate-900 border-b border-white/5 rounded-t-xl px-3 flex items-center justify-between">
            <div className="flex gap-2">
              <button className="px-2.5 py-1 bg-brand-blue/20 border border-brand-blue/40 text-brand-light text-[9px] font-bold rounded flex items-center gap-1 animate-pulse">
                <FolderIcon /> Load Unpacked
              </button>
              <button className="px-2.5 py-1 bg-white/5 border border-white/5 text-slate-500 text-[9px] font-medium rounded">
                Pack Extension
              </button>
            </div>
            <span className="text-[9px] font-mono text-emerald-400">Developer Mode: ON</span>
          </div>

          {/* Installing/Drag Mock */}
          <div className="p-4 flex-1 flex flex-col items-center justify-center text-center border-2 border-dashed border-white/10 rounded-xl m-2 bg-slate-950/20">
            <Puzzle className="w-8 h-8 text-slate-400 animate-bounce" />
            <span className="block text-[11px] font-bold text-slate-300 mt-2">Drag PhishShield ZIP here</span>
            <span className="text-[9px] text-slate-500 mt-0.5">Or choose files from local explorer</span>
          </div>
        </div>
      )
    },
    {
      title: 'Pin to Toolbar',
      desc: 'Click the Puzzle icon in your browser toolbar, find PhishShield, and click the Pin icon so you can see its live active scan status at all times.',
      badge: 'Step 5',
      illustration: (
        <div className="w-full h-full flex flex-col p-4 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          {/* Toolbar Mock */}
          <div className="h-11 bg-slate-900 border-b border-white/5 rounded-t-xl px-4 flex items-center justify-between">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-slate-700" />
              <span className="w-2 h-2 rounded-full bg-slate-700" />
            </div>
            
            {/* Toolbar pins */}
            <div className="flex items-center gap-3 bg-slate-950 px-3 py-1 rounded-lg border border-white/5">
              <div className="w-4 h-4 rounded-sm bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center text-brand-light">
                <ShieldCheck className="w-3 h-3 text-brand-light" />
              </div>
              <Puzzle className="w-3.5 h-3.5 text-brand-light animate-pulse" />
            </div>
          </div>

          {/* Extension Dropdown menu pop up */}
          <div className="p-3 flex-1 flex items-center justify-center">
            <div className="w-56 bg-slate-900 rounded-xl border border-white/10 p-2.5 shadow-xl space-y-2">
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest px-1">Extensions Toolbar</div>
              <div className="h-[1px] bg-white/5 w-full" />
              <div className="flex items-center justify-between bg-brand-blue/10 p-1.5 rounded-lg border border-brand-blue/20">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-light" />
                  <span className="text-[10px] font-bold text-white">PhishShield</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[8px] text-brand-light font-mono bg-brand-blue/20 px-1 py-0.5 rounded">Active</span>
                  <PinIcon className="w-3 h-3 text-brand-light fill-brand-light" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: 'Start Browsing Securely',
      desc: 'Congratulations! PhishShield will now monitor all domain lookups. If a phishing site, copycat form, or lookalike brand page is opened, we will quarantine it.',
      badge: 'Step 6',
      illustration: (
        <div className="w-full h-full flex flex-col p-4 bg-slate-950/40 rounded-2xl border border-white/5 relative overflow-hidden min-h-[250px]">
          {/* Address Bar mock */}
          <div className="h-10 bg-slate-900 border-b border-white/5 rounded-t-xl px-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] text-slate-400 font-mono">secure-banking.com</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>
          </div>

          {/* Secure Success Dashboard Banner */}
          <div className="flex-1 flex flex-col items-center justify-center text-center p-4 gap-2">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 relative">
              <ShieldCheck className="w-6 h-6 text-emerald-400 animate-pulse" />
              <div className="absolute inset-0 rounded-full border-2 border-emerald-400 animate-ping opacity-25" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Shield Enforced & Protecting</p>
              <p className="text-[9px] text-slate-500 font-mono">Database Version: 4.81-REV2 (Live Updates active)</p>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleDownloadTrigger = (browserName: string) => {
    setDownloadingBrowser(browserName);
    setDownloadSuccess(null);
    setTimeout(() => {
      setDownloadingBrowser(null);
      setDownloadSuccess(browserName);
      // Auto transition installer steps to Step 1
      setActiveStep(0);
    }, 2000);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elPos = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elPos - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="w-full flex flex-col gap-16" id="saas-downloads-module">
      
      {/* SECTION HEADER: DOWNLOAD HERO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-wider">
          <Download className="w-3.5 h-3.5" />
          Extension Downloads
        </div>
        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
          Deploy Phish<span className="text-brand-light">Shield</span> Anywhere
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Select your desktop web browser from our authorized client releases. Standard Chromium Manifest V3 and Firefox Gecko compatibility profiles are fully supported.
        </p>
      </div>

      {/* 3 BROWSER DOWNLOAD CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8" id="download-cards-grid">
        {browsers.map((browser) => {
          const isCurrentDownloading = downloadingBrowser === browser.name;
          const isCurrentSuccess = downloadSuccess === browser.name;

          return (
            <div 
              key={browser.id}
              className={`glass rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between border-white/5 transition-all duration-300 group bg-gradient-to-br ${browser.colorClass} hover:-translate-y-1.5 hover:shadow-xl`}
              id={`download-card-${browser.id}`}
            >
              {/* Outer soft glow blur */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-brand-blue/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

              <div className="space-y-5">
                {/* Header: custom browser logo and rating */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-2xl bg-slate-950/40 border border-white/5 flex items-center justify-center shrink-0">
                    {browser.id === 'chrome' && <ChromeSvg />}
                    {browser.id === 'edge' && <EdgeSvg />}
                    {browser.id === 'firefox' && <FirefoxSvg />}
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{browser.version}</span>
                    <span className="block text-[9px] text-brand-light font-mono mt-0.5">{browser.users}</span>
                  </div>
                </div>

                {/* Info Text */}
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-lg text-white group-hover:text-brand-light transition-colors">
                    {browser.name}
                  </h3>
                  <p className="text-xs text-slate-400 leading-normal min-h-[36px]">
                    {browser.compatibility}
                  </p>
                </div>

                {/* Rating details list */}
                <div className="border-t border-white/5 pt-3.5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                  <span>Rating: {browser.rating}</span>
                  <span>Size: {browser.fileSize}</span>
                </div>
              </div>

              {/* Download Action area */}
              <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                <button
                  onClick={() => handleDownloadTrigger(browser.name)}
                  disabled={!!downloadingBrowser}
                  className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isCurrentSuccess 
                      ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-500/20' 
                      : 'bg-white hover:bg-slate-200 text-navy-950 hover:shadow-lg'
                  } disabled:opacity-60`}
                  id={`btn-dl-exec-${browser.id}`}
                >
                  {isCurrentDownloading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      Downloading Package...
                    </>
                  ) : isCurrentSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-white" />
                      Downloaded!
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      {browser.btnText}
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    scrollToSection('install-guide');
                    // Find and select corresponding step in guide
                    setActiveStep(1); // steps index
                  }}
                  className="w-full text-center text-[10px] font-mono text-slate-400 hover:text-white transition-colors py-1 flex items-center justify-center gap-1.5 cursor-pointer"
                  id={`link-guide-${browser.id}`}
                >
                  View Installation Instructions
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* REASSURANCE BAR */}
      <div className="glass p-5 rounded-3xl border-white/5 max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center text-brand-light shrink-0">
            <ShieldCheck className="w-5.5 h-5.5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">GPG Signature & SHA-256 Public Keys</h4>
            <p className="text-[10px] text-slate-400">All browser extension assets undergo rigorous malware scans and automated audit pipeline checks.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[9px] bg-white/5 border border-white/5 px-2 py-1 rounded text-slate-400">SHA-256: 4F2C...E19B</span>
          <a href="#" className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors" aria-label="Verify Signature">
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* SECTION FOOTER: STEP-BY-STEP STEPPER MODULE */}
      <div className="space-y-8 pt-6 border-t border-white/5" id="install-guide">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
            Manual Installation Walkthrough
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-normal">
            Since browser store deployments are updated continuously, follow these instructions to unpack and run PhishShield locally in Developer Mode.
          </p>
        </div>

        {/* STEPPER DISPLAY CONTAINER */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-950/20 p-4 sm:p-6 lg:p-8 rounded-3xl border border-white/5">
          
          {/* LEFT: STEP SELECTOR PANEL (col-span-5) */}
          <div className="lg:col-span-5 space-y-2.5">
            {installSteps.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-4 cursor-pointer relative group ${
                    isActive 
                      ? 'bg-brand-blue/15 border-brand-blue/40 shadow-md shadow-brand-blue/5' 
                      : 'bg-transparent border-transparent hover:bg-white/2'
                  }`}
                  id={`guide-step-btn-${idx}`}
                >
                  {/* Left step active index highlight */}
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono text-xs font-bold transition-all shrink-0 border ${
                    isActive 
                      ? 'bg-brand-light border-brand-light text-navy-950 font-black' 
                      : 'bg-white/5 border-white/5 text-slate-400 group-hover:text-white group-hover:border-white/20'
                  }`}>
                    {idx + 1}
                  </div>

                  <div className="space-y-0.5 min-w-0">
                    <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                      {step.badge}
                    </span>
                    <strong className="block text-xs sm:text-sm text-white group-hover:text-brand-light transition-colors">
                      {step.title}
                    </strong>
                    {isActive && (
                      <motion.p 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-[11px] text-slate-300 leading-relaxed pt-1"
                      >
                        {step.desc}
                      </motion.p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: ANIMATED ILLUSTRATION PANEL (col-span-7) */}
          <div className="lg:col-span-7" id="stepper-illustration-box">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 p-1 flex items-center justify-center min-h-[280px] sm:min-h-[320px] shadow-2xl">
              {/* Subtle background glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue/5 to-cyan-500/5 pointer-events-none" />
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, scale: 0.96, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full p-4 flex flex-col justify-between"
                >
                  <div className="w-full flex-1">
                    {installSteps[activeStep].illustration}
                  </div>
                  
                  {/* Step metadata info bar */}
                  <div className="mt-3.5 px-3 py-2 bg-slate-950/60 rounded-xl border border-white/5 flex items-center justify-between text-[9px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3 text-slate-600" /> Simulated walkthrough viewport
                    </span>
                    <div className="flex gap-1.5">
                      <button 
                        disabled={activeStep === 0}
                        onClick={() => setActiveStep(prev => prev - 1)}
                        className="hover:text-white transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none"
                      >
                        Prev
                      </button>
                      <span>•</span>
                      <button 
                        disabled={activeStep === installSteps.length - 1}
                        onClick={() => setActiveStep(prev => prev + 1)}
                        className="hover:text-white transition-colors cursor-pointer disabled:opacity-30 disabled:pointer-events-none text-brand-light font-bold"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

// ==========================================
// CUSTOM VECTOR BROWSER LOGOS SVGS
// ==========================================

function ChromeSvg() {
  return (
    <svg width="28" height="28" viewBox="0 0 48 48" fill="none" className="shrink-0">
      <path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" fill="#1A73E8"/>
      <path d="M24 34C29.5228 34 34 29.5228 34 24C34 18.4772 29.5228 14 24 14C18.4772 14 14 18.4772 14 24C14 29.5228 18.4772 34 24 34Z" fill="#FFFFFF"/>
      <path d="M24 31C27.866 31 31 27.866 31 24C31 20.134 27.866 17 24 17C20.134 17 17 20.134 17 24C17 27.866 20.134 31 24 31Z" fill="#1A73E8"/>
      <path d="M24 14C29.5228 14 34 18.4772 34 24H44C44 12.9543 35.0457 4 24 4V14Z" fill="#EA4335"/>
      <path d="M14 24C14 18.4772 18.4772 14 24 14V4C12.9543 4 4 12.9543 4 24H14Z" fill="#FBBC05"/>
      <path d="M24 34C18.4772 34 14 29.5228 14 24H4C4 35.0457 12.9543 44 24 44V34Z" fill="#34A853"/>
    </svg>
  );
}

function EdgeSvg() {
  return (
    <svg width="28" height="28" viewBox="0 0 100 100" fill="none" className="shrink-0">
      <defs>
        <linearGradient id="edgeGrad" x1="12" y1="12" x2="88" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0a85ea" />
          <stop offset="50%" stopColor="#25c6da" />
          <stop offset="100%" stopColor="#1de9b6" />
        </linearGradient>
      </defs>
      <path d="M72 18C85 30 84 55 70 70C56 85 32 86 18 72C4 58 6 34 18 18C30 2 54 -2 72 18Z" fill="url(#edgeGrad)" opacity="0.15" />
      <path d="M25 45 C20 40, 15 50, 18 60 C25 80, 50 85, 70 75 C85 65, 88 45, 80 32 C72 20, 50 12, 38 25 C26 38, 28 58, 45 65 C60 71, 75 60, 72 45 C70 35, 58 35, 52 45" stroke="url(#edgeGrad)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FirefoxSvg() {
  return (
    <svg width="28" height="28" viewBox="0 0 100 100" fill="none" className="shrink-0">
      <defs>
        <linearGradient id="ffGrad" x1="10" y1="90" x2="90" y2="10" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff3d00" />
          <stop offset="50%" stopColor="#ff9100" />
          <stop offset="100%" stopColor="#ffea00" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="35" fill="#3f51b5" />
      <path d="M50 15 C60 15, 80 30, 80 50 C80 70, 60 85, 45 85 C30 85, 15 70, 15 50 C15 35, 25 25, 38 25 C30 35, 32 55, 48 55 C60 55, 65 42, 58 32 C52 24, 45 20, 50 15" fill="url(#ffGrad)" />
      <circle cx="48" cy="48" r="8" fill="#1565c0" />
    </svg>
  );
}

// Simple supporting icons
function FolderIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" />
    </svg>
  );
}

function PinIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="17" x2="12" y2="22" />
      <path d="M5 17h14v-1.76a2 2 0 0 0-.44-1.24l-2.12-2.58c-.28-.34-.44-.78-.44-1.24V5a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v5.18c0 .46-.16.9-.44 1.24L5.44 14a2 2 0 0 0-.44 1.24z" />
    </svg>
  );
}
