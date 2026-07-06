import React, { useState } from 'react';
import { FAQS } from '../data';
import { HelpCircle, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="w-full flex flex-col gap-8" id="faq-section-container">
      {/* FAQ Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-xs font-semibold text-brand-light uppercase tracking-widest mb-4">
          <MessageSquare className="w-3.5 h-3.5" />
          Got Questions?
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Frequently Answered Inquiries
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Learn more about how PhishShield protects your digital identity, preserves hardware performance, and secures private information securely.
        </p>
      </div>

      {/* Accordion Stack */}
      <div className="max-w-3xl mx-auto w-full space-y-3.5 mt-4">
        {FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen 
                  ? 'bg-slate-900 border-white/10 shadow-lg shadow-brand-blue/5' 
                  : 'bg-slate-900/35 border-white/5 hover:border-white/10 hover:bg-slate-900/60'
              }`}
              id={`faq-item-${idx}`}
            >
              {/* Accordion Trigger Header */}
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 cursor-pointer"
                id={`faq-btn-${idx}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border transition-all ${
                    isOpen ? 'bg-brand-blue/10 border-brand-blue/20 text-brand-light' : 'bg-white/5 border-white/5 text-slate-500'
                  }`}>
                    <HelpCircle className="w-4.5 h-4.5" />
                  </div>
                  <span className="font-display font-bold text-sm sm:text-base text-slate-200 group-hover:text-white transition-colors">
                    {faq.question}
                  </span>
                </div>
                
                {/* Arrow toggle */}
                <div className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-light' : ''}`}>
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Accordion Body content with slide animations */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 sm:px-6 pb-5 pt-1 border-t border-white/5">
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
