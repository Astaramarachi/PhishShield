import React, { useState } from 'react';
import { 
  BookOpen, Search, Filter, Clock, Calendar, ArrowRight, X, Shield, 
  ChevronRight, Award, AlertCircle, HelpCircle, CheckCircle, Info, Lock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Article {
  id: string;
  title: string;
  category: 'basics' | 'techniques' | 'prevention' | 'passwords';
  categoryLabel: string;
  summary: string;
  readTime: string;
  date: string;
  icon: React.ReactNode;
  content: string[];
  tips: string[];
}

export default function CybersecurityAwareness() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'basics' | 'techniques' | 'prevention' | 'passwords'>('all');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  // Core articles required by the user
  const articles: Article[] = [
    {
      id: 'art-1',
      title: 'What is Phishing?',
      category: 'basics',
      categoryLabel: 'Security Basics',
      summary: 'An introductory guide explaining what phishing is, how threat actors try to deceive you, and why it remains the number one security threat worldwide.',
      readTime: '4 min read',
      date: 'July 5, 2026',
      icon: <BookOpen className="w-5 h-5 text-blue-400" />,
      content: [
        "Phishing is a type of social engineering attack where criminals masquerade as trusted entities to trick individuals into giving away sensitive information. This can include login credentials, credit card details, social security numbers, or corporate secrets.",
        "Typically conducted via email, SMS (smishing), or phone calls (vishing), phishing relies on psychological triggers like fear, urgency, curiosity, or greed to bypass rational skepticism.",
        "When an victim falls for the bait, they are usually directed to a deceptive, highly accurate clone of a legitimate website. Any credentials typed into these forms are harvested in real-time by malicious servers."
      ],
      tips: [
        "Always inspect the sender's full email address, not just the display name.",
        "Look out for artificial urgency ('Verify your bank details within 24 hours or your account is suspended').",
        "Legitimate institutions will never ask you to send passwords or PINs over email."
      ]
    },
    {
      id: 'art-2',
      title: 'Common Phishing Techniques',
      category: 'techniques',
      categoryLabel: 'Threat Vectors',
      summary: 'Explore the modern deceptive methods used by scammers today, including spear phishing, clone phishing, visual mimicry, and lookalike brand campaigns.',
      readTime: '6 min read',
      date: 'July 3, 2026',
      icon: <Shield className="w-5 h-5 text-red-400" />,
      content: [
        "Phishing has evolved far beyond the classic 'Nigerian Prince' emails. Scammers now use sophisticated technical and psychological tricks to hide their intent.",
        "Spear Phishing: A highly customized attack targeting a specific person or organization. Scammers research the victim on social media to craft highly convincing, personalized messages.",
        "Clone Phishing: Copying an actual, previously delivered email containing an attachment or link, and replacing it with a malicious variant.",
        "Visual Mimicry (AI-powered): Using identical fonts, spacing, logos, and scripts of legitimate platforms (like Google, Netflix, or banks) to build lookalike sign-in screens."
      ],
      tips: [
        "Be extremely cautious of unexpected attachments, especially PDFs or Excel sheets containing macros.",
        "Compare lookalike logos to authentic pages; scammers sometimes use slightly off-color palettes.",
        "Utilize PhishShield's real-time heuristic scanning to automatically spot visual mimicry patterns."
      ]
    },
    {
      id: 'art-3',
      title: 'How to Identify Fake Websites',
      category: 'basics',
      categoryLabel: 'Security Basics',
      summary: 'Learn key indicators to spot lookalike domains and credential harvesters. Understand URL structures, subdomains, and trust certificates.',
      readTime: '5 min read',
      date: 'June 28, 2026',
      icon: <Info className="w-5 h-5 text-amber-400" />,
      content: [
        "Unscrupulous actors can recreate identical copies of popular websites. However, they cannot recreate the exact authentic domain name. This is their weakest point.",
        "Examine the URL closely: Scammers use subdomains (e.g., paypal.com.verify-security.net instead of paypal.com) or typosquatting (e.g., netfIix.com using a capital 'I' instead of an 'l') to fool the human eye.",
        "HTTPS/SSL is no longer a guarantee of safety: Scammers regularly obtain free Let's Encrypt SSL certificates. The padlock icon only means the connection is encrypted, not that the website owner is legitimate."
      ],
      tips: [
        "Always look at the domain name right before the first single slash (/). That is the actual host.",
        "Use bookmarks for all your financial or sensitive web portals instead of search engines or email links.",
        "Pay attention to browser warnings and extension overlays that warn of high entropy or lookalike domains."
      ]
    },
    {
      id: 'art-4',
      title: 'Tips for Safe Online Banking',
      category: 'prevention',
      categoryLabel: 'Defense Tactics',
      summary: 'Practical recommendations to shield your financial accounts from fraudulent activity, unauthorized fund transfers, and mock portals.',
      readTime: '5 min read',
      date: 'June 24, 2026',
      icon: <Lock className="w-5 h-5 text-emerald-400" />,
      content: [
        "Online banking portals are prime targets for credential harvesting attacks. Securing these accounts requires a combination of strong credentials and proactive habits.",
        "Never access financial accounts over public or unencrypted Wi-Fi networks without a high-quality VPN. Hackers can perform middleman attacks to capture packets.",
        "Set up instant transaction notifications via SMS or push alerts. This ensures that any unapproved fund movement is recognized and reported immediately."
      ],
      tips: [
        "Enable Multi-Factor Authentication (MFA) via authenticator apps (like Google Authenticator) instead of SMS.",
        "Periodically check authorized logged-in devices in your bank's security dashboard.",
        "Never bypass red safety warning screens presented by your browser or PhishShield extension."
      ]
    },
    {
      id: 'art-5',
      title: 'Email Scam Prevention',
      category: 'prevention',
      categoryLabel: 'Defense Tactics',
      summary: 'A deep dive into securing your email inbox. Understand security protocols like SPF, DKIM, and DMARC to identify forged emails.',
      readTime: '7 min read',
      date: 'June 19, 2026',
      icon: <CheckCircle className="w-5 h-5 text-indigo-400" />,
      content: [
        "Your email inbox is the digital gateway to almost all your other online accounts. Protecting it is non-negotiable.",
        "E-mail spoofing occurs because the SMTP protocol doesn't natively support sender validation. Attackers can easily spoof 'From' headers to appear as if an email came from a trusted domain.",
        "Modern email providers use authentication records like SPF (Sender Policy Framework), DKIM (DomainKeys Identified Mail), and DMARC to verify that the originating server was authorized to send on behalf of that domain."
      ],
      tips: [
        "If you suspect an email, check the raw header (sometimes called 'Show Original' or 'View Source') and inspect the SPF and DKIM passes.",
        "Be wary of emails stating your package delivery failed or requires a small shipping re-payment fee.",
        "Report all identified phishing emails to your provider to help train global spam and malicious filters."
      ]
    },
    {
      id: 'art-6',
      title: 'Password Security Best Practices',
      category: 'passwords',
      categoryLabel: 'Credentials',
      summary: 'Say goodbye to simple dictionary words. Master the art of high-entropy passwords, password manager integration, and secure password habits.',
      readTime: '4 min read',
      date: 'June 15, 2026',
      icon: <Award className="w-5 h-5 text-cyan-400" />,
      content: [
        "Passwords remain the first line of defense for most digital identities. Despite this, millions of users continue to reuse weak, easily guessable passwords.",
        "A strong password relies on length and high entropy, rather than complex characters that are difficult to remember but easy for computers to brute-force.",
        "A combination of four random, unrelated words (e.g., 'correct-horse-battery-staple') is astronomically harder to crack than a simple word with numbers (e.g., 'P@ssword123')."
      ],
      tips: [
        "Never reuse the same password across multiple platforms. If one site leaks, all your accounts are vulnerable.",
        "Utilize a reliable, encrypted password manager to generate, store, and automatically autofill complex passwords.",
        "Regularly check repositories like 'Have I Been Pwned' to see if any of your email credentials have been leaked in public breaches."
      ]
    }
  ];

  // Latest Security Quick Tips sidebar content
  const quickTips = [
    {
      id: 'qt-1',
      title: 'Look out for DHL/UPS scam sms',
      desc: 'An active wave of smishing claims a package is on hold. They demand a small fee and credit card inputs.',
      date: 'Active Now'
    },
    {
      id: 'qt-2',
      title: 'Corporate SSO Mimicry alerts',
      desc: 'Scammers are mirroring Microsoft Azure and Okta login sheets. Always ensure the domain starts with your company domain.',
      date: 'Active Now'
    },
    {
      id: 'qt-3',
      title: 'Crypto airdrop lookalike schemes',
      desc: 'Spam accounts on social media are promoting fake free token distribution forms. Guard your seed phrases and private keys.',
      date: '2 days ago'
    },
    {
      id: 'qt-4',
      title: 'SSL status is not a trust badge',
      desc: 'Over 88% of verified phishing landing pages now utilize free SSL locks to appear legitimate in the address bar.',
      date: '1 week ago'
    }
  ];

  // Filter and search logic
  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full flex flex-col gap-10" id="saas-blog-section">
      
      {/* SECTION HERO HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          Cybersecurity Academy
        </div>
        <h2 className="font-display font-black text-3xl sm:text-5xl tracking-tight text-white">
          Awareness & Defense Hub
        </h2>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Arm yourself with knowledge. Read through our compiled security briefings, learn modern social engineering red flags, and understand how to navigate the internet safely.
        </p>
      </div>

      {/* FILTER & SEARCH UTILITIES CONTROL BAR */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-950/40 p-4 rounded-2xl border border-white/5">
        
        {/* Category selection */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
              selectedCategory === 'all' 
                ? 'bg-white text-navy-950 font-black' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
            id="blog-filter-all"
          >
            All Briefs
          </button>
          
          <button
            onClick={() => setSelectedCategory('basics')}
            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
              selectedCategory === 'basics' 
                ? 'bg-brand-blue/20 border border-brand-blue/30 text-brand-light' 
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            id="blog-filter-basics"
          >
            Basics
          </button>

          <button
            onClick={() => setSelectedCategory('techniques')}
            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
              selectedCategory === 'techniques' 
                ? 'bg-red-500/10 border border-red-500/20 text-red-400' 
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            id="blog-filter-techniques"
          >
            Techniques
          </button>

          <button
            onClick={() => setSelectedCategory('prevention')}
            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
              selectedCategory === 'prevention' 
                ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' 
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            id="blog-filter-prevention"
          >
            Prevention
          </button>

          <button
            onClick={() => setSelectedCategory('passwords')}
            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono font-bold uppercase transition-all cursor-pointer ${
              selectedCategory === 'passwords' 
                ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-400' 
                : 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
            id="blog-filter-passwords"
          >
            Credentials
          </button>
        </div>

        {/* Input search */}
        <div className="relative w-full md:w-72 shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search security articles..."
            className="w-full bg-slate-950 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-blue/50"
            id="blog-search-input"
          />
        </div>

      </div>

      {/* CORE BLOG GRID SYSTEM (2 columns: main list & right sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ARTICLES STREAM (col-span-8) */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6" id="blog-articles-grid">
          <AnimatePresence mode="popLayout">
            {filteredArticles.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center glass rounded-3xl border-white/5 space-y-3"
              >
                <HelpCircle className="w-10 h-10 text-slate-600 mx-auto" />
                <p className="text-xs sm:text-sm font-mono text-slate-400">No security briefs match your search query.</p>
                <button 
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                  className="text-xs text-brand-light hover:underline font-bold"
                >
                  Clear search parameters
                </button>
              </motion.div>
            ) : (
              filteredArticles.map((art) => (
                <motion.div
                  layout
                  key={art.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedArticle(art)}
                  className="glass rounded-3xl p-5 border-white/5 hover:border-brand-blue/30 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:-translate-y-1 hover:shadow-xl bg-gradient-to-br from-slate-950/20 via-slate-950/40 to-slate-900/10"
                  id={`article-card-${art.id}`}
                >
                  <div className="space-y-4">
                    {/* Header line */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-slate-950/50 border border-white/5 flex items-center justify-center">
                          {art.icon}
                        </div>
                        <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                          art.category === 'techniques' ? 'bg-red-500/10 border-red-500/25 text-red-400' :
                          art.category === 'prevention' ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' :
                          art.category === 'passwords' ? 'bg-cyan-500/10 border-cyan-500/25 text-cyan-400' :
                          'bg-brand-blue/10 border-brand-blue/25 text-brand-light'
                        }`}>
                          {art.categoryLabel}
                        </span>
                      </div>
                      <span className="text-[9px] text-slate-500 font-mono">{art.readTime}</span>
                    </div>

                    {/* Title & summary */}
                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-base text-white group-hover:text-brand-light transition-colors leading-snug">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                        {art.summary}
                      </p>
                    </div>
                  </div>

                  {/* Date & Read button footer */}
                  <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>{art.date}</span>
                    <button className="text-brand-light font-bold group-hover:text-white transition-colors flex items-center gap-1">
                      Read Full Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: QUICK TIPS SIDEBAR (col-span-4) */}
        <div className="lg:col-span-4 space-y-6" id="blog-sidebar">
          
          {/* LATEST SECURITY TIPS CARD */}
          <div className="glass p-5 rounded-3xl border-white/5 relative overflow-hidden bg-gradient-to-br from-slate-950 to-navy-950">
            {/* Ambient visual alert dot */}
            <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
            
            <h4 className="font-display font-extrabold text-sm text-white mb-4 flex items-center gap-1.5">
              <AlertCircle className="w-4.5 h-4.5 text-red-400 animate-bounce" />
              Latest Zero-Day Warnings
            </h4>

            <div className="divide-y divide-white/5 space-y-4">
              {quickTips.map((tip) => (
                <div key={tip.id} className="pt-3 first:pt-0 space-y-1.5">
                  <div className="flex items-center justify-between text-[9px] font-mono">
                    <span className="text-red-400 font-bold bg-red-500/10 px-1.5 py-0.5 rounded border border-red-500/20">THREAT ALERT</span>
                    <span className="text-slate-500">{tip.date}</span>
                  </div>
                  <strong className="block text-xs text-white leading-snug font-bold">
                    {tip.title}
                  </strong>
                  <p className="text-[10px] text-slate-400 leading-normal">
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ACADEMY SUMMARY CARD */}
          <div className="glass p-5 rounded-3xl border-white/5 space-y-3 bg-slate-950/20">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider">PhishShield Mission</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              PhishShield believes that on-device heuristic software works best when paired with an educated internet browser. By understanding scam psychology, you are 95% less likely to input raw credentials on lookalike pages.
            </p>
            <div className="pt-2">
              <div className="p-3 bg-brand-blue/10 border border-brand-blue/20 rounded-xl flex items-center gap-2 text-[10px] font-mono text-brand-light">
                <CheckCircle className="w-4 h-4 text-brand-light shrink-0" />
                <span>All articles curated by accredited security analysts.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* FULL LENGTH ARTICLE DISPLAY MODAL DIALOG */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark background backdrop overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Dialog container */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[85vh] bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 overflow-y-auto shadow-2xl custom-scrollbar z-10 space-y-6"
              id="article-read-modal"
            >
              
              {/* Close Button */}
              <button 
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 bg-white/5 border border-white/5 hover:border-white/10 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
                aria-label="Close dialog"
                id="btn-close-article-modal"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Modal Article header */}
              <div className="space-y-4 pr-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-brand-blue/10 border border-brand-blue/20 px-2.5 py-1 rounded-full text-brand-light">
                    {selectedArticle.categoryLabel}
                  </span>
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {selectedArticle.readTime}
                  </span>
                  <span className="text-xs text-slate-500 font-mono flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {selectedArticle.date}
                  </span>
                </div>

                <h3 className="font-display font-black text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight leading-tight">
                  {selectedArticle.title}
                </h3>
              </div>

              {/* Divider lines */}
              <div className="h-[1px] bg-white/5 w-full" />

              {/* Main reading content body */}
              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                {selectedArticle.content.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {/* Actionable Defense Tips checklist box */}
              <div className="p-5 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 space-y-3">
                <h4 className="font-display font-bold text-xs text-brand-light uppercase tracking-wider flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-light" />
                  Key Defense Strategy Checklist
                </h4>
                <ul className="space-y-2">
                  {selectedArticle.tips.map((tip, tIdx) => (
                    <li key={tIdx} className="flex items-start gap-2 text-xs text-slate-200">
                      <ChevronRight className="w-4 h-4 text-brand-light shrink-0 mt-0.5" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Modal controls/actions */}
              <div className="flex justify-end pt-2 border-t border-white/5">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-white hover:bg-slate-200 text-navy-950 text-xs font-bold font-mono uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
                  id="btn-dismiss-read-modal"
                >
                  I Understand, Return to academy
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
