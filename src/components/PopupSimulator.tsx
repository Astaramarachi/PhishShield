import React, { useState } from 'react';
import { 
  ShieldCheck, ShieldAlert, ToggleLeft, ToggleRight, Sliders, PlayCircle, Settings,
  Database, RefreshCw, HelpCircle, HardDrive, Info, CheckCircle, Flame
} from 'lucide-react';
import { motion } from 'motion/react';

export default function PopupSimulator() {
  const [heuristics, setHeuristics] = useState(true);
  const [sslVerify, setSslVerify] = useState(true);
  const [autoblock, setAutoblock] = useState(true);
  const [dbSync, setDbSync] = useState(true);
  const [blockedCount, setBlockedCount] = useState(38);

  const handleToggleBlock = () => {
    setBlockedCount(prev => prev + 1);
  };

  return (
    <div className="w-full flex flex-col gap-8" id="popup-simulator-container">
      {/* Intro section */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs font-semibold text-indigo-400 uppercase tracking-widest mb-4">
          <Sliders className="w-3.5 h-3.5" />
          Extension Controls Preview
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Full Controls at Your Fingertips
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          PhishShield is designed to be unobtrusive and highly customizable. Click on the live interactive toggle controls below to preview how our lightweight extension popup controls function directly inside your browser.
        </p>
      </div>

      {/* Extension Panel Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">
        {/* Left explanation notes (lg:col-span-6) */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white tracking-tight">
            Minimal Impact, Maximum Protection
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Our background script is engineered to run in isolated extension threads, using zero extra system RAM. Toggle specific engines based on your workflow.
          </p>

          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-center shrink-0 mt-0.5">
                <Database className="w-4 h-4 text-brand-light" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Continuous Database Sync</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                  The extension updates threat lists in the background, consuming less than 1KB of network bandwidth per sync.
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <RefreshCw className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Local Heuristic Cache</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                  Saves frequent domains locally, ensuring zero performance drops during standard browsing sessions.
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
                <Sliders className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Granular Setting Profiles</h4>
                <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                  Fine-tune heuristic sensitivity flags depending on whether you are working, shopping, or managing servers.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Simulated Chrome Extension popup card (lg:col-span-6) */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-[340px] rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-slate-900 flex flex-col font-sans" id="extension-popup-window">
            {/* Header */}
            <div className="bg-gradient-to-r from-brand-blue via-brand-blue to-indigo-600 px-4 py-3.5 text-white flex items-center justify-between shadow">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-white/15 flex items-center justify-center border border-white/10">
                  <ShieldCheck className="w-4.5 h-4.5 text-white" />
                </div>
                <div>
                  <span className="font-display font-bold text-sm tracking-tight block">PhishShield</span>
                  <span className="text-[10px] text-white/70 block font-mono">v4.2.1 Stable</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-white/80">
                <button className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer">
                  <Settings className="w-3.5 h-3.5" />
                </button>
                <button className="p-1 rounded hover:bg-white/10 transition-colors cursor-pointer">
                  <HelpCircle className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Popup content */}
            <div className="p-4 flex-1 flex flex-col gap-4 bg-slate-950">
              {/* Active state indicator */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs text-slate-300 font-semibold font-sans">Protection Shield Active</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  SECURED
                </span>
              </div>

              {/* Statistics counter */}
              <div className="grid grid-cols-2 gap-2">
                <div className="p-2.5 bg-slate-900/40 rounded-xl border border-white/5 flex flex-col items-center text-center">
                  <span className="text-[10px] text-slate-500 font-mono">BLOCKED THREATS</span>
                  <span className="font-display font-black text-lg text-red-400 mt-0.5">{blockedCount}</span>
                </div>
                <div className="p-2.5 bg-slate-900/40 rounded-xl border border-white/5 flex flex-col items-center text-center">
                  <span className="text-[10px] text-slate-500 font-mono">SYNC STATUS</span>
                  <span className="font-display font-black text-xs text-brand-light mt-1 flex items-center gap-1">
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    SYNCED
                  </span>
                </div>
              </div>

              {/* Controls toggle stack */}
              <div className="space-y-2 text-xs">
                {/* Heuristic Toggle */}
                <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-200">Heuristic Analysis</span>
                    <span className="text-[10px] text-slate-500">Local visual assessment models</span>
                  </div>
                  <button 
                    onClick={() => setHeuristics(!heuristics)} 
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id="toggle-heuristics"
                  >
                    {heuristics ? (
                      <ToggleRight className="w-7 h-7 text-brand-light" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-600" />
                    )}
                  </button>
                </div>

                {/* SSL verify Toggle */}
                <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-200">EV Certificate Matching</span>
                    <span className="text-[10px] text-slate-500">Validates physical company registry</span>
                  </div>
                  <button 
                    onClick={() => setSslVerify(!sslVerify)} 
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id="toggle-ssl"
                  >
                    {sslVerify ? (
                      <ToggleRight className="w-7 h-7 text-brand-light" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-600" />
                    )}
                  </button>
                </div>

                {/* Phishing Autoblock toggle */}
                <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-200">Auto-Block Page</span>
                    <span className="text-[10px] text-slate-500">Inject warning blocks instantly</span>
                  </div>
                  <button 
                    onClick={() => setAutoblock(!autoblock)} 
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id="toggle-autoblock"
                  >
                    {autoblock ? (
                      <ToggleRight className="w-7 h-7 text-brand-light" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-600" />
                    )}
                  </button>
                </div>

                {/* Db Sync toggle */}
                <div className="flex items-center justify-between p-2.5 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-semibold text-slate-200">Global Threat Sync</span>
                    <span className="text-[10px] text-slate-500">Continuous cloud updates</span>
                  </div>
                  <button 
                    onClick={() => setDbSync(!dbSync)} 
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer"
                    id="toggle-dbsync"
                  >
                    {dbSync ? (
                      <ToggleRight className="w-7 h-7 text-brand-light" />
                    ) : (
                      <ToggleLeft className="w-7 h-7 text-slate-600" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action trigger simulation */}
              <div className="pt-2 border-t border-white/5 text-center">
                <button
                  onClick={handleToggleBlock}
                  className="w-full py-2 bg-gradient-to-r from-red-500/20 to-pink-500/10 hover:from-red-500/30 text-[10px] text-red-300 font-bold tracking-wider uppercase border border-red-500/20 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  id="simulate-block-btn"
                >
                  <Flame className="w-3.5 h-3.5 animate-pulse text-red-400" />
                  Simulate Background Attack Block
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-slate-900 border-t border-white/5 py-2 px-4 flex items-center justify-between text-[10px] text-slate-500">
              <div className="flex items-center gap-1">
                <HardDrive className="w-3 h-3" />
                <span>Memory usage: 8.4 MB</span>
              </div>
              <span className="hover:text-slate-300 cursor-pointer flex items-center gap-0.5">
                Detailed Log <Info className="w-2.5 h-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
