import React, { useState } from 'react';
import { 
  Settings, Shield, Bell, RefreshCw, Moon, Sliders, ToggleLeft, ToggleRight, 
  Globe, Check, Plus, Trash2, ShieldAlert, Eye, EyeOff, User, Mail, Lock, 
  Download, FileText, CheckCircle, AlertTriangle, HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WebsiteItem {
  id: string;
  url: string;
  addedAt: string;
}

export default function SettingsSection() {
  const [activeTab, setActiveTab] = useState<'general' | 'security' | 'privacy'>('general');

  // General Settings States
  const [realTimeProtection, setRealTimeProtection] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [autoUpdates, setAutoUpdates] = useState(true);
  const [cyberDarkMode, setCyberDarkMode] = useState(true);

  // Security Settings States
  const [sensitivity, setSensitivity] = useState(80); // 1-100 threshold
  const [whitelist, setWhitelist] = useState<WebsiteItem[]>([
    { id: 'w-1', url: 'https://mybank-trusted.com', addedAt: '2026-06-12' },
    { id: 'w-2', url: 'https://internal-portal.local', addedAt: '2026-07-01' }
  ]);
  const [blocklist, setBlocklist] = useState<WebsiteItem[]>([
    { id: 'b-1', url: 'https://netflix-verify-billing.info', addedAt: '2026-07-05' },
    { id: 'b-2', url: 'https://chase-security-alert.net', addedAt: '2026-07-04' }
  ]);
  const [newWhitelistUrl, setNewWhitelistUrl] = useState('');
  const [newBlocklistUrl, setNewBlocklistUrl] = useState('');

  // Privacy Settings States
  const [anonReporting, setAnonReporting] = useState(true);
  const [historyCleared, setHistoryCleared] = useState(false);
  const [exportingReport, setExportingReport] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  // Custom Notifications Trigger helper
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleAddWhitelist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWhitelistUrl.trim()) return;
    const formattedUrl = newWhitelistUrl.startsWith('http') ? newWhitelistUrl : `https://${newWhitelistUrl}`;
    const newItem: WebsiteItem = {
      id: `w-${Date.now()}`,
      url: formattedUrl,
      addedAt: new Date().toISOString().split('T')[0]
    };
    setWhitelist([...whitelist, newItem]);
    setNewWhitelistUrl('');
    showToast(`Added ${formattedUrl} to Trusted Whitelist`);
  };

  const handleAddBlocklist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlocklistUrl.trim()) return;
    const formattedUrl = newBlocklistUrl.startsWith('http') ? newBlocklistUrl : `https://${newBlocklistUrl}`;
    const newItem: WebsiteItem = {
      id: `b-${Date.now()}`,
      url: formattedUrl,
      addedAt: new Date().toISOString().split('T')[0]
    };
    setBlocklist([...blocklist, newItem]);
    setNewBlocklistUrl('');
    showToast(`Added ${formattedUrl} to Blocked Websites List`);
  };

  const handleRemoveWhitelist = (id: string, url: string) => {
    setWhitelist(whitelist.filter(item => item.id !== id));
    showToast(`Removed ${url} from Whitelist`);
  };

  const handleRemoveBlocklist = (id: string, url: string) => {
    setBlocklist(blocklist.filter(item => item.id !== id));
    showToast(`Removed ${url} from Blocklist`);
  };

  const handleClearHistory = () => {
    setHistoryCleared(true);
    showToast('Telemetry scan history successfully purged');
    setTimeout(() => setHistoryCleared(false), 2500);
  };

  const handleExportReport = () => {
    setExportingReport(true);
    setExportSuccess(false);
    setTimeout(() => {
      setExportingReport(false);
      setExportSuccess(true);
      showToast('Security audit report downloaded as JSON');
      setTimeout(() => setExportSuccess(false), 3000);
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col gap-10" id="phishshield-settings-panel">
      
      {/* Toast Alert Feedback Banner */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-4 z-50 bg-slate-900 border border-brand-blue/30 px-4 py-3 rounded-xl flex items-center gap-2.5 shadow-2xl shadow-brand-blue/10 max-w-sm"
          >
            <div className="w-2 h-2 rounded-full bg-brand-light animate-ping" />
            <ShieldCheckIcon className="w-4 h-4 text-brand-light" />
            <span className="text-xs font-mono text-slate-200">{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Info */}
      <div className="border-b border-white/5 pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-wider mb-3">
          <Settings className="w-3.5 h-3.5 text-brand-blue" />
          Heuristics Configuration
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-white">
          Shield Engine Settings
        </h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Tune your localized browser protective rulesets, trust lists, and identity parameters.
        </p>
      </div>

      {/* Main Settings Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column Tabs (col-span-3) */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none border-b border-white/5 lg:border-none">
          
          <button
            onClick={() => setActiveTab('general')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold border transition-all shrink-0 cursor-pointer ${
              activeTab === 'general' 
                ? 'bg-brand-blue/10 border-brand-blue/30 text-brand-light' 
                : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/2'
            }`}
            id="tab-btn-general"
          >
            <Settings className="w-4 h-4" />
            General Setup
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold border transition-all shrink-0 cursor-pointer ${
              activeTab === 'security' 
                ? 'bg-brand-blue/10 border-brand-blue/30 text-brand-light' 
                : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/2'
            }`}
            id="tab-btn-security"
          >
            <Sliders className="w-4 h-4" />
            Security Rules
          </button>

          <button
            onClick={() => setActiveTab('privacy')}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold border transition-all shrink-0 cursor-pointer ${
              activeTab === 'privacy' 
                ? 'bg-brand-blue/10 border-brand-blue/30 text-brand-light' 
                : 'bg-transparent border-transparent text-slate-400 hover:text-white hover:bg-white/2'
            }`}
            id="tab-btn-privacy"
          >
            <Shield className="w-4 h-4" />
            Privacy Options
          </button>

        </div>

        {/* Right Column Details Content (col-span-9) */}
        <div className="lg:col-span-9" id="settings-tab-viewport">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: GENERAL SETTINGS */}
            {activeTab === 'general' && (
              <motion.div
                key="general-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="glass p-6 rounded-3xl border-white/5 space-y-6">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white">General Extension Parameters</h3>
                    <p className="text-xs text-slate-400">Control basic client behaviors and automated task notifications.</p>
                  </div>

                  <div className="divide-y divide-white/5">
                    {/* Protection active switch */}
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-slate-200">Real-Time Threat Shield</span>
                        <p className="text-[11px] text-slate-400 leading-normal max-w-lg">
                          Heuristically analyze DNS lookups, certificates, and web layout elements synchronously as pages load in background threads.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setRealTimeProtection(!realTimeProtection);
                          showToast(realTimeProtection ? 'Real-Time shield disabled' : 'Real-Time shield enabled');
                        }}
                        className="shrink-0 focus:outline-none cursor-pointer"
                        id="toggle-real-time-protection"
                      >
                        {realTimeProtection ? (
                          <ToggleRight className="w-12 h-12 text-brand-light" />
                        ) : (
                          <ToggleLeft className="w-12 h-12 text-slate-600" />
                        )}
                      </button>
                    </div>

                    {/* Notifications switch */}
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-slate-200">Push Security Notifications</span>
                        <p className="text-[11px] text-slate-400 leading-normal max-w-lg">
                          Show toast banner alerts in the corner of your screen immediately when a lookalike site attempt is captured.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setNotifications(!notifications);
                          showToast(notifications ? 'Notifications muted' : 'Notifications enabled');
                        }}
                        className="shrink-0 focus:outline-none cursor-pointer"
                        id="toggle-notifications"
                      >
                        {notifications ? (
                          <ToggleRight className="w-12 h-12 text-brand-light" />
                        ) : (
                          <ToggleLeft className="w-12 h-12 text-slate-600" />
                        )}
                      </button>
                    </div>

                    {/* Auto Updates switch */}
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-slate-200">Automatic Heuristic Database Updates</span>
                        <p className="text-[11px] text-slate-400 leading-normal max-w-lg">
                          Periodically pull fresh phishing vector hashes and verified SSL registry certificates directly from PhishShield cloud storage.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setAutoUpdates(!autoUpdates);
                          showToast(autoUpdates ? 'Database updates paused' : 'Database auto-updates enabled');
                        }}
                        className="shrink-0 focus:outline-none cursor-pointer"
                        id="toggle-auto-updates"
                      >
                        {autoUpdates ? (
                          <ToggleRight className="w-12 h-12 text-brand-light" />
                        ) : (
                          <ToggleLeft className="w-12 h-12 text-slate-600" />
                        )}
                      </button>
                    </div>

                    {/* Dark mode switch */}
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-slate-200">Ultra Dark Mode (AMOLED Obsidian)</span>
                        <p className="text-[11px] text-slate-400 leading-normal max-w-lg">
                          Toggle between deep navy corporate styling and an ultra-high contrast dark pitch-black color scheme to minimize eye strains.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setCyberDarkMode(!cyberDarkMode);
                          showToast(cyberDarkMode ? 'Obsidian theme deactivated' : 'Obsidian amoled mode active');
                        }}
                        className="shrink-0 focus:outline-none cursor-pointer"
                        id="toggle-cyber-dark-mode"
                      >
                        {cyberDarkMode ? (
                          <ToggleRight className="w-12 h-12 text-brand-light" />
                        ) : (
                          <ToggleLeft className="w-12 h-12 text-slate-600" />
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: SECURITY RULES */}
            {activeTab === 'security' && (
              <motion.div
                key="security-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                {/* Sensitivity Slider Card */}
                <div className="glass p-6 rounded-3xl border-white/5 space-y-4">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white">Heuristic Sensitivity Calibration</h3>
                    <p className="text-xs text-slate-400">Calibrate the risk-score confidence threshold before a page is blocked.</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-300">
                      <span>Block Mode: {sensitivity >= 85 ? 'Strict Lockout' : sensitivity >= 60 ? 'Standard Filter' : 'Permissive Guard'}</span>
                      <span className="text-brand-light bg-brand-blue/10 px-2 py-0.5 rounded border border-brand-blue/20">{sensitivity}% Confidence</span>
                    </div>

                    <input 
                      type="range"
                      min="30"
                      max="98"
                      value={sensitivity}
                      onChange={(e) => setSensitivity(Number(e.target.value))}
                      className="w-full accent-brand-light h-1.5 bg-slate-900 rounded-full cursor-pointer border border-white/5"
                      id="input-sensitivity-range"
                    />

                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>Low (30% - High false positives)</span>
                      <span>Balanced (75%)</span>
                      <span>High (98% - Only absolute spoof matches)</span>
                    </div>
                  </div>
                </div>

                {/* Whitelist and Blocklist Side-by-Side/Stack Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* TRUSTED WHITELIST CARD */}
                  <div className="glass p-5 rounded-3xl border-white/5 flex flex-col justify-between min-h-[350px]">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                          <CheckCircle className="w-4 h-4 text-emerald-400" />
                          Trusted Whitelist
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">URLs bypass heuristic blocking rules unconditionally.</p>
                      </div>

                      {/* Add Whitelist Form */}
                      <form onSubmit={handleAddWhitelist} className="flex gap-1.5">
                        <input
                          type="text"
                          value={newWhitelistUrl}
                          onChange={(e) => setNewWhitelistUrl(e.target.value)}
                          placeholder="e.g. login.intranet-safe.net"
                          className="flex-1 bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-blue/50"
                          id="whitelist-input-field"
                        />
                        <button
                          type="submit"
                          className="p-2 bg-brand-blue hover:bg-brand-dark rounded-xl text-white transition-colors cursor-pointer"
                          aria-label="Add to Whitelist"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </form>

                      {/* Whitelist Items list */}
                      <div className="space-y-1.5 max-h-[160px] overflow-y-auto custom-scrollbar">
                        {whitelist.length === 0 ? (
                          <div className="p-6 text-center text-[11px] text-slate-600 font-mono">No domains whitelisted.</div>
                        ) : (
                          whitelist.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-white/5 text-[11px] font-mono">
                              <span className="text-emerald-400 truncate max-w-[170px]">{item.url}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] text-slate-500">{item.addedAt}</span>
                                <button
                                  onClick={() => handleRemoveWhitelist(item.id, item.url)}
                                  className="text-slate-500 hover:text-red-400 transition-colors cursor-pointer p-0.5"
                                  title="Delete whitelisted domain"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                  {/* CUSTOM BLOCKED LIST CARD */}
                  <div className="glass p-5 rounded-3xl border-white/5 flex flex-col justify-between min-h-[350px]">
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 text-red-400" />
                          Custom Blocked List
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">URLs strictly locked out regardless of heuristics score.</p>
                      </div>

                      {/* Add Blocklist Form */}
                      <form onSubmit={handleAddBlocklist} className="flex gap-1.5">
                        <input
                          type="text"
                          value={newBlocklistUrl}
                          onChange={(e) => setNewBlocklistUrl(e.target.value)}
                          placeholder="e.g. annoying-distractor.com"
                          className="flex-1 bg-slate-950 border border-white/5 rounded-xl px-3 py-2 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-brand-blue/50"
                          id="blocklist-input-field"
                        />
                        <button
                          type="submit"
                          className="p-2 bg-red-500 hover:bg-red-600 rounded-xl text-white transition-colors cursor-pointer"
                          aria-label="Add to Blocklist"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </form>

                      {/* Blocklist Items list */}
                      <div className="space-y-1.5 max-h-[160px] overflow-y-auto custom-scrollbar">
                        {blocklist.length === 0 ? (
                          <div className="p-6 text-center text-[11px] text-slate-600 font-mono">No domains blacklisted.</div>
                        ) : (
                          blocklist.map((item) => (
                            <div key={item.id} className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-white/5 text-[11px] font-mono">
                              <span className="text-red-400 truncate max-w-[170px]">{item.url}</span>
                              <div className="flex items-center gap-2">
                                <span className="text-[8px] text-slate-500">{item.addedAt}</span>
                                <button
                                  onClick={() => handleRemoveBlocklist(item.id, item.url)}
                                  className="text-slate-500 hover:text-red-400 transition-colors cursor-pointer p-0.5"
                                  title="Delete blocked domain"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}

            {/* TAB 3: PRIVACY OPTIONS */}
            {activeTab === 'privacy' && (
              <motion.div
                key="privacy-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="space-y-6"
              >
                <div className="glass p-6 rounded-3xl border-white/5 space-y-6">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white">Privacy Controls & Export</h3>
                    <p className="text-xs text-slate-400">Configure telemetry disclosure settings and download locally captured databases.</p>
                  </div>

                  <div className="divide-y divide-white/5">
                    {/* Switch: Anonymous Threat Reporting */}
                    <div className="py-4 flex items-center justify-between gap-4">
                      <div className="space-y-1">
                        <span className="block text-xs font-bold text-slate-200">Anonymous Threat Telemetry Feedback</span>
                        <p className="text-[11px] text-slate-400 leading-normal max-w-lg">
                          Help the security community block threats globally by automatically submitting truncated, redacted HTML forms matching spoof signatures. No password or personal inputs are ever recorded.
                        </p>
                      </div>
                      <button 
                        onClick={() => {
                          setAnonReporting(!anonReporting);
                          showToast(anonReporting ? 'Telemetry feedback disabled' : 'Global threat reporting active');
                        }}
                        className="shrink-0 focus:outline-none cursor-pointer"
                        id="toggle-anonymous-reporting"
                      >
                        {anonReporting ? (
                          <ToggleRight className="w-12 h-12 text-brand-light" />
                        ) : (
                          <ToggleLeft className="w-12 h-12 text-slate-600" />
                        )}
                      </button>
                    </div>

                    {/* Button actions area */}
                    <div className="py-5 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="block text-xs font-bold text-slate-200">Purge Telemetry History</span>
                        <p className="text-[11px] text-slate-400 max-w-md">Permanently delete locally logged scan metadata and cache files from on-device local storage.</p>
                      </div>
                      <button
                        onClick={handleClearHistory}
                        className="px-4.5 py-2.5 bg-red-500/10 border border-red-500/35 hover:bg-red-500 hover:text-white text-red-400 text-xs font-bold font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer shrink-0 text-center"
                        id="btn-purge-telemetry-history"
                      >
                        {historyCleared ? 'Purged!' : 'Clear Scan History'}
                      </button>
                    </div>

                    <div className="py-5 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="block text-xs font-bold text-slate-200">Export Cryptographic Security Audit Log</span>
                        <p className="text-[11px] text-slate-400 max-w-md">Compile whitelists, risk score histograms, and sandbox logs into an encrypted JSON payload.</p>
                      </div>
                      <button
                        onClick={handleExportReport}
                        disabled={exportingReport}
                        className="px-4.5 py-2.5 bg-brand-blue hover:bg-brand-dark text-white text-xs font-bold font-mono uppercase tracking-wider rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                        id="btn-export-security-report"
                      >
                        {exportingReport ? (
                          <>
                            <RefreshCw className="w-4 h-4 animate-spin" />
                            Formatting Log...
                          </>
                        ) : exportSuccess ? (
                          <>
                            <Check className="w-4 h-4" />
                            Downloaded Log
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Export Report
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}

// Inline support icons to bypass missing imports
function ShieldCheckIcon({ className, ...props }: React.SVGProps<SVGSVGElement>) {
  return (
    <svg className={className} {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 11 2 2 4-4" />
    </svg>
  );
}
