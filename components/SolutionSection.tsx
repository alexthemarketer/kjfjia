import React from 'react';
import { motion } from 'framer-motion';
import { Key, Sparkles, Zap, ArrowRight } from 'lucide-react';

export default function SolutionSection() {
  return (
    <div className="py-24 bg-slate-950 relative overflow-hidden">
      
      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-900/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* The Key */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center justify-center p-3 bg-brand-600 rounded-2xl mb-6 shadow-lg shadow-brand-500/20">
            <Key className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-6">A VIRADA DE CHAVE</h2>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            O <strong className="text-white">Saia do Quase</strong> existe para uma coisa só:
            <br className="hidden md:block" />
            <span className="text-brand-400 font-bold mt-2 block">Tirar ideias da sua cabeça e colocar no mundo</span>
          </p>
          <p className="mt-4 text-slate-400">Sem drama, sem perfeccionismo e sem travar.</p>
        </motion.div>

        {/* What is it Grid */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          
          <motion.div 
            initial={{ x: -30, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="bg-slate-900 p-8 rounded-3xl border border-slate-800 flex flex-col justify-center"
          >
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Zap className="text-yellow-400" />
              IA não é moda
            </h3>
            <p className="text-slate-300 text-lg leading-relaxed">
              Aqui, a Inteligência Artificial não é apenas uma tendência passageira. É uma <strong className="text-white">ferramenta prática de clareza</strong>. Usamos tecnologia para eliminar o ruído mental.
            </p>
          </motion.div>

          <motion.div 
             initial={{ x: 30, opacity: 0 }}
             whileInView={{ x: 0, opacity: 1 }}
             viewport={{ once: true }}
             className="bg-gradient-to-br from-brand-900/50 to-slate-900 p-8 rounded-3xl border border-brand-500/30 relative"
          >
             <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="text-brand-400" />
              O que é o método?
            </h3>
            <p className="text-slate-300 mb-6">
              É um sistema <strong className="text-white">anti-desculpas</strong> que usa:
            </p>
            <ul className="space-y-3 mb-8">
              {['Inteligência Artificial', 'Associações Criativas', 'Estruturas simples de pensamento'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-200">
                  <ArrowRight className="w-4 h-4 text-brand-500" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="bg-slate-950/50 p-4 rounded-xl text-center border border-slate-800">
              <span className="text-slate-400 text-sm">Transformação</span>
              <div className="text-lg font-bold text-white mt-1">
                Mente confusa <span className="text-brand-500">→</span> Execução constante
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}