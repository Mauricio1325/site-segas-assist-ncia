import { motion } from 'motion/react';
import { Settings, Wind, Flame, Droplets, Fan } from 'lucide-react';

const services = [
  {
    icon: <Droplets className="w-8 h-8" />,
    title: "Lavadoras",
    description: "Conserto de placas, vazamentos, troca de peças originais e higienização completa."
  },
  {
    icon: <Flame className="w-8 h-8" />,
    title: "Secadoras",
    description: "Manutenção, conversão de tipo de gás e solução para secadoras que não esquentam."
  },
  {
    icon: <Settings className="w-8 h-8" />,
    title: "Lava-Louças",
    description: "Desentupimento, troca de bombas e reparos elétricos para seu equipamento voltar a brilhar."
  },
  {
    icon: <Fan className="w-8 h-8" />,
    title: "Micro-Ondas",
    description: "Conserto de painéis que não respondem, problemas de aquecimento e troca de magnetron."
  },
  {
    icon: <Wind className="w-8 h-8" />,
    title: "Ar Condicionado",
    description: "Limpeza, higienização, recarga de gás e conserto total do seu ar condicionado."
  }
];

export default function Services() {
  const whatsappNumber = '5513988063698';
  const waUrl = `https://wa.me/${whatsappNumber}?text=Olá,%20gostaria%20de%20um%20orçamento%20para%20consertar%20meu%20eletrodoméstico.`;

  return (
    <section id="servicos" className="section-padding bg-transparent relative">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] font-bold text-brand-400 tracking-widest uppercase mb-3 px-3 py-1 bg-brand-900/50 border border-brand-800/50 rounded-full inline-block">Nossas Especialidades</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">Assistência Completa para a Sua Casa</h3>
          <p className="text-lg text-slate-400">
            A <strong className="text-white">SegáS Assistência</strong> oferece soluções rápidas e definitivas para os principais eletrodomésticos da sua casa. Nós sabemos o quanto eles são importantes para a sua rotina.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card flex flex-col items-center text-center hover:bg-white/5 transition-colors duration-300 group"
            >
              <div className="w-16 h-16 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 mb-6 group-hover:scale-110 transition-transform duration-300 border border-brand-500/20">
                {service.icon}
              </div>
              <h4 className="text-lg font-bold mb-3 text-white uppercase tracking-wider">{service.title}</h4>
              <p className="text-slate-400 leading-relaxed text-sm mb-6 flex-grow">{service.description}</p>
              
              <a 
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-[10px] font-bold text-brand-400 uppercase tracking-widest hover:text-white transition-colors"
              >
                Solicitar Orçamento →
              </a>
            </motion.div>
          ))}

          {/* CTA Box inside grid */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 lg:col-span-1 glass-card border-brand-500/30 flex flex-col justify-center relative overflow-hidden bg-brand-900/50"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600 rounded-bl-[100px] opacity-20"></div>
            <h4 className="text-2xl font-bold mb-2 text-white relative z-10">Outro Aparelho?</h4>
            <p className="text-slate-400 text-sm mb-6 relative z-10 leading-relaxed">Não encontrou o que procurava? Fale com a nossa equipe agora mesmo e veja se podemos ajudar com o seu problema.</p>
            <a 
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-slate-900 px-6 py-4 rounded-xl font-bold text-center text-xs uppercase tracking-widest hover:scale-105 transition-transform relative z-10"
            >
              Falar com o João
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
