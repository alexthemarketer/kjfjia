import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Clock, Frown, LightbulbOff } from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function ProblemSection() {
  return (
    <div className="relative py-24 bg-slate-950">
      
      {/* Section 1: Context */}
      <section className="max-w-4xl mx-auto px-6 mb-24">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-6"
        >
          <h2 className="text-3xl font-bold text-white mb-8 border-l-4 border-brand-500 pl-4">
            Você não está travado porque é preguiçoso.
          </h2>
          <div className="prose prose-invert prose-lg text-slate-300">
            <p>
              Nem porque "não nasceu criativo". Você trava porque:
            </p>
            <ul className="grid gap-3 my-6">
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Pensa demais
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Tenta organizar tudo antes de começar
              </li>
              <li className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                Espera a ideia certa, o momento certo, a estrutura perfeita
              </li>
            </ul>
            <p className="text-xl text-white font-medium border-b border-slate-800 pb-8">
              E enquanto isso, <span className="text-red-400 font-bold">não executa</span>.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Section 2: Reality of Almost */}
      <section className="relative w-full bg-slate-900 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="text-sm font-bold tracking-widest text-brand-400 uppercase mb-2">A armadilha</h3>
            <h2 className="text-4xl font-bold">A Realidade do "Quase"</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <p className="text-lg text-slate-300">Você vive dizendo:</p>
              <div className="space-y-4">
                {['"Tô quase começando"', '"Só preciso organizar melhor"', '"Quando sobrar mais tempo eu faço"'].map((text, i) => (
                  <div key={i} className="bg-slate-800/50 p-4 rounded-lg border-l-2 border-brand-500 italic text-slate-400">
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-red-500/10 blur-3xl rounded-full" />
              <div className="relative bg-slate-950 p-8 rounded-2xl border border-slate-800 shadow-xl">
                <h4 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Clock className="text-brand-500" />
                  Na prática, isso vira:
                </h4>
                <ul className="space-y-4">
                  {['Quase grava', 'Quase posta', 'Quase lança', 'Quase cresce'].map((item, i) => (
                    <li key={i} className="flex items-center justify-between text-slate-300 border-b border-slate-800/50 pb-2 last:border-0">
                      <span>{item}</span>
                      <Frown className="w-5 h-5 text-slate-600" />
                    </li>
                  ))}
                </ul>
                <div className="mt-8 p-4 bg-red-500/10 rounded-lg text-red-200 text-center text-sm font-semibold">
                  O "quase" vai atrasando sua vida criativa.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Error */}
      <section className="max-w-4xl mx-auto px-6 mt-24">
        <motion.div 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 md:p-12 rounded-3xl border border-slate-700/50"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="p-4 bg-slate-950 rounded-2xl shrink-0">
              <AlertTriangle className="w-10 h-10 text-yellow-500" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">O erro que te prende</h3>
              <p className="text-slate-300 mb-6">
                Ensinaram que criatividade é inspiração, talento ou dom. Que "vem do nada".
              </p>
              <div className="bg-slate-950/50 p-6 rounded-xl border border-slate-800">
                <p className="text-lg font-medium text-white mb-2">Na vida real, quem cresce:</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-3 py-1 bg-brand-900/30 text-brand-300 rounded text-sm border border-brand-800">Usa processo</span>
                  <span className="px-3 py-1 bg-brand-900/30 text-brand-300 rounded text-sm border border-brand-800">Usa estrutura</span>
                  <span className="px-3 py-1 bg-brand-900/30 text-brand-300 rounded text-sm border border-brand-800">Usa método</span>
                </div>
                <p className="text-white">
                  Criar não é esperar vontade. <br/>
                  <span className="text-brand-400 font-bold">Criar é saber o que fazer mesmo sem vontade.</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}