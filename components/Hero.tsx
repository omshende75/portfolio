import React from 'react';
import { ArrowRight, Code, Cpu, Globe } from 'lucide-react';
import { PORTFOLIO_OWNER, PORTFOLIO_ROLE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob"></div>
      <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 dark:opacity-20 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs font-medium text-blue-600 dark:text-blue-300 mb-6 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Available for new opportunities
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-slide-up">
          <span className="block text-slate-900 dark:text-gray-200 mb-2">Hello, I'm {PORTFOLIO_OWNER}.</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 dark:from-blue-400 dark:via-purple-500 dark:to-cyan-400">
             Building the Future.
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-gray-400 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          {PORTFOLIO_ROLE}. I create intelligent, scalable, and beautiful web applications powered by modern AI.
        </p>

        <div className="mt-10 flex justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <a
            href="#projects"
            className="px-8 py-3.5 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold shadow-lg shadow-blue-500/30 flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
          >
            View Work <ArrowRight size={18} />
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-lg glass-panel hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white font-semibold border border-slate-200 dark:border-white/10 transition-all hover:scale-105 active:scale-95"
          >
            Contact Me
          </a>
        </div>

        {/* Floating tech icons */}
        <div className="mt-20 flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 glass-card rounded-xl text-blue-600 dark:text-blue-400"><Code size={24} /></div>
                <span className="text-xs text-slate-500 dark:text-gray-500">Clean Code</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 glass-card rounded-xl text-purple-600 dark:text-purple-400"><Cpu size={24} /></div>
                <span className="text-xs text-slate-500 dark:text-gray-500">AI Integrated</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 glass-card rounded-xl text-cyan-600 dark:text-cyan-400"><Globe size={24} /></div>
                <span className="text-xs text-slate-500 dark:text-gray-500">Global Scale</span>
             </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;