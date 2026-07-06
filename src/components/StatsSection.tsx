import React from 'react';
import { STATS } from '../data';
import { ShieldAlert, Zap, Activity, BellRing } from 'lucide-react';
import { motion } from 'motion/react';

export default function StatsSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldAlert className="w-8 h-8 text-blue-400" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-cyan-400" />;
      case 'Activity':
        return <Activity className="w-8 h-8 text-emerald-400" />;
      case 'BellRing':
        return <BellRing className="w-8 h-8 text-indigo-400" />;
      default:
        return <Zap className="w-8 h-8 text-brand-light" />;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <div className="w-full flex flex-col gap-8" id="stats-section-container">
      {/* Visual Subtitle Tag */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-blue/10 border border-brand-blue/30 text-xs font-semibold text-brand-light uppercase tracking-widest mb-4">
          <Activity className="w-3.5 h-3.5" />
          Key Live Performance Metrics
        </div>
        <h2 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
          Engineered for Instant Verification
        </h2>
        <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
          PhishShield combines state-of-the-art on-device analysis with quick crowdsourced updates. 
          See how our active protection measures stack up against modern security threats.
        </p>
      </div>

      {/* Grid of 4 Statistics Glass Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-4">
        {STATS.map((stat, idx) => (
          <motion.div
            custom={idx}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
            variants={cardVariants}
            whileHover={{ 
              y: -8, 
              borderColor: 'rgba(255, 255, 255, 0.15)',
              boxShadow: '0 20px 30px -10px rgba(37, 99, 235, 0.15)'
            }}
            key={stat.id}
            className="relative glass rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 overflow-hidden group"
            id={`stat-card-${stat.id}`}
          >
            {/* Ambient Background Glow Spot */}
            <div className="absolute -right-12 -bottom-12 w-32 h-32 rounded-full bg-brand-blue/5 blur-xl group-hover:bg-brand-blue/10 transition-colors duration-500" />
            
            {/* Card Header Icon */}
            <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 relative">
              <div className="absolute inset-0 rounded-xl bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {getIcon(stat.iconName)}
            </div>

            {/* Values & Info */}
            <div className="flex flex-col gap-1 z-10">
              <span className="font-display font-black text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent group-hover:from-white group-hover:to-brand-light transition-all duration-300">
                {stat.value}
              </span>
              <h3 className="font-display font-bold text-base text-slate-100 group-hover:text-white transition-colors">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mt-1">
                {stat.sublabel}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
