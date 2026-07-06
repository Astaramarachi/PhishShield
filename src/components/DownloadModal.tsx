import React, { useState, useEffect } from 'react';
import { 
  X, Chrome, ShieldCheck, Download, Check, AlertCircle, Loader2,
  ExternalLink, Sparkles, LayoutGrid, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialBrowser?: 'chrome' | 'firefox' | 'safari' | 'edge';
}

export default function DownloadModal({ isOpen, onClose, initialBrowser }: DownloadModalProps) {
  const [selectedBrowser, setSelectedBrowser] = useState<'chrome' | 'firefox' | 'safari' | 'edge'>('chrome');
  const [installState, setInstallState] = useState<'idle' | 'checking' | 'completed'>('idle');

  const browsers = [
    { id: 'chrome' as const, name: 'Chrome', icon: Chrome, rating: '4.9/5 stars', downloads: '100,000+ active users' },
    { id: 'firefox' as const, name: 'Firefox', icon: LayoutGrid, rating: '4.8/5 stars', downloads: '35,000+ users' },
    { id: 'safari' as const, name: 'Safari', icon: ShieldCheck, rating: '4.9/5 stars', downloads: '60,000+ users' },
    { id: 'edge' as const, name: 'MS Edge', icon: LayoutGrid, rating: '4.7/5 stars', downloads: '20,000+ users' }
  ];

  const handleInstallClick = () => {
    setInstallState('checking');
    setTimeout(() => {
      setInstallState('completed');
    }, 2800);
  };

  const handleReset = () => {
    setInstallState('idle');
  };

  // Synchronize initial browser and reset state on modal open
  useEffect(() => {
    if (isOpen) {
      if (initialBrowser) {
        setSelectedBrowser(initialBrowser);
      }
      setInstallState('idle');
    }
  }, [isOpen, initialBrowser]);

  // Prevent scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Dark backdrop overlay */}
      <div 
        className="absolute inset-0 bg-navy-950/80 backdrop-blur-md" 
        onClick={onClose} 
        id="download-modal-backdrop"
      />

      {/* Main Glass Modal */}
      <div 
        className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900 overflow-hidden shadow-2xl flex flex-col z-10 max-h-[90vh]"
        id="download-modal-window"
      >
        {/* Top Header */}
        <div className="bg-navy-950/85 px-6 py-4.5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-brand-blue/20 flex items-center justify-center border border-brand-blue/30">
              <Download className="w-4 h-4 text-brand-light" />
            </div>
            <div>
              <h3 className="font-display font-bold text-base text-white tracking-tight">Install PhishShield Extension</h3>
              <p className="text-[10px] text-slate-500 font-mono">Platform Integration Guide</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
            id="download-close-btn"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {installState === 'idle' && (
            <div className="space-y-6">
              {/* Instructions */}
              <div className="text-center">
                <p className="text-sm text-slate-300 leading-relaxed">
                  Protect your browsing instantly. PhishShield runs natively on all major desktop browsers with single-click installation.
                </p>
              </div>

              {/* Browser Select Grid */}
              <div className="grid grid-cols-2 gap-3">
                {browsers.map((browser) => {
                  const Icon = browser.icon;
                  const isSelected = selectedBrowser === browser.id;
                  return (
                    <button
                      key={browser.id}
                      onClick={() => setSelectedBrowser(browser.id)}
                      className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-28 relative group ${
                        isSelected
                          ? 'bg-brand-blue/10 border-brand-blue/40 text-white shadow-md shadow-brand-blue/5'
                          : 'bg-slate-950/40 border-white/5 hover:border-white/10 hover:bg-slate-950/80 text-slate-400'
                      }`}
                      id={`browser-option-${browser.id}`}
                    >
                      {/* Selection bullet */}
                      {isSelected && (
                        <span className="absolute top-3 right-3 w-4 h-4 rounded-full bg-brand-blue flex items-center justify-center text-[9px] text-white font-bold">
                          ✓
                        </span>
                      )}

                      <Icon className={`w-7 h-7 ${isSelected ? 'text-brand-light' : 'text-slate-500'}`} />
                      
                      <div className="mt-2 min-w-0">
                        <strong className="block text-xs text-white truncate">{browser.name} Store</strong>
                        <span className="text-[9px] text-slate-500 block truncate mt-0.5">{browser.rating} • {browser.downloads}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Install Action Banner */}
              <div className="pt-2">
                <button
                  onClick={handleInstallClick}
                  className="w-full py-3.5 bg-gradient-to-r from-brand-blue to-cyan-500 hover:from-brand-dark hover:to-cyan-600 text-white font-bold text-sm tracking-wider uppercase rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/25 hover:shadow-brand-blue/45"
                  id="install-download-btn"
                >
                  <Download className="w-4.5 h-4.5" />
                  Add to {browsers.find(b => b.id === selectedBrowser)?.name} Extension Hub
                </button>
              </div>

              <p className="text-[10px] text-center text-slate-500 font-mono">
                *Requires no system administrative access or file extraction. Standard manifest v3 APIs.
              </p>
            </div>
          )}

          {installState === 'checking' && (
            <div className="py-8 text-center flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-10 h-10 text-brand-light animate-spin" />
              <div>
                <h4 className="text-sm font-semibold text-white">Configuring Sandbox Extensions...</h4>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto mt-1 font-mono">
                  Checking browser configuration profile, establishing key registries, and syncing initial threat datasets.
                </p>
              </div>
            </div>
          )}

          {installState === 'completed' && (
            <div className="space-y-6 text-center flex flex-col items-center justify-center py-4">
              <div className="w-14 h-14 rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Check className="w-7 h-7" />
              </div>
              
              <div>
                <h4 className="text-lg font-display font-extrabold text-white tracking-tight">
                  PhishShield Installed Successfully!
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto mt-1">
                  The extension has been successfully integrated into your mock environment. Head over to the **Live Simulator** in the hero section to see real-time phishing intercept blocks in action!
                </p>
              </div>

              <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 text-left w-full max-w-sm flex items-start gap-2 text-[10px] font-mono text-slate-400">
                <Info className="w-4.5 h-4.5 text-brand-light shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <strong className="text-slate-200 block font-sans">First-run guide:</strong>
                  <span>1. Pin PhishShield on your toolbar.</span>
                  <span>2. Look for the blue shield indicator.</span>
                  <span>3. Safe browsing is fully active!</span>
                </div>
              </div>

              <div className="flex gap-2 w-full max-w-sm mt-2">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 bg-brand-blue hover:bg-brand-dark text-white rounded-xl text-xs font-semibold cursor-pointer transition-colors"
                >
                  Dismiss Installer
                </button>
                <button
                  onClick={handleReset}
                  className="py-2.5 px-4 bg-white/5 hover:bg-white/10 border border-white/5 text-slate-400 hover:text-white rounded-xl text-xs transition-colors cursor-pointer"
                >
                  Reset Demo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
