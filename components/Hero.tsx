import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-12 pb-12 overflow-hidden bg-slate-950">
      
      {/* Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-600/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent z-0 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
      >
        
        {/* LOGO DESTAQUE INCLINADA */}
        <div className="-rotate-3 mb-8 transform hover:rotate-0 transition-transform duration-300">
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1] flex flex-col items-center gap-2 drop-shadow-2xl">
            <span className="text-white">SAIA DO</span>
            <span className="relative inline-block px-2">
              <span className="gradient-text relative z-10">QUASE</span>
              {/* Diagonal Cut Effect */}
              <span className="absolute left-0 top-1/2 w-full h-[6px] md:h-[8px] bg-red-600/90 -translate-y-1/2 -rotate-6 scale-110 z-20 shadow-[0_0_10px_rgba(220,38,38,0.5)] rounded-sm pointer-events-none mix-blend-overlay"></span>
              <span className="absolute left-0 top-1/2 w-full h-[3px] bg-red-500 -translate-y-1/2 -rotate-6 scale-110 z-20 rounded-sm pointer-events-none"></span>
            </span>
          </h1>
        </div>

        {/* Headlines */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-4 leading-tight">
           Ter ideias que atraem clientes e que sejam tanto <span className="text-brand-400">simples quanto criativas</span> nunca foi tão fácil.
        </h3>

        <p className="text-lg text-slate-400 max-w-xl mx-auto font-light leading-relaxed mb-10">
          O método anti-desculpas pra quem vive no "vou fazer" e quer destravar no digital.
        </p>

        {/* CHECKLIST BOX (New Requirement) */}
        <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 mb-10 shadow-2xl shadow-brand-900/20 text-left">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 text-center">
            Você vai descobrir:
          </p>
          <ul className="space-y-4">
            {[
              "Como Organizar o que vai fazer sem enrolar",
              "As Melhores Ferramentas de IA para Conteúdos e Anúncios",
              "Como usar Associações Lucrativas e Referências no seu Marketing"
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="mt-0.5 w-5 h-5 rounded-full bg-brand-900/50 border border-brand-500/50 flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
                  <Check className="w-3 h-3 text-brand-300" strokeWidth={3} />
                </div>
                <span className="text-slate-200 text-sm md:text-base font-medium leading-snug">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA Button (Orange) */}
        <div>
          <a 
            href="#pricing"
            className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 bg-gradient-to-b from-amber-500 to-orange-700 rounded-lg hover:from-amber-400 hover:to-orange-600 hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.4)] hover:shadow-[0_0_50px_rgba(245,158,11,0.6)] border-t border-white/20"
          >
            QUERO SAIR DO QUASE
            <div className="absolute inset-0 rounded-lg ring-1 ring-white/20 group-hover:ring-white/40" />
          </a>
          <p className="mt-4 text-sm text-slate-500">Acesso imediato • Garantia de 7 dias</p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-50 hover:opacity-100 transition-opacity"
      >
        <ChevronDown className="w-8 h-8 text-slate-600 animate-bounce" />
      </motion.div>
    </section>
  );
}