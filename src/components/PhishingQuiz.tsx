import React, { useState } from 'react';
import { QUIZ_QUESTIONS } from '../data';
import { 
  AlertTriangle, CheckCircle2, ShieldQuestion, HelpCircle, ArrowRight,
  Info, Sparkles, RefreshCw, Eye, MousePointerClick
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function PhishingQuiz() {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [hoveringLink, setHoveringLink] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];

  const handleAnswerSelect = (answer: boolean) => {
    if (isSubmitted) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    const correct = selectedAnswer === currentQuestion.isPhishing;
    if (correct) {
      setScore(prev => prev + 1);
    }
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
      setHoveringLink(false);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setShowResult(false);
    setHoveringLink(false);
  };

  return (
    <div className="w-full flex flex-col gap-8" id="phishing-quiz-container">
      {/* Quiz Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs font-semibold text-amber-400 uppercase tracking-widest mb-4">
          <ShieldQuestion className="w-3.5 h-3.5" />
          Interactive Security Quiz
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Can You Spot the Phish?
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          Phishers are getting incredibly smart, but they always leave tiny indicators. Test your skills against 3 realistic security scenarios. Hover over hyperlinks to inspect destination URLs!
        </p>
      </div>

      {/* Main Quiz Area */}
      <div className="max-w-4xl mx-auto w-full">
        {!showResult ? (
          <div className="w-full glass rounded-3xl overflow-hidden border-white/10 flex flex-col md:flex-row shadow-2xl min-h-[440px]" id="quiz-question-card">
            {/* Left Hand: Email UI simulation (md:w-7/12) */}
            <div className="md:w-7/12 p-5 sm:p-6 bg-slate-950/80 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
              <div>
                {/* Email Header Panel */}
                <div className="flex items-center justify-between pb-3.5 border-b border-white/15">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500">
                    Scenario {currentIdx + 1} of {QUIZ_QUESTIONS.length}
                  </span>
                </div>

                {/* Scenario details */}
                <div className="py-3 text-[11px] text-brand-light font-medium bg-brand-blue/5 px-3 rounded-lg border border-brand-blue/10 mt-3 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{currentQuestion.scenario}</span>
                </div>

                {/* Mailbox View */}
                <div className="mt-4 space-y-3.5">
                  {/* Sender */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 text-xs border-b border-white/5 pb-2">
                    <span className="text-slate-500 w-16 shrink-0 font-medium">From:</span>
                    <span className="text-slate-200 font-mono text-[11px] truncate bg-white/5 px-2 py-0.5 rounded">
                      {currentQuestion.sender}
                    </span>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 text-xs border-b border-white/5 pb-2">
                    <span className="text-slate-500 w-16 shrink-0 font-medium">Subject:</span>
                    <span className="text-slate-300 font-semibold truncate">
                      {currentQuestion.subject}
                    </span>
                  </div>

                  {/* Body text */}
                  <div className="py-2.5 text-xs text-slate-300 leading-relaxed font-sans select-none">
                    <p>{currentQuestion.body}</p>
                    
                    {/* Simulated Hyperlink with active hover tracking */}
                    <div className="mt-5 text-center sm:text-left">
                      <button
                        onMouseEnter={() => setHoveringLink(true)}
                        onMouseLeave={() => setHoveringLink(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-light hover:text-cyan-400 underline decoration-brand-light/40 hover:decoration-cyan-400/80 transition-colors cursor-help bg-brand-blue/10 px-3.5 py-1.5 rounded-lg border border-brand-blue/20"
                        id="quiz-link-btn"
                        onClick={(e) => e.preventDefault()}
                      >
                        <MousePointerClick className="w-3.5 h-3.5 text-brand-light" />
                        {currentQuestion.linkText}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hyperlink hover inspector tooltip (simulating real browser bottom bar status) */}
              <div className="mt-6 pt-3.5 border-t border-white/5">
                <div className="bg-slate-900 rounded-xl p-3 border border-white/5 flex items-center justify-between gap-4">
                  <div className="flex flex-col min-w-0">
                    <span className="text-[9px] text-slate-500 uppercase tracking-wider font-semibold block">
                      Browser URL Inspector Status
                    </span>
                    <span className={`font-mono text-[11px] truncate mt-0.5 ${hoveringLink ? 'text-brand-light' : 'text-slate-500'}`}>
                      {hoveringLink ? currentQuestion.actualUrl : 'Hover over the link above to inspect address...'}
                    </span>
                  </div>
                  <div className={`shrink-0 px-2.5 py-1 rounded text-[10px] font-bold font-mono ${
                    hoveringLink ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {hoveringLink ? 'INSPECTING' : 'READY'}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Hand: Action & Options Panels (md:w-5/12) */}
            <div className="md:w-5/12 p-5 sm:p-6 bg-slate-900/40 flex flex-col justify-between">
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-[10px] text-slate-500 font-mono uppercase tracking-widest block mb-4">
                  Make Your Assessment
                </span>

                <div className="space-y-3">
                  {/* Phishing Option Button */}
                  <button
                    onClick={() => handleAnswerSelect(true)}
                    disabled={isSubmitted}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 group ${
                      selectedAnswer === true
                        ? 'bg-red-500/10 border-red-500/40 text-red-100 shadow-md shadow-red-500/5'
                        : 'bg-slate-900 border-white/5 hover:border-white/10 hover:bg-slate-950 text-slate-300'
                    }`}
                    id="quiz-btn-phish"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      selectedAnswer === true
                        ? 'bg-red-500/20 border-red-500/30'
                        : 'bg-white/5 border-white/5 group-hover:bg-white/10'
                    }`}>
                      <AlertTriangle className={`w-4 h-4 ${selectedAnswer === true ? 'text-red-400' : 'text-slate-400'}`} />
                    </div>
                    <div>
                      <strong className="block text-sm">🚨 Phishing Attack</strong>
                      <span className="text-[10px] text-slate-500">I flag this sender or target URL as suspicious</span>
                    </div>
                  </button>

                  {/* Secure Option Button */}
                  <button
                    onClick={() => handleAnswerSelect(false)}
                    disabled={isSubmitted}
                    className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 group ${
                      selectedAnswer === false
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100 shadow-md shadow-emerald-500/5'
                        : 'bg-slate-900 border-white/5 hover:border-white/10 hover:bg-slate-950 text-slate-300'
                    }`}
                    id="quiz-btn-safe"
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      selectedAnswer === false
                        ? 'bg-emerald-500/20 border-emerald-500/30'
                        : 'bg-white/5 border-white/5 group-hover:bg-white/10'
                    }`}>
                      <CheckCircle2 className={`w-4 h-4 ${selectedAnswer === false ? 'text-emerald-400' : 'text-slate-400'}`} />
                    </div>
                    <div>
                      <strong className="block text-sm">✅ Verified / Secure</strong>
                      <span className="text-[10px] text-slate-500">I believe this notification is safe & legitimate</span>
                    </div>
                  </button>
                </div>

                {/* Submit button */}
                <div className="mt-5">
                  {!isSubmitted ? (
                    <button
                      onClick={handleSubmit}
                      disabled={selectedAnswer === null}
                      className="w-full py-3 bg-brand-blue hover:bg-brand-dark text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-brand-blue/20"
                      id="quiz-submit-btn"
                    >
                      Submit Evaluation
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="space-y-4">
                      {/* Evaluation Response Alert */}
                      <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                        selectedAnswer === currentQuestion.isPhishing
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                          : 'bg-red-500/10 border-red-500/30 text-red-200'
                      }`}>
                        <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider mb-2 text-[11px]">
                          {selectedAnswer === currentQuestion.isPhishing ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              Correct Answer!
                            </>
                          ) : (
                            <>
                              <AlertTriangle className="w-4 h-4 text-red-400" />
                              Incorrect assessment!
                            </>
                          )}
                        </div>
                        <p className="font-sans text-[11px] text-slate-300">
                          {currentQuestion.explanation}
                        </p>
                      </div>

                      {/* Next button */}
                      <button
                        onClick={handleNext}
                        className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5 border border-white/5"
                        id="quiz-next-btn"
                      >
                        {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Next Scenario' : 'View Final Score'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Progress and indicators */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-500 font-mono mt-5">
                <span>Score: {score} Correct</span>
                <span>Accuracy: {Math.round((score / QUIZ_QUESTIONS.length) * 100) || 0}%</span>
              </div>
            </div>
          </div>
        ) : (
          /* RESULT DISPLAY SCREEN */
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full glass rounded-3xl p-6 sm:p-10 text-center max-w-xl mx-auto border-white/10 flex flex-col items-center justify-center shadow-2xl"
            id="quiz-result-card"
          >
            <div className="relative mb-5 flex items-center justify-center">
              <div className="absolute -inset-2 bg-brand-blue/25 rounded-full blur-xl" />
              <div className="relative w-16 h-16 rounded-2xl bg-brand-blue/10 border-2 border-brand-blue/40 flex items-center justify-center text-brand-light">
                <Sparkles className="w-8 h-8 text-brand-light" />
              </div>
            </div>

            <h3 className="font-display text-2xl font-black text-white tracking-tight mb-2">
              Quiz Completed!
            </h3>
            <p className="text-sm text-slate-400 leading-relaxed mb-6">
              You correctly evaluated **{score} out of {QUIZ_QUESTIONS.length}** phishing threats. Let's see your results:
            </p>

            {/* Performance status box */}
            <div className="w-full bg-slate-950/80 rounded-2xl border border-white/5 p-5 mb-8 text-left">
              <div className="flex justify-between items-center pb-3 border-b border-white/5 mb-3">
                <span className="text-xs text-slate-500 uppercase font-semibold tracking-wider">Evaluation Grade:</span>
                <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                  score === QUIZ_QUESTIONS.length ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/20' :
                  score >= 1 ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/20' :
                  'bg-red-500/20 text-red-400 border border-red-500/20'
                }`}>
                  {score === QUIZ_QUESTIONS.length ? 'CYBER SECURITY GURU' : 'AWARENESS INTERMEDIATE'}
                </span>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                {score === QUIZ_QUESTIONS.length 
                  ? "Flawless evaluation! You spotted all subtle domain anomalies. However, attackers invent hundreds of stealth domains daily. Let PhishShield be your second line of automated defense."
                  : "You fell for one or more sophisticated lures. This is exactly how breaches happen. PhishShield automatically monitors underlying SSL hashes and locks form keyboards so you never leak data, even on off days."}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 w-full">
              <button
                onClick={handleRestart}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs tracking-wider uppercase rounded-xl transition-all border border-white/5 cursor-pointer flex items-center justify-center gap-1.5"
                id="quiz-btn-restart"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Quiz
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
