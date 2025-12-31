import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Ana Silva",
    role: "Designer Freelancer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
    content: "Eu tinha um caderno cheio de ideias e zero posts no Instagram. O método me destravou na primeira semana. Hoje posto todo dia sem sofrer e sem overthinking."
  },
  {
    name: "Lucas Mendes",
    role: "Empreendedor Digital",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
    content: "Sempre achei que precisava de equipamentos caros e roteiros perfeitos. O 'Saia do Quase' me mostrou que a execução vale mais que a perfeição. Faturei 3x mais esse mês."
  },
  {
    name: "Mariana Costa",
    role: "Criadora de Conteúdo",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&q=80",
    content: "O uso da IA da forma que é ensinada aqui é surreal. Não é copiar e colar, é usar pra organizar a mente. Economizo umas 10 horas por semana na criação."
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-slate-900 px-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Quem saiu do quase
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Pessoas reais que transformaram ideias em execução.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative hover:border-brand-500/30 transition-colors"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-800 fill-slate-800" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, starI) => (
                  <Star key={starI} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              <p className="text-slate-300 mb-8 leading-relaxed relative z-10">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={t.image} 
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-slate-800 object-cover"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{t.name}</h4>
                  <p className="text-brand-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}