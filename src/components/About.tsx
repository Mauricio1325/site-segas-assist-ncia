import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Mais de 33 anos de história e tradição",
    "Técnicos altamente qualificados",
    "Transparência e honestidade total no orçamento",
    "Valorizamos o seu tempo (somos pontuais)",
  ];

  return (
    <section id="sobre" className="section-padding bg-transparent relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-600 to-transparent"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative glass-panel overflow-hidden aspect-[4/5] lg:aspect-[4/5] p-0 border-white/5">
              <img
                src="/imagem-5.png"
                alt="Equipe técnica trabalhando"
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent p-8">
                <div className="glass inline-flex flex-col px-6 py-4 rounded-2xl border-white/20">
                  <p className="text-4xl font-extrabold text-white">
                    33<span className="text-brand-400">+</span>
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-300 mt-1">
                    Anos de Mercado
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-panel"
          >
            <div className="inline-block px-3 py-1 bg-brand-900/50 border border-brand-800/50 text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6">
              Sobre a SegáS
            </div>

            <h3 className="text-3xl md:text-5xl font-extrabold mb-6 leading-tight text-white tracking-tight">
              Tradição, Honestidade e Muito Profissionalismo.
            </h3>

            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              A <strong className="text-white">SegáS Assistência Técnica</strong> não é apenas
              uma empresa de consertos. Nós somos parceiros das famílias de
              Santos e região na hora do aperto.
            </p>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Com mais de três décadas de experiência, construímos nossa
              reputação com base em diagnósticos precisos, preços justos e a
              garantia de que o serviço será bem feito na primeira visita.
            </p>

            <ul className="space-y-4">
              {points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 text-base font-medium text-slate-300"
                >
                  <div className="w-6 h-6 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
