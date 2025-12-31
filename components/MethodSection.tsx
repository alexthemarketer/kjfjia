import React from 'react';
import { motion } from 'framer-motion';
import { Unlock, Link, FileText, Image, Repeat } from 'lucide-react';

const steps = [
  {
    number: "01",
    title: "Destravamento com IA",
    desc: "Aprenda a usar ChatGPT, Gemini e NotebookLM para sair do branco e gerar ideias com clareza.",
    quote: "Nunca mais 'não sei o que postar'.",
    icon: Unlock,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    number: "02",
    title: "Associações Criativas",
    desc: "Conecte ideias antigas com temas atuais. Crie conteúdos que não parecem genéricos.",
    quote: "Originalidade vem de conexão.",
    icon: Link,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    number: "03",
    title: "Estrutura e Roteiro",
    desc: "Qualquer ideia vira post, vídeo ou anúncio sem ficar pensando horas.",
    quote: "Estrutura liberta.",
    icon: FileText,
    color: "text-green-400",
    bg: "bg-green-400/10"
  },
  {
    number: "04",
    title: "Execução Visual Simples",
    desc: "Uso prático de Canva e outras IAs visuais para criar sem depender de designer.",
    quote: "Feito é melhor que perfeito.",
    icon: Image,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  },
  {
    number: "05",
    title: "Publicação e Continuidade",
    desc: "Criar deixa de ser peso e vira fluxo. Pare de travar e produza com consistência.",
    quote: "O jogo é a constância.",
    icon: Repeat,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  }
];

export default function MethodSection() {
  return (
    <section className="py-24 px-6 bg-slate-950 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Como Funciona</h2>
          <p className="text-slate-400 text-xl">O passo a passo para sair do quase</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative p-8 bg-slate-900 rounded-3xl border border-slate-800 hover:border-brand-500/50 transition-colors duration-300"
              >
                <div className="absolute top-6 right-8 text-4xl font-black text-slate-800 opacity-50 select-none">
                  {step.number}
                </div>
                
                <div className={`w-12 h-12 ${step.bg} ${step.color} rounded-xl flex items-center justify-center mb-6`}>
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {step.desc}
                </p>

                <div className="pt-4 border-t border-slate-800">
                  <p className="text-sm font-medium italic text-slate-500">
                    "{step.quote}"
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}