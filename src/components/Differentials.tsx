import { motion } from "motion/react";
import { Shield, Clock, Wrench, ThumbsUp } from "lucide-react";

export default function Differentials() {
  const steps = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Agilidade",
      desc: "Sabemos que a máquina quebrar muda a sua rotina. Nosso objetivo é chegar rápido e resolver.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Transparência",
      desc: "Sem surpresas. Você sabe exatamente o que está pagando e o porquê. Honestidade é a nossa base.",
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: "Qualidade",
      desc: "Utilizamos as melhores peças para garantir que o seu eletrodoméstico tenha uma longa vida útil.",
    },
    {
      icon: <ThumbsUp className="w-8 h-8" />,
      title: "Garantia",
      desc: "Serviço feito, problema resolvido. Oferecemos garantia sobre a mão de obra e as peças.",
    },
  ];

  return (
    <section className="section-padding bg-transparent relative">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16 glass-panel py-10 border-white/5">
          <div className="inline-block px-3 py-1 bg-brand-900/50 border border-brand-800/50 text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6">
            Por que nos escolher?
          </div>
          <h3 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            Tranquilidade Para Você e Para Sua Casa
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card flex flex-col items-center text-center hover:bg-white/5 transition-colors border-white/10 group"
            >
              <div className="w-16 h-16 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform duration-300 border border-brand-500/20">
                {step.icon}
              </div>
              <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wider">
                {step.title}
              </h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
