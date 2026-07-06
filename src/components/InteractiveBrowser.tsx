import React, { useState, useEffect } from 'react';
import { PRESET_SITES } from '../data';
import { PhishingUrl } from '../types';
import { 
  ShieldAlert, ShieldCheck, Globe, ArrowLeft, ArrowRight, RotateCw, Search,
  Terminal, AlertTriangle, ChevronRight, Lock, ExternalLink, ShieldCheck as VerifiedIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InteractiveBrowserProps {
  triggerCount?: number;
}

export default function InteractiveBrowser({ triggerCount = 0 }: InteractiveBrowserProps) {
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [inputUrl, setInputUrl] = useState<string>('');
  const [selectedSite, setSelectedSite] = useState<PhishingUrl | null>(null);
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'blocked' | 'secure' | 'bypass'>('idle');
  const [scanSteps, setScanSteps] = useState<string[]>([]);
  const [riskDial, setRiskDial] = useState<number>(0);
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    if (triggerCount > 0) {
      setIsHighlighted(true);
      const timer = setTimeout(() => {
        setIsHighlighted(false);
      }, 2500);

      // automatically load the first demonstration scenario
      if (PRESET_SITES.length > 0) {
        startSimulation(PRESET_SITES[0]);
      }

      return () => clearTimeout(timer);
    }
  }, [triggerCount]);

  // Trigger site selection & simulate scanning
  const startSimulation = (site: PhishingUrl) => {
    setSelectedSite(site);
    setCurrentUrl(site.url);
    setInputUrl(site.url);
    setScanState('scanning');
    setScanSteps([]);
    setRiskDial(0);

    const steps = [
      `Establishing connection with ${site.domain}...`,
      'Evaluating certificate authority and SSL registration date...',
      'Running visual classification models to detect brand spoofing...',
      'Parsing input forms and login field structures...',
      'Cross-referencing global blacklists and crowd-sourced signals...'
    ];

    // Staggered log display
    steps.forEach((step, index) => {
      setTimeout(() => {
        setScanSteps(prev => [...prev, step]);
      }, (index + 1) * 600);
    });

    // Risk dial progress
    const dialInterval = setInterval(() => {
      setRiskDial(prev => {
        if (prev >= site.riskScore) {
          clearInterval(dialInterval);
          return site.riskScore;
        }
        return prev + Math.ceil(site.riskScore / 10);
      });
    }, 250);

    // Final state transition
    setTimeout(() => {
      clearInterval(dialInterval);
      setRiskDial(site.riskScore);
      setScanState(site.isPhishing ? 'blocked' : 'secure');
    }, 3200);
  };

  // Custom user input scan handler
  const handleCustomScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    // Check if input matches preset domains or create a mock result
    const trimmed = inputUrl.toLowerCase().replace(/^(https?:\/\/)?(www\.)?/, '');
    const matchedPreset = PRESET_SITES.find(p => p.domain.toLowerCase() === trimmed || p.url.includes(trimmed));

    if (matchedPreset) {
      startSimulation(matchedPreset);
    } else {
      // Generate a dynamic mock phishing/safe site based on domain keywords
      const isSuspect = trimmed.includes('secure') || trimmed.includes('login') || trimmed.includes('verify') || trimmed.includes('update') || trimmed.includes('-') || trimmed.split('.').length > 3;
      const mockResult: PhishingUrl = {
        url: inputUrl.startsWith('http') ? inputUrl : `https://${inputUrl}`,
        domain: trimmed.split('/')[0],
        isPhishing: isSuspect,
        riskScore: isSuspect ? Math.floor(Math.random() * 25) + 70 : Math.floor(Math.random() * 5),
        reason: isSuspect 
          ? `Heuristics flagged structural components mimic well-known login templates. High subdomain density and recent domain registration.`
          : `No structural anomalies detected. Standard certificate validation matches reputable DNS registries.`,
        category: isSuspect ? 'Heuristic Match (High Risk)' : 'Standard Domain Scan',
        screenshotLabel: isSuspect ? 'Suspicious Portal' : 'Safe Portal',
        brandMimicked: isSuspect ? 'Generic OAuth Provider' : undefined
      };
      startSimulation(mockResult);
    }
  };

  const handleReset = () => {
    setScanState('idle');
    setSelectedSite(null);
    setCurrentUrl('');
    setInputUrl('');
    setScanSteps([]);
    setRiskDial(0);
  };

  return (
    <div 
      className={`w-full flex flex-col gap-6 transition-all duration-500 rounded-3xl p-4 -m-4 ${
        isHighlighted 
          ? 'ring-2 ring-brand-light/80 shadow-[0_0_30px_rgba(56,189,248,0.35)] bg-brand-blue/5' 
          : 'ring-transparent'
      }`} 
      id="browser-sandbox-container"
    >
      {/* Simulation Presets Hub */}
      <div className="w-full flex flex-col gap-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Choose a scenario to test PhishShield:
        </label>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {PRESET_SITES.map((site, idx) => (
            <button
              key={idx}
              onClick={() => startSimulation(site)}
              disabled={scanState === 'scanning'}
              className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-medium transition-all text-left duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                selectedSite?.url === site.url
                  ? site.isPhishing
                    ? 'bg-red-500/10 border-red-500/30 text-red-300 shadow-md shadow-red-500/5'
                    : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300 shadow-md shadow-emerald-500/5'
                  : 'bg-slate-900/60 border-white/5 hover:border-white/10 hover:bg-slate-900 text-slate-300'
              }`}
              id={`preset-btn-${idx}`}
            >
              <span className="truncate pr-1">{site.domain}</span>
              <span className={`px-1.5 py-0.5 rounded text-[9px] uppercase font-bold shrink-0 ${
                site.isPhishing 
                  ? 'bg-red-500/20 text-red-400 border border-red-500/25' 
                  : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/25'
              }`}>
                {site.isPhishing ? 'Phish' : 'Official'}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Browser Window */}
      <div 
        className="w-full rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-navy-950 bg-navy-950 flex flex-col h-[520px]"
        id="mock-browser-window"
      >
        {/* Browser Top Bar & Controls */}
        <div className="bg-navy-900 border-b border-white/10 px-4 py-3 flex items-center justify-between gap-3 shrink-0">
          {/* Windows / Mac OS buttons */}
          <div className="flex items-center space-x-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
          </div>

          {/* Nav buttons */}
          <div className="flex items-center space-x-1.5 text-slate-500">
            <button 
              onClick={handleReset} 
              disabled={scanState === 'idle'}
              className="p-1 rounded hover:bg-white/5 hover:text-slate-300 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button className="p-1 rounded opacity-30 cursor-not-allowed">
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={selectedSite ? () => startSimulation(selectedSite) : undefined}
              disabled={!selectedSite || scanState === 'scanning'}
              className="p-1 rounded hover:bg-white/5 hover:text-slate-300 transition-colors disabled:opacity-40 cursor-pointer"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Address Search Bar */}
          <form onSubmit={handleCustomScan} className="flex-1 max-w-lg relative flex items-center">
            <div className="absolute left-3 text-slate-500 flex items-center gap-1.5">
              {scanState === 'secure' ? (
                <Lock className="w-3.5 h-3.5 text-emerald-400" />
              ) : scanState === 'blocked' ? (
                <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              ) : (
                <Globe className="w-3.5 h-3.5" />
              )}
            </div>
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="Enter any domain to test: e.g. paypaI-alert.com"
              disabled={scanState === 'scanning'}
              className="w-full bg-navy-950/80 text-xs text-slate-200 pl-9 pr-14 py-1.5 rounded-lg border border-white/5 focus:outline-none focus:border-brand-blue/50 placeholder-slate-500 font-mono"
              id="browser-address-input"
            />
            <button 
              type="submit"
              disabled={scanState === 'scanning'}
              className="absolute right-1 px-2.5 py-0.5 rounded bg-brand-blue hover:bg-brand-dark text-[10px] text-white transition-colors cursor-pointer disabled:opacity-40"
              id="browser-scan-btn"
            >
              Scan
            </button>
          </form>

          {/* Extensions Shield Badge Indicator */}
          <div className="flex items-center space-x-2 shrink-0">
            <div className="text-[10px] font-mono text-slate-500 hidden sm:inline">Extension:</div>
            <div 
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                scanState === 'scanning' ? 'bg-blue-500/20 text-blue-400 animate-pulse border border-blue-500/30' :
                scanState === 'blocked' ? 'bg-red-500/20 text-red-400 animate-bounce border border-red-500/40 shadow-lg shadow-red-500/10' :
                scanState === 'secure' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' :
                'bg-slate-800 text-slate-400 border border-white/5'
              }`}
            >
              {scanState === 'secure' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : scanState === 'blocked' ? (
                <ShieldAlert className="w-5 h-5" />
              ) : (
                <Globe className="w-4 h-4" />
              )}
            </div>
          </div>
        </div>

        {/* Browser Core Content Area */}
        <div className="flex-1 bg-slate-950 relative overflow-hidden flex flex-col" id="browser-content-viewport">
          <AnimatePresence mode="wait">
            {/* IDLE VIEW */}
            {scanState === 'idle' && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-navy-950 to-slate-950"
              >
                <div className="w-16 h-16 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4 text-brand-light shadow-inner shadow-brand-blue/5">
                  <Globe className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">
                  Simulated PhishShield Browser Workspace
                </h3>
                <p className="text-sm text-slate-400 max-w-md mb-6 leading-relaxed">
                  Click on one of the **preset URLs above** or enter a custom address in the search bar. Observe how PhishShield immediately scans and isolates threats.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
                  <span className="text-slate-500">Popular targets to test:</span>
                  <button 
                    onClick={() => startSimulation(PRESET_SITES[0])} 
                    className="px-2.5 py-1 rounded bg-slate-900 border border-white/5 hover:border-brand-blue/30 text-slate-300 hover:text-white transition-all cursor-pointer font-mono"
                  >
                    paypal-security-update.com
                  </button>
                  <button 
                    onClick={() => startSimulation(PRESET_SITES[4])} 
                    className="px-2.5 py-1 rounded bg-slate-900 border border-white/5 hover:border-brand-blue/30 text-slate-300 hover:text-white transition-all cursor-pointer font-mono"
                  >
                    bankofamerica-login-support.net
                  </button>
                </div>
              </motion.div>
            )}

            {/* SCANNING ACTIVE VIEW */}
            {scanState === 'scanning' && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex flex-col justify-between p-6 bg-navy-950 font-mono text-xs text-slate-300"
              >
                {/* Visual Scanner HUD */}
                <div className="flex flex-col items-center justify-center py-6">
                  <div className="relative w-20 h-20 mb-4 flex items-center justify-center">
                    {/* Ripple radar */}
                    <div className="absolute inset-0 rounded-full border-2 border-brand-blue/30 animate-ping opacity-60" />
                    <div className="absolute inset-2 rounded-full border-2 border-brand-light/20 animate-pulse" />
                    <div className="w-14 h-14 rounded-full bg-brand-blue/10 border border-brand-blue/40 flex items-center justify-center shadow-lg shadow-brand-blue/20">
                      <Terminal className="w-6 h-6 text-brand-light animate-pulse" />
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="font-semibold text-sm text-brand-light animate-pulse">
                      PHISHSHIELD HEURISTIC ENGINE ANALYSIS ACTIVE...
                    </span>
                    <div className="text-[10px] text-slate-500 mt-1 font-mono">
                      Target Domain: {selectedSite?.domain}
                    </div>
                  </div>
                </div>

                {/* Simulated Diagnostic Terminal Logs */}
                <div className="flex-1 bg-slate-950/80 rounded-xl border border-white/5 p-4 overflow-y-auto flex flex-col gap-2 max-h-[200px]">
                  {scanSteps.map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-start gap-2 text-slate-400"
                    >
                      <span className="text-brand-light shrink-0">➜</span>
                      <span className="font-mono text-[11px] leading-relaxed">{step}</span>
                    </motion.div>
                  ))}
                  {scanSteps.length < 5 && (
                    <div className="flex items-center gap-1.5 text-slate-600 italic text-[11px] font-mono animate-pulse mt-1">
                      <span>•</span>
                      <span>•</span>
                      <span>•</span>
                      <span>gathering telemetry</span>
                    </div>
                  )}
                </div>

                {/* Progress bar and dial status */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-28 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-brand-blue to-cyan-400 transition-all duration-300" 
                        style={{ width: `${(scanSteps.length / 5) * 100}%` }}
                      />
                    </div>
                    <span>{Math.round((scanSteps.length / 5) * 100)}% analyzed</span>
                  </div>
                  <div className="flex items-center gap-1 font-semibold">
                    <span>Threat Risk Score:</span>
                    <span className={riskDial > 50 ? 'text-red-400' : 'text-emerald-400'}>
                      {riskDial}%
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* PHISHING BLOCKED SHIELD WARNING */}
            {scanState === 'blocked' && selectedSite && (
              <motion.div
                key="blocked"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-gradient-to-b from-red-950/80 to-slate-950 p-6 flex flex-col justify-between"
              >
                {/* Warning Card Container */}
                <div className="flex-1 flex flex-col items-center justify-center text-center max-w-xl mx-auto py-4">
                  {/* Glowing warning icon */}
                  <div className="relative mb-5 flex items-center justify-center">
                    <div className="absolute -inset-2 bg-red-500/25 rounded-full blur-xl animate-pulse" />
                    <div className="relative w-16 h-16 rounded-2xl bg-red-500/10 border-2 border-red-500/40 flex items-center justify-center text-red-500">
                      <AlertTriangle className="w-10 h-10 animate-bounce" />
                    </div>
                  </div>

                  {/* Threat headers */}
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-red-100 tracking-tight leading-tight">
                    Phishing Site Blocked by PhishShield
                  </h2>
                  <p className="text-xs text-red-300/80 font-mono mt-1 bg-red-950/40 px-3 py-1 rounded-full border border-red-500/20">
                    Warning: {selectedSite.domain} is a credential harvester!
                  </p>

                  {/* Warning explanation boxes in grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mt-6 text-left">
                    {/* Explainer */}
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 flex flex-col gap-1.5">
                      <span className="font-bold text-slate-200 block text-[11px] uppercase tracking-wider text-red-400">
                        PhishShield Analysis
                      </span>
                      <p className="text-slate-400 leading-relaxed text-[11px] font-sans">
                        {selectedSite.reason}
                      </p>
                    </div>

                    {/* Threat telemetry */}
                    <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 text-xs text-slate-300 flex flex-col justify-between gap-1.5">
                      <div>
                        <span className="font-bold text-slate-200 block text-[11px] uppercase tracking-wider">
                          Telemetry Stats
                        </span>
                        <div className="flex justify-between items-center mt-2 pb-1.5 border-b border-white/5">
                          <span className="text-slate-500">Mimicking Brand:</span>
                          <span className="font-bold text-red-300">{selectedSite.brandMimicked || 'Unknown'}</span>
                        </div>
                        <div className="flex justify-between items-center pt-1.5 text-[11px]">
                          <span className="text-slate-500">Attack Category:</span>
                          <span className="text-slate-400 truncate max-w-[110px]">{selectedSite.category}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 pt-1 bg-red-500/10 p-2 rounded-lg border border-red-500/15">
                        <span className="text-[10px] text-red-300/80">Computed Threat Score:</span>
                        <span className="ml-auto font-mono text-red-400 font-bold text-sm">{selectedSite.riskScore}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Safety buttons */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-2 sm:justify-between shrink-0">
                  <button
                    onClick={handleReset}
                    className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20"
                    id="btn-safety-back"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Back to Safety (Recommended)
                  </button>
                  <button
                    onClick={() => setScanState('bypass')}
                    className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-red-400 font-medium text-xs transition-colors cursor-pointer"
                    id="btn-safety-bypass"
                  >
                    Proceed anyway (Unsafe)
                  </button>
                </div>
              </motion.div>
            )}

            {/* SECURE WEBSITE VIEW */}
            {scanState === 'secure' && selectedSite && (
              <motion.div
                key="secure"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-950 p-6 flex flex-col justify-between"
              >
                <div className="flex-1 flex flex-col items-center justify-center text-center max-w-xl mx-auto py-4">
                  {/* Verified emblem */}
                  <div className="relative mb-4 flex items-center justify-center">
                    <div className="absolute -inset-2 bg-emerald-500/25 rounded-full blur-xl opacity-60" />
                    <div className="relative w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center text-emerald-400">
                      <VerifiedIcon className="w-10 h-10" />
                    </div>
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-white tracking-tight">
                    Verified Safe Domain
                  </h3>
                  <p className="text-xs text-emerald-400/80 font-mono mt-0.5 px-3 py-1 bg-emerald-950/20 border border-emerald-500/20 rounded-full">
                    {selectedSite.domain} matches official registries
                  </p>

                  <div className="w-full mt-6 p-4 rounded-xl bg-slate-900/60 border border-white/5 text-left text-xs text-slate-300">
                    <span className="font-semibold text-slate-200 block text-[11px] uppercase tracking-wider mb-2">
                      SSL Certificate & Domain Integrity report
                    </span>
                    <p className="leading-relaxed text-[11px] text-slate-400 mb-3 font-sans">
                      {selectedSite.reason}
                    </p>
                    <div className="space-y-1.5 font-mono text-[11px] text-slate-400 border-t border-white/5 pt-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400">✔</span>
                        <span>Extended Validation Active (EV-SSL Match)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-400">✔</span>
                        <span>Official Brand Integrity Assured</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex justify-between items-center shrink-0">
                  <span className="text-xs text-slate-500">Security scans completed: Safe</span>
                  <button
                    onClick={handleReset}
                    className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-slate-300 text-xs font-semibold transition-colors cursor-pointer"
                    id="btn-secure-dismiss"
                  >
                    Reset Simulator
                  </button>
                </div>
              </motion.div>
            )}

            {/* BYPASSED / RISKY UNSAFE PAGE VIEW */}
            {scanState === 'bypass' && selectedSite && (
              <motion.div
                key="bypass"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/45 text-slate-300 flex flex-col"
              >
                {/* Floating alert warning banner from our extension */}
                <div className="bg-red-500/90 backdrop-blur text-white font-semibold text-xs px-4 py-2.5 flex items-center justify-between gap-3 shadow-lg shrink-0 border-b border-red-600 animate-pulse">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>PHISHSHIELD ACTIVE WARNING: Entering credentials here will leak them to spoofers!</span>
                  </div>
                  <button 
                    onClick={handleReset}
                    className="px-2.5 py-1 bg-black/25 hover:bg-black/40 text-white rounded text-[10px] font-bold uppercase transition-colors shrink-0 cursor-pointer"
                    id="btn-bypass-rescue"
                  >
                    Get Me Out
                  </button>
                </div>

                {/* Mock Copycat page screenshot representation */}
                <div className="flex-1 p-6 flex flex-col items-center justify-center text-center">
                  <div className="max-w-xs p-6 bg-slate-950 rounded-xl border border-white/5 shadow-inner flex flex-col gap-3 relative opacity-60">
                    <div className="w-10 h-10 rounded-full bg-slate-800 mx-auto flex items-center justify-center font-bold text-slate-500 text-sm">
                      {selectedSite.brandMimicked?.charAt(0) || 'P'}
                    </div>
                    <div className="h-4 bg-white/10 w-32 rounded mx-auto" />
                    <div className="space-y-1.5 mt-2">
                      <div className="h-7 bg-white/5 w-full rounded border border-white/5" />
                      <div className="h-7 bg-white/5 w-full rounded border border-white/5" />
                    </div>
                    <div className="h-7 bg-red-500/50 w-full rounded font-bold text-[10px] flex items-center justify-center">
                      Submit Login (Compromised)
                    </div>
                  </div>
                  <div className="mt-4 p-2.5 rounded bg-black/40 text-[10px] text-red-300 border border-red-500/25 flex items-center gap-1.5 font-mono">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    Keyboard inputs are intercepted & quarantined.
                  </div>
                </div>

                <div className="p-3 bg-slate-950 border-t border-white/5 flex justify-end shrink-0">
                  <button
                    onClick={handleReset}
                    className="px-4 py-1.5 bg-brand-blue hover:bg-brand-dark rounded text-[11px] text-white font-medium cursor-pointer transition-colors"
                  >
                    Back to Safe Mode
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
