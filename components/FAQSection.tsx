import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "Preciso ter experiência com IA ou criação de conteúdo?",
    answer: "Não! O método foi desenhado para quem está começando ou travado. Ensinamos o passo a passo desde o zero para usar as ferramentas a seu favor."
  },
  {
    question: "As ferramentas de IA ensinadas são pagas?",
    answer: "O foco principal é utilizar ferramentas gratuitas ou versões gratuitas (como ChatGPT e Gemini). Você não precisa investir em softwares caros para aplicar o método."
  },
  {
    question: "Por quanto tempo tenho acesso ao material?",
    answer: "O acesso é anual (12 meses). O mercado de IA muda muito rápido, e o método acompanha essa velocidade. Durante seu ano de vigência, você recebe todas as atualizações sobre novas plataformas, ferramentas e projetos que surgirem no mundo."
  },
  {
    question: "Serve para o meu nicho de mercado?",
    answer: "Com certeza. O 'Saia do Quase' trabalha a estrutura mental e de processos criativos, o que se aplica a qualquer nicho: saúde, moda, marketing, serviços ou infoprodutos."
  },
  {
    question: "Como funciona a garantia?",
    answer: "É simples: você tem 7 dias para testar. Se achar que o método não te ajudou a sair do lugar, basta enviar um e-mail e devolvemos 100% do seu investimento. Sem perguntas."
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-slate-950 px-6 border-t border-slate-900 relative">
       {/* Background Glow */}
       <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-900/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Perguntas Frequentes</h2>
          <p className="text-slate-400">Tire suas dúvidas e comece a executar.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-slate-800 rounded-2xl bg-slate-900/40 backdrop-blur-sm overflow-hidden hover:border-brand-500/30 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
              >
                <span className="text-lg font-medium text-slate-200 pr-8 group-hover:text-white transition-colors">{faq.question}</span>
                <span className={`shrink-0 text-brand-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  {openIndex === index ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-slate-800/50 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}