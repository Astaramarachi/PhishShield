import React, { useState, useEffect } from 'react';
import { 
  Shield, CheckCircle, AlertTriangle, ShieldCheck, Activity, Clock, 
  Search, RefreshCw, Plus, Filter, ArrowUpRight, Terminal, Globe, Lock, ShieldAlert
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ScanItem {
  id: string;
  url: string;
  domain: string;
  time: string;
  isPhishing: boolean;
  riskScore: number;
  category: string;
  brand?: string;
  method: string;
}

export default function SecurityDashboard() {
  // Stats state that can be live-updated
  const [stats, setStats] = useState({
    totalScanned: 24812,
    safeSites: 24714,
    suspiciousSites: 68,
    blockedAttempts: 30,
    systemHealth: 98.8
  });

  // Recent scans list with interactive simulation
  const [scans, setScans] = useState<ScanItem[]>([
    {
      id: 'scan-1',
      url: 'https://netflix-verify-billing.info/renew-membership',
      domain: 'netflix-verify-billing.info',
      time: 'Just now',
      isPhishing: true,
      riskScore: 94,
      category: 'Billing Scam',
      brand: 'Netflix',
      method: 'Visual Mimicry AI'
    },
    {
      id: 'scan-2',
      url: 'https://www.paypal.com/signin',
      domain: 'paypal.com',
      time: '2 mins ago',
      isPhishing: false,
      riskScore: 0,
      category: 'Secure Portal',
      method: 'SSL Trust Registry'
    },
    {
      id: 'scan-3',
      url: 'https://chase-security-alert.net/auth',
      domain: 'chase-security-alert.net',
      time: '15 mins ago',
      isPhishing: true,
      riskScore: 98,
      category: 'Credential Harvester',
      brand: 'Chase Bank',
      method: 'Heuristic CSS Analysis'
    },
    {
      id: 'scan-4',
      url: 'https://github.com/login',
      domain: 'github.com',
      time: '34 mins ago',
      isPhishing: false,
      riskScore: 1,
      category: 'Secure Portal',
      method: 'SSL Trust Registry'
    },
    {
      id: 'scan-5',
      url: 'https://secure-login-chasebank.com/signin',
      domain: 'secure-login-chasebank.com',
      time: '1 hour ago',
      isPhishing: true,
      riskScore: 99,
      category: 'Credential Harvester',
      brand: 'Chase Bank',
      method: 'Brand Mimicry AI'
    },
    {
      id: 'scan-6',
      url: 'https://www.google.com',
      domain: 'google.com',
      time: '2 hours ago',
      isPhishing: false,
      riskScore: 0,
      category: 'Search Engine',
      method: 'SSL Trust Registry'
    },
    {
      id: 'scan-7',
      url: 'https://roblox-rewards-free-robux.org/redeem',
      domain: 'roblox-rewards-free-robux.org',
      time: '3 hours ago',
      isPhishing: true,
      riskScore: 89,
      category: 'Gifting Scam',
      brand: 'Roblox',
      method: 'Subdomain Entropy'
    }
  ]);

  // Selected scan for details inspect panel
  const [selectedScan, setSelectedScan] = useState<ScanItem | null>(scans[0]);

  // Filter criteria for scan history: 'all' | 'blocked' | 'safe'
  const [filter, setFilter] = useState<'all' | 'blocked' | 'safe'>('all');

  // Input state for user to scan custom URLs directly in the dashboard
  const [inputUrl, setInputUrl] = useState('');
  const [isScanningInput, setIsScanningInput] = useState(false);
  const [scanResult, setScanResult] = useState<ScanItem | null>(null);

  // Simulated live events toggle
  const [autoSimulate, setAutoSimulate] = useState(true);

  // Time chart data (number of threats blocked in 24 hrs, divided in 6 blocks of 4hrs)
  const [hourlyThreats, setHourlyThreats] = useState([5, 8, 3, 12, 9, 6, 8]);
  const timeLabels = ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Now'];

  // Hovered index on chart for interactive tooltip
  const [hoveredChartIdx, setHoveredChartIdx] = useState<number | null>(null);

  // List of potential domains to simulate
  const SIM_THREAT_DOMAINS = [
    { url: 'https://wellsfargo-verify-login.com/security', domain: 'wellsfargo-verify-login.com', brand: 'Wells Fargo', cat: 'Banking Scam', method: 'Heuristic CSS Analysis' },
    { url: 'https://amazon-order-delivery.support-info.net', domain: 'amazon-order-delivery.support-info.net', brand: 'Amazon', cat: 'Credential Harvester', method: 'Subdomain Entropy' },
    { url: 'https://microsoft-office365-reactivate.com/login', domain: 'microsoft-office365-reactivate.com', brand: 'Microsoft Office 365', cat: 'Corporate SSO Mimic', method: 'Visual Mimicry AI' },
    { url: 'https://steam-promo-free-skins.info/auth', domain: 'steam-promo-free-skins.info', brand: 'Steam Gaming', cat: 'Inventory Thief', method: 'Brand Mimicry AI' },
    { url: 'https://apple-id-icloud-recovery.com/sign-in', domain: 'apple-id-icloud-recovery.com', brand: 'Apple iCloud', cat: 'Credential Harvester', method: 'Heuristic CSS Analysis' }
  ];

  const SIM_SAFE_DOMAINS = [
    { url: 'https://www.wikipedia.org/wiki/Phishing', domain: 'wikipedia.org', cat: 'Educational Site', method: 'SSL Trust Registry' },
    { url: 'https://www.youtube.com', domain: 'youtube.com', cat: 'Media Streaming', method: 'SSL Trust Registry' },
    { url: 'https://slack.com/workspace/signin', domain: 'slack.com', cat: 'Communication Portal', method: 'SSL Trust Registry' },
    { url: 'https://stackoverflow.com/questions', domain: 'stackoverflow.com', cat: 'Developer Community', method: 'SSL Trust Registry' },
    { url: 'https://www.nytimes.com', domain: 'nytimes.com', cat: 'News Outlet', method: 'SSL Trust Registry' }
  ];

  // Helper to trigger a live simulation
  const triggerSimulation = (isThreat: boolean) => {
    const list = isThreat ? SIM_THREAT_DOMAINS : SIM_SAFE_DOMAINS;
    const randomPick = list[Math.floor(Math.random() * list.length)];
    const risk = isThreat ? Math.floor(Math.random() * 20) + 80 : Math.floor(Math.random() * 5);
    
    const newScan: ScanItem = {
      id: `scan-${Date.now()}`,
      url: randomPick.url,
      domain: randomPick.domain,
      time: 'Just now',
      isPhishing: isThreat,
      riskScore: risk,
      category: randomPick.cat,
      brand: 'brand' in randomPick ? (randomPick as any).brand : undefined,
      method: randomPick.method
    };

    // Update scan list, keeping timestamps tidy
    setScans(prev => {
      const updated = prev.map(s => {
        if (s.time === 'Just now') return { ...s, time: '1 min ago' };
        if (s.time.includes('min ago')) {
          const mins = parseInt(s.time) + 1;
          return { ...s, time: `${mins} mins ago` };
        }
        return s;
      });
      return [newScan, ...updated.slice(0, 14)]; // cap at 15 items
    });

    // Update statistics
    setStats(prev => {
      const addedScanned = prev.totalScanned + 1;
      const addedSafe = prev.safeSites + (isThreat ? 0 : 1);
      const addedSuspicious = prev.suspiciousSites + (isThreat && risk < 92 ? 1 : 0);
      const addedBlocked = prev.blockedAttempts + (isThreat && risk >= 92 ? 1 : 0);
      
      // Health calculation (drops slightly on active threats blocked)
      const health = Number((100 - (addedSuspicious * 0.15 + addedBlocked * 0.05)).toFixed(1));
      return {
        totalScanned: addedScanned,
        safeSites: addedSafe,
        suspiciousSites: addedSuspicious,
        blockedAttempts: addedBlocked,
        systemHealth: Math.max(75, Math.min(100, health))
      };
    });

    // Update threat chart slightly if it was a threat
    if (isThreat) {
      setHourlyThreats(prev => {
        const next = [...prev];
        next[next.length - 1] += 1;
        return next;
      });
    }

    // Auto inspect the new scan
    setSelectedScan(newScan);
  };

  // Background simulation tick
  useEffect(() => {
    if (!autoSimulate) return;
    const timer = setInterval(() => {
      // 70% chance safe scan, 30% threat
      const isThreat = Math.random() < 0.25;
      triggerSimulation(isThreat);
    }, 9000);

    return () => clearInterval(timer);
  }, [autoSimulate]);

  // Handle custom URL scan submission
  const handleCustomScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputUrl.trim()) return;

    setIsScanningInput(true);
    setScanResult(null);

    // Simulate 1.2s security lookup
    setTimeout(() => {
      const isPhish = 
        inputUrl.toLowerCase().includes('login') && 
        !inputUrl.toLowerCase().includes('google') && 
        !inputUrl.toLowerCase().includes('microsoft') && 
        (inputUrl.toLowerCase().includes('secure') || 
         inputUrl.toLowerCase().includes('verify') || 
         inputUrl.toLowerCase().includes('update') || 
         inputUrl.toLowerCase().includes('free') ||
         inputUrl.toLowerCase().includes('robux') ||
         inputUrl.toLowerCase().includes('.info') ||
         inputUrl.toLowerCase().includes('.net') ||
         inputUrl.toLowerCase().includes('-chase') ||
         inputUrl.toLowerCase().includes('-paypal'));

      const domainName = inputUrl
        .replace(/^(https?:\/\/)?(www\.)?/, '')
        .split('/')[0];

      let brandMatched: string | undefined;
      let scamCategory = 'Secure Web Page';
      let score = 0;
      let methodStr = 'SSL Trust Registry';

      if (isPhish) {
        score = Math.floor(Math.random() * 25) + 75;
        methodStr = 'AI Layout Alignment Classifier';
        if (inputUrl.includes('paypal')) {
          brandMatched = 'PayPal';
          scamCategory = 'Credential Harvester';
        } else if (inputUrl.includes('chase')) {
          brandMatched = 'Chase Bank';
          scamCategory = 'Bank Spoofing Portal';
        } else if (inputUrl.includes('netflix')) {
          brandMatched = 'Netflix';
          scamCategory = 'Billing details phishing';
        } else {
          brandMatched = 'Generic Spoof';
          scamCategory = 'Suspicious credential form';
        }
      } else {
        score = Math.floor(Math.random() * 5);
      }

      const resultItem: ScanItem = {
        id: `scan-custom-${Date.now()}`,
        url: inputUrl.startsWith('http') ? inputUrl : `https://${inputUrl}`,
        domain: domainName || 'custom-lookup.org',
        time: 'Just now',
        isPhishing: isPhish,
        riskScore: score,
        category: scamCategory,
        brand: brandMatched,
        method: methodStr
      };

      setScans(prev => [resultItem, ...prev]);
      setSelectedScan(resultItem);
      setScanResult(resultItem);
      setIsScanningInput(false);
      setInputUrl('');

      // Update counters
      setStats(prev => {
        const addedScanned = prev.totalScanned + 1;
        const addedSafe = prev.safeSites + (isPhish ? 0 : 1);
        const addedSuspicious = prev.suspiciousSites + (isPhish && score < 92 ? 1 : 0);
        const addedBlocked = prev.blockedAttempts + (isPhish && score >= 92 ? 1 : 0);
        return {
          ...prev,
          totalScanned: addedScanned,
          safeSites: addedSafe,
          suspiciousSites: addedSuspicious,
          blockedAttempts: addedBlocked
        };
      });

      if (isPhish) {
        setHourlyThreats(prev => {
          const next = [...prev];
          next[next.length - 1] += 1;
          return next;
        });
      }
    }, 1200);
  };

  // Filtered list
  const filteredScans = scans.filter(item => {
    if (filter === 'blocked') return item.isPhishing;
    if (filter === 'safe') return !item.isPhishing;
    return true;
  });

  // Calculate SVG line points coordinates
  const chartHeight = 120;
  const chartWidth = 500;
  const paddingX = 40;
  const paddingY = 20;

  const maxVal = Math.max(...hourlyThreats, 15);
  const points = hourlyThreats.map((val, idx) => {
    const x = paddingX + (idx * (chartWidth - paddingX * 2)) / (hourlyThreats.length - 1);
    const y = chartHeight - paddingY - (val * (chartHeight - paddingY * 2)) / maxVal;
    return { x, y, value: val };
  });

  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight - paddingY} L ${points[0].x} ${chartHeight - paddingY} Z`;

  return (
    <div className="w-full flex flex-col gap-10" id="live-security-dashboard">
      {/* Dashboard Top Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pb-2 border-b border-white/5">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-wider mb-3">
            <Activity className="w-3.5 h-3.5 animate-pulse text-brand-blue" />
            Live Client telemetry
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight text-white">
            Client Protection Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Real-time status stream of on-device heuristic filters active in browser sessions.
          </p>
        </div>

        {/* Dashboard Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Active Simulation Toggle */}
          <button 
            onClick={() => setAutoSimulate(!autoSimulate)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono border transition-all cursor-pointer ${
              autoSimulate 
                ? 'bg-brand-blue/10 border-brand-blue/30 text-brand-light' 
                : 'bg-slate-900 border-white/5 text-slate-500 hover:text-slate-300'
            }`}
            id="btn-toggle-auto-simulate"
          >
            <div className={`w-2 h-2 rounded-full ${autoSimulate ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
            {autoSimulate ? 'Telemetry Stream: Active' : 'Telemetry Stream: Paused'}
          </button>

          {/* Manual Simulation actions */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-white/5">
            <button
              onClick={() => triggerSimulation(false)}
              className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-colors flex items-center gap-1 cursor-pointer"
              id="btn-trigger-safe-sim"
            >
              <Plus className="w-3 h-3" /> Safe Site
            </button>
            <div className="w-[1px] h-4 bg-white/10" />
            <button
              onClick={() => triggerSimulation(true)}
              className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors flex items-center gap-1 cursor-pointer"
              id="btn-trigger-threat-sim"
            >
              <Plus className="w-3 h-3" /> Threat
            </button>
          </div>
        </div>
      </div>

      {/* 4 Counter Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="dashboard-metric-cards">
        {/* Metric 1: Total Websites Scanned */}
        <div className="glass p-5 rounded-2xl relative overflow-hidden group border-white/5 hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-blue/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">Total Scanned</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
                {stats.totalScanned.toLocaleString()}
              </h3>
              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                <Clock className="w-3 h-3 text-slate-500" />
                Active scan thread online
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-slate-400">
              <Globe className="w-5 h-5 text-brand-blue" />
            </div>
          </div>
        </div>

        {/* Metric 2: Safe Websites */}
        <div className="glass p-5 rounded-2xl relative overflow-hidden group border-white/5 hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">Safe Certified</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-emerald-400 tracking-tight">
                {stats.safeSites.toLocaleString()}
              </h3>
              <p className="text-[10px] text-emerald-400/80 flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-400" />
                100% verified payloads
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Metric 3: Suspicious Websites */}
        <div className="glass p-5 rounded-2xl relative overflow-hidden group border-white/5 hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">Suspicious Sites</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-amber-400 tracking-tight">
                {stats.suspiciousSites.toLocaleString()}
              </h3>
              <p className="text-[10px] text-amber-400/80 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3 text-amber-400" />
                Isolated in sandbox
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <Activity className="w-5 h-5 text-amber-400" />
            </div>
          </div>
        </div>

        {/* Metric 4: Blocked Phishing Attempts */}
        <div className="glass p-5 rounded-2xl relative overflow-hidden group border-white/5 hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-start justify-between">
            <div className="space-y-1 relative z-10">
              <span className="text-[11px] font-mono font-bold text-slate-500 uppercase tracking-widest">Blocked Attacks</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-red-400 tracking-tight">
                {stats.blockedAttempts.toLocaleString()}
              </h3>
              <p className="text-[10px] text-red-400/80 flex items-center gap-1">
                <Lock className="w-3 h-3 text-red-400" />
                Forms locked securely
              </p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-red-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Charts & Sandbox Lookups + Right Info Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column (8 cols): Charts & Scan Input & Feed Table */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Custom scan URL tool block inside dashboard */}
          <div className="glass p-5 rounded-2xl relative overflow-hidden border-white/5">
            <h4 className="font-display font-bold text-sm text-white mb-3 flex items-center gap-2">
              <Search className="w-4 h-4 text-brand-light" />
              On-Demand Local URL Metadata Inspector
            </h4>
            <form onSubmit={handleCustomScan} className="flex gap-2">
              <input
                type="text"
                value={inputUrl}
                onChange={(e) => setInputUrl(e.target.value)}
                placeholder="Paste any link to analyze (e.g. netflix-renew-login.net)"
                className="flex-1 bg-slate-950 border border-white/5 rounded-xl px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-blue/65 font-mono"
                id="dashboard-custom-scan-input"
              />
              <button
                type="submit"
                disabled={isScanningInput}
                className="px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-dark text-white text-xs font-bold font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-55"
                id="dashboard-custom-scan-btn"
              >
                {isScanningInput ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Shield className="w-3.5 h-3.5" />
                    Inspect Link
                  </>
                )}
              </button>
            </form>

            {scanResult && (
              <motion.div 
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-4 p-3.5 rounded-xl border text-xs font-mono flex flex-col gap-2 ${
                  scanResult.isPhishing 
                    ? 'bg-red-500/10 border-red-500/20 text-red-300' 
                    : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-bold">
                    {scanResult.isPhishing ? <ShieldAlert className="w-4 h-4 text-red-400" /> : <ShieldCheck className="w-4 h-4 text-emerald-400" />}
                    <span>{scanResult.isPhishing ? 'THREAT DETECTED' : 'SECURE WEBSITE'}</span>
                  </div>
                  <span className="text-[10px] text-slate-500">Risk Confidence: {scanResult.riskScore}%</span>
                </div>
                <div className="h-[1px] w-full bg-white/5" />
                <div className="flex flex-col gap-1 text-[11px]">
                  <div><span className="text-slate-500">Domain Checked:</span> <span className="text-white">{scanResult.domain}</span></div>
                  <div><span className="text-slate-500">Classification:</span> <span className="text-slate-200">{scanResult.category}</span></div>
                  <div><span className="text-slate-500">Active Block Engine:</span> <span className="text-slate-200">{scanResult.method}</span></div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Interactive Blocked Threat Level Line Chart */}
          <div className="glass p-5 rounded-2xl relative overflow-hidden border-white/5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="font-display font-bold text-sm text-white">Blocked Attacks Timeline</h4>
                <p className="text-[11px] text-slate-400">Threat spikes isolated over the last 24-hour cycle.</p>
              </div>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-white/5 font-mono text-[9px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-brand-blue" />
                <span>Blocked Vectors</span>
              </div>
            </div>

            {/* SVG Line Chart */}
            <div className="relative w-full overflow-x-auto" id="threat-chart-wrapper">
              <svg 
                viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                className="w-full min-w-[450px] overflow-visible"
              >
                <defs>
                  {/* Glowing line shadow filter */}
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                  {/* Fill Gradient */}
                  <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Grid horizontal guidelines */}
                {[0, 1, 2, 3].map((gLine) => {
                  const yVal = paddingY + (gLine * (chartHeight - paddingY * 2)) / 3;
                  return (
                    <line 
                      key={gLine}
                      x1={paddingX}
                      y1={yVal}
                      x2={chartWidth - paddingX}
                      y2={yVal}
                      stroke="rgba(255,255,255,0.03)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Area under the line */}
                <path d={areaPath} fill="url(#chartFill)" />

                {/* Line Path */}
                <path 
                  d={linePath} 
                  fill="none" 
                  stroke="#38bdf8" 
                  strokeWidth="2.5" 
                  filter="url(#glow)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Interactive Points / Hover Zones */}
                {points.map((p, idx) => (
                  <g key={idx}>
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r={hoveredChartIdx === idx ? "5" : "3.5"}
                      className="fill-slate-950 stroke-brand-blue stroke-2 transition-all duration-200"
                    />
                    {/* Hover zone trigger circle */}
                    <circle 
                      cx={p.x} 
                      cy={p.y} 
                      r="15" 
                      fill="transparent"
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredChartIdx(idx)}
                      onMouseLeave={() => setHoveredChartIdx(null)}
                    />
                  </g>
                ))}

                {/* X Axis Labels */}
                {points.map((p, idx) => (
                  <text 
                    key={idx}
                    x={p.x}
                    y={chartHeight - 4}
                    textAnchor="middle"
                    className="font-mono text-[8px] fill-slate-500"
                  >
                    {timeLabels[idx]}
                  </text>
                ))}
              </svg>

              {/* Chart Tooltip Overlay */}
              {hoveredChartIdx !== null && (
                <div 
                  className="absolute bg-slate-900/90 border border-white/10 rounded px-2 py-1 text-[9px] font-mono text-white pointer-events-none shadow-lg"
                  style={{
                    left: `${(points[hoveredChartIdx].x / chartWidth) * 100}%`,
                    top: `${(points[hoveredChartIdx].y / chartHeight) * 100 - 35}%`,
                    transform: 'translateX(-50%)'
                  }}
                >
                  <span className="text-brand-light font-bold">{points[hoveredChartIdx].value}</span> blocked attacks
                </div>
              )}
            </div>
          </div>

          {/* Scanned Feed List Container */}
          <div className="glass p-5 rounded-2xl border-white/5 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h4 className="font-display font-bold text-sm text-white">Live URL Scanning Feed</h4>
                <p className="text-[11px] text-slate-400">Scans triggered by active web navigation events.</p>
              </div>

              {/* Feed Filters */}
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-white/5 w-fit">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    filter === 'all' ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  id="filter-btn-all"
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('blocked')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    filter === 'blocked' ? 'bg-red-500/10 text-red-400 border border-red-500/10' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  id="filter-btn-blocked"
                >
                  Threats
                </button>
                <button
                  onClick={() => setFilter('safe')}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition-all cursor-pointer ${
                    filter === 'safe' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  id="filter-btn-safe"
                >
                  Safe
                </button>
              </div>
            </div>

            {/* List block */}
            <div className="w-full overflow-hidden rounded-xl border border-white/5 divide-y divide-white/5 bg-slate-950/20 max-h-[300px] overflow-y-auto custom-scrollbar">
              <AnimatePresence initial={false}>
                {filteredScans.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 font-mono">
                    No scans registered matching current filter.
                  </div>
                ) : (
                  filteredScans.map((scan) => (
                    <motion.div
                      key={scan.id}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      onClick={() => setSelectedScan(scan)}
                      className={`p-3 flex items-center justify-between gap-4 cursor-pointer transition-all ${
                        selectedScan?.id === scan.id 
                          ? 'bg-brand-blue/5 border-l-2 border-brand-blue' 
                          : 'hover:bg-white/2'
                      }`}
                      id={`feed-row-${scan.id}`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Status bubble */}
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                          scan.isPhishing 
                            ? 'bg-red-500/10 border-red-500/15 text-red-400' 
                            : 'bg-emerald-500/10 border-emerald-500/15 text-emerald-400'
                        }`}>
                          {scan.isPhishing ? <ShieldAlert className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                        </div>

                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="font-mono text-xs text-white truncate max-w-[180px] sm:max-w-[320px]">
                              {scan.domain}
                            </span>
                            {scan.brand && (
                              <span className="text-[8px] uppercase tracking-wider bg-white/5 px-1.5 py-0.5 rounded text-slate-400">
                                {scan.brand}
                              </span>
                            )}
                          </div>
                          <span className="block text-[10px] text-slate-500 font-mono truncate max-w-[200px] sm:max-w-[380px]">
                            {scan.url}
                          </span>
                        </div>
                      </div>

                      {/* Right metadata badge */}
                      <div className="flex items-center gap-3 shrink-0 text-right">
                        <div className="hidden sm:block font-mono text-[10px] text-slate-500">
                          {scan.time}
                        </div>
                        <span className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${
                          scan.isPhishing 
                            ? 'bg-red-500/10 border-red-500/20 text-red-400' 
                            : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        }`}>
                          {scan.isPhishing ? 'Blocked' : 'Verified'}
                        </span>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Detailed Telemetry Gauge & Selected Inspector Panel */}
        <div className="lg:col-span-4 flex flex-col gap-6" id="dashboard-right-panels">
          
          {/* Radial Gauge: System Protection Level */}
          <div className="glass p-5 rounded-2xl relative overflow-hidden border-white/5 flex flex-col items-center justify-center text-center">
            <h4 className="font-display font-bold text-sm text-white self-start mb-4 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Active System Health Index
            </h4>

            {/* Radial SVG Gauge */}
            <div className="relative w-36 h-36 flex items-center justify-center mb-4">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                {/* Background Track */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="rgba(255,255,255,0.03)" 
                  strokeWidth="8" 
                />
                {/* Active Health Meter */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="40" 
                  fill="none" 
                  stroke="url(#gaugeGradient)" 
                  strokeWidth="8" 
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * stats.systemHealth) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                
                <defs>
                  <linearGradient id="gaugeGradient" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Inside score text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display font-black text-3xl text-white tracking-tight leading-none">
                  {stats.systemHealth}%
                </span>
                <span className="text-[8px] uppercase tracking-widest font-mono text-slate-500 mt-1">
                  Optimal
                </span>
              </div>
            </div>

            <div className="space-y-1">
              <h5 className="text-xs font-bold text-slate-200">Protected Navigation Active</h5>
              <p className="text-[10px] text-slate-400 leading-relaxed max-w-[220px]">
                Heuristics algorithms running with zero critical bypass overrides detected.
              </p>
            </div>
          </div>

          {/* Inspect Details Drawer Panel */}
          <div className="glass p-5 rounded-2xl border-white/5 flex-1 flex flex-col justify-between min-h-[340px]" id="selected-scan-inspector">
            <div>
              <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                <h4 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                  <Terminal className="w-4.5 h-4.5 text-brand-light" />
                  Telemetry Inspector
                </h4>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">Node ID: F093-X</span>
              </div>

              {selectedScan ? (
                <div className="space-y-4">
                  {/* Selected Domain Card */}
                  <div className="bg-slate-950 p-3 rounded-xl border border-white/5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Target Host</span>
                    <span className="font-mono text-xs text-brand-light font-bold block truncate">
                      {selectedScan.domain}
                    </span>
                    <span className="font-mono text-[9px] text-slate-500 block truncate mt-1">
                      {selectedScan.url}
                    </span>
                  </div>

                  {/* Diagnostic stats */}
                  <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
                    <div className="bg-white/2 p-2 rounded-lg border border-white/5">
                      <span className="text-slate-500 block">Risk Score</span>
                      <span className={`font-bold text-xs ${selectedScan.isPhishing ? 'text-red-400' : 'text-emerald-400'}`}>
                        {selectedScan.riskScore}% Match
                      </span>
                    </div>

                    <div className="bg-white/2 p-2 rounded-lg border border-white/5">
                      <span className="text-slate-500 block">Scanned By</span>
                      <span className="font-bold text-slate-300 text-[9px] block truncate">
                        {selectedScan.method}
                      </span>
                    </div>
                  </div>

                  {/* In-depth parameters lists */}
                  <div className="space-y-2 pt-2">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block">Signature Checklist</span>
                    
                    <div className="space-y-1.5">
                      {/* SSL status check */}
                      <div className="flex items-center justify-between text-[10px] font-mono p-1.5 bg-slate-950/40 rounded border border-white/5">
                        <span className="text-slate-400">SSL Certificate Issuer</span>
                        <span className={selectedScan.isPhishing ? 'text-red-400' : 'text-emerald-400'}>
                          {selectedScan.isPhishing ? 'High-Risk Let\'s Encrypt' : 'Verified Digicert EV'}
                        </span>
                      </div>

                      {/* Domain entropy */}
                      <div className="flex items-center justify-between text-[10px] font-mono p-1.5 bg-slate-950/40 rounded border border-white/5">
                        <span className="text-slate-400">Domain Entropy Score</span>
                        <span className={selectedScan.isPhishing && selectedScan.riskScore > 90 ? 'text-red-400' : 'text-slate-300'}>
                          {selectedScan.isPhishing ? 'High (8.24)' : 'Low (3.11)'}
                        </span>
                      </div>

                      {/* Brand classification index */}
                      <div className="flex items-center justify-between text-[10px] font-mono p-1.5 bg-slate-950/40 rounded border border-white/5">
                        <span className="text-slate-400">Layout Similarity</span>
                        <span className={selectedScan.isPhishing ? 'text-red-400 font-bold' : 'text-emerald-400'}>
                          {selectedScan.isPhishing ? '98.5% Spoof Match' : '0% Mimicry Match'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-500 font-mono">
                  Select a live scanned node to query its threat parameters.
                </div>
              )}
            </div>

            {/* Quarantine/Bypass control */}
            {selectedScan && selectedScan.isPhishing && (
              <div className="mt-5 pt-3 border-t border-white/5 space-y-2">
                <div className="p-2.5 rounded-xl bg-red-500/10 border border-red-500/25 flex items-start gap-2 text-[10px] text-red-300">
                  <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Quarantine Action Enforced</span>
                    <span>Keyboard keys & credit card autofill inputs locked automatically for safety.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
