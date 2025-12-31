import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Check } from 'lucide-react';

export default function PricingSection() {
  return (
    <div id="pricing" className="bg-slate-950 py-24 px-6 relative overflow-hidden">
      
      {/* Manifesto */}
      <div className="max-w-3xl mx-auto text-center mb-24 space-y-6">
        <h2 className="text-sm font-bold tracking-[0.3em] text-brand-400 uppercase">Manifesto</h2>
        <h3 className="text-3xl md:text-5xl font-black text-white">Criar não é talento. <br /> É movimento.</h3>
        <p className="text-xl text-slate-400 leading-relaxed">
          Enquanto você pensa, outros postam. Enquanto você duvida, outros vendem.
          O mundo não precisa de mais ideias guardadas. Precisa de ideias em ação.
        </p>
        <p className="text-2xl font-bold text-white">Saia do quase.</p>
      </div>

      {/* Pricing Card */}
      <div className="max-w-lg mx-auto relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-purple-600 rounded-3xl blur-xl opacity-75" />
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          className="relative bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800"
        >
          <div className="text-center mb-8 pb-8 border-b border-slate-800">
            <span className="inline-block py-1 px-3 rounded-full bg-brand-900/50 border border-brand-500/30 text-brand-300 text-xs font-bold tracking-wider mb-6">
              OFERTA DE LANÇAMENTO
            </span>
            
            <div className="flex flex-col items-center justify-center">
              <p className="text-slate-500 text-lg mb-2 line-through font-medium">De R$297,00</p>
              
              <div className="flex flex-col items-center">
                <span className="text-xl text-slate-300 font-medium mb-1">10x de</span>
                <span className="text-6xl md:text-7xl font-black text-white tracking-tight drop-shadow-xl">
                  R$ 9,70
                </span>
              </div>
              
              <p className="text-brand-400 font-bold mt-4 text-lg bg-brand-950/50 px-4 py-1 rounded-lg border border-brand-900/50">
                ou R$ 97,00 à vista
              </p>
            </div>
          </div>

          <div className="space-y-4 mb-10">
            {['Acesso completo ao método', '1 ano de acesso + atualizações', 'Novas ferramentas de IA', 'Bônus exclusivos'].map((feat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-900/50 flex items-center justify-center shrink-0 border border-brand-500/20">
                  <Check className="w-4 h-4 text-brand-400" />
                </div>
                <span className="text-slate-200 font-medium">{feat}</span>
              </div>
            ))}
          </div>

          <a 
            href="#"
            className="block w-full py-5 bg-gradient-to-b from-amber-500 to-orange-700 hover:from-amber-400 hover:to-orange-600 text-white font-bold text-xl text-center rounded-xl transition-all shadow-[0_4px_20px_rgba(245,158,11,0.4)] hover:shadow-[0_4px_30px_rgba(245,158,11,0.6)] hover:-translate-y-1 border-t border-white/20 mb-6 relative overflow-hidden"
          >
            <span className="relative z-10">QUERO ACESSAR AGORA</span>
          </a>

          {/* Guarantee */}
          <div className="flex flex-col items-center gap-3 text-slate-400 text-sm bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 text-green-400 font-bold">
              <ShieldCheck className="w-5 h-5" />
              <span>Garantia incondicional de 7 dias</span>
            </div>
            <p className="text-center text-xs text-slate-500">
              Se você sentir que continua no "quase", o dinheiro volta.<br/> Sem letras miúdas.
            </p>
          </div>

        </motion.div>
      </div>

    </div>
  );
}