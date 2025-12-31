import React from 'react';
import { CheckCircle2, Target } from 'lucide-react';

export default function AudienceSection() {
  return (
    <div className="bg-slate-900 py-24 px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16">
        
        {/* Left Column: What you will learn */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-white">O que você vai aprender</h3>
          <ul className="space-y-4">
            {[
              "Como sair do ciclo mental do 'quase'",
              "Como usar IA para clareza, não confusão",
              "Como organizar ideias soltas rapidamente",
              "Como criar sem perfeccionismo",
              "Como manter constância sem depender de motivação"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-4 p-4 rounded-xl bg-slate-950/50 border border-slate-800">
                <CheckCircle2 className="w-6 h-6 text-brand-500 shrink-0" />
                <span className="text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Who is it for */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-white flex items-center gap-3">
            <Target className="text-brand-500" />
            Para quem é?
          </h3>
          <div className="bg-slate-950 p-8 rounded-3xl border border-slate-800 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-[50px] rounded-full pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="flex gap-4">
                <div className="w-1.5 bg-brand-600 rounded-full" />
                <p className="text-slate-300">Criadores que travam para postar</p>
              </div>
              <div className="flex gap-4">
                <div className="w-1.5 bg-brand-600 rounded-full" />
                <p className="text-slate-300">Empreendedores que sabem que precisam aparecer</p>
              </div>
              <div className="flex gap-4">
                <div className="w-1.5 bg-brand-600 rounded-full" />
                <p className="text-slate-300">Social medias e freelancers que precisam de velocidade</p>
              </div>
              <div className="flex gap-4">
                <div className="w-1.5 bg-brand-600 rounded-full" />
                <p className="text-slate-300">Pessoas com boas ideias e pouca execução</p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-800 text-center">
              <p className="text-lg font-medium text-white italic">
                “Eu sei que consigo, só não começo”
              </p>
              <p className="text-brand-400 mt-2 text-sm font-bold uppercase tracking-wide">
                Esse método é pra você
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Practical Changes Banner */}
      <div className="max-w-4xl mx-auto mt-20 text-center">
        <h3 className="text-2xl font-bold mb-8">O que muda na prática?</h3>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            "Ideias com facilidade",
            "Executa sem pensar demais",
            "Posta com leveza",
            "Para de se comparar",
            "Movimento real"
          ].map((tag, i) => (
            <span key={i} className="px-6 py-3 bg-slate-800 rounded-full text-slate-300 border border-slate-700 hover:border-brand-500 transition-colors">
              {tag}
            </span>
          ))}
        </div>
        <p className="mt-8 text-xl text-white">
          Você não vira um “criativo inspirado”. <br />
          <span className="text-brand-400 font-bold">Você vira alguém que executa.</span>
        </p>
      </div>
    </div>
  );
}