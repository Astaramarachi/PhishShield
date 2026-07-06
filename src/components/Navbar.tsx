import React, { useState, useEffect } from 'react';
import { Shield, Menu, X, ArrowRight, Chrome } from 'lucide-react';

interface NavbarProps {
  onOpenDownload: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function Navbar({ onOpenDownload, onScrollToSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Track window scroll for sticky navbar shadow & style transition
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Standardized 6 links requested by the user
  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'Features', id: 'features' },
    { name: 'How It Works', id: 'how-it-works' },
    { name: 'Documentation', id: 'awareness' },
    { name: 'FAQ', id: 'faq' },
    { name: 'Contact', id: 'saas-footer' }
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onScrollToSection(id);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-navy-950/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/20' 
          : 'bg-navy-950/80 backdrop-blur-md border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 w-full">
          
          {/* Logo - Aligned on the left */}
          <div 
            className="flex items-center space-x-2 cursor-pointer group flex-shrink-0"
            onClick={() => onScrollToSection('hero')}
            id="nav-logo"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-light shadow-lg shadow-brand-blue/30 group-hover:scale-105 transition-transform duration-300">
              <Shield className="w-6 h-6 text-white" />
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand-blue to-brand-light rounded-xl blur-sm opacity-30 group-hover:opacity-75 transition-opacity duration-300 -z-10" />
            </div>
            <span className="font-display font-bold text-xl sm:text-2xl bg-gradient-to-r from-white via-slate-200 to-brand-light bg-clip-text text-transparent">
              Phish<span className="text-brand-light">Shield</span>
            </span>
          </div>

          {/* Desktop Navigation - Centered & evenly spaced with increased logo/button gaps */}
          <div className="hidden lg:flex flex-1 justify-center items-center space-x-6 xl:space-x-8 px-8 xl:px-16">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200 relative group py-2 whitespace-nowrap cursor-pointer"
                id={`nav-link-${link.id}`}
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-light transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Download CTA (Desktop) - Aligned to the far right */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <button
              onClick={onOpenDownload}
              className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-white rounded-xl group bg-gradient-to-br from-brand-blue to-cyan-500 hover:from-brand-blue hover:to-cyan-500 hover:text-white focus:ring-2 focus:outline-none focus:ring-brand-blue/50 cursor-pointer shadow-lg shadow-brand-blue/20 hover:shadow-brand-blue/40 transition-shadow duration-300"
              id="nav-download-cta"
            >
              <span className="relative px-4 py-2 transition-all ease-in duration-75 bg-navy-950 rounded-xl group-hover:bg-opacity-0 flex items-center gap-1.5 font-semibold">
                <Chrome className="w-4 h-4 text-brand-light group-hover:text-white" />
                Add to Browser
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none transition-colors cursor-pointer"
              aria-expanded="false"
              id="mobile-menu-toggle"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div 
        className={`lg:hidden absolute top-16 left-0 right-0 bg-navy-950/95 backdrop-blur-lg border-b border-white/10 transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'opacity-100 scale-y-100 max-h-screen' : 'opacity-0 scale-y-0 max-h-0 overflow-hidden'
        }`}
        id="mobile-menu"
      >
        <div className="px-4 pt-2 pb-6 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
              id={`mobile-nav-link-${link.id}`}
            >
              {link.name}
            </button>
          ))}
          <div className="pt-4 px-4">
            <button
              onClick={() => {
                setIsOpen(false);
                onOpenDownload();
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-cyan-500 text-white font-semibold shadow-lg shadow-brand-blue/20 hover:from-brand-dark hover:to-cyan-600 transition-all cursor-pointer"
              id="mobile-nav-download"
            >
              <Chrome className="w-5 h-5" />
              Download Extension
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
