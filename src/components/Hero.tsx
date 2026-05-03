import { motion } from "motion/react";
import { ShieldCheck, Clock, MapPin } from "lucide-react";

export default function Hero() {
  const whatsappNumber = "5513988063698";
  const waUrl = `https://wa.me/${whatsappNumber}?text=Olá,%20acessei%20o%20site%20e%20preciso%20de%20assistência%20técnica!`;

  return (
    <section className="relative pb-20 md:pb-32 overflow-hidden bg-slate-900 pt-8">
      {/* Background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-brand-600/20 blur-[120px] opacity-60"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-600/20 blur-[100px] opacity-60"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left glass-panel relative z-10"
          >
            <div className="absolute top-6 right-8 opacity-20 hidden md:block">
              <span className="text-6xl md:text-8xl font-black italic serif-title">33</span>
              <p className="text-right text-[10px] md:text-sm font-bold uppercase tracking-widest -mt-2">Anos de História</p>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-900/50 border border-brand-800/50 text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6 relative z-10">
              📍 Especialista em Santos e Região
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 tracking-tight text-white relative z-10">
              Sua casa não pode parar.<br className="hidden sm:block" />
              <span className="text-brand-500">Nós fazemos ela voltar a funcionar.</span>
            </h2>
            
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed relative z-10">
              Conserto especializado de Lavadoras, Secadoras e Ar-condicionado com quem entende do assunto há mais de três décadas.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10 relative z-10">
              <a 
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 hover:scale-105 rounded-2xl font-bold text-sm transition-transform text-center uppercase tracking-wider"
              >
                Agendar Visita Técnica
              </a>
              <a 
                href="#servicos"
                className="w-full sm:w-auto px-8 py-4 glass text-white hover:bg-white/5 rounded-2xl font-bold text-sm transition-colors text-center uppercase tracking-wider"
              >
                Ver Serviços
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 pt-6 border-t border-white/10 text-sm text-slate-300 relative z-10">
              <div className="flex items-center gap-2">
                <div className="flex text-yellow-500 text-sm">★★★★★</div>
                <span className="font-bold text-xs uppercase tracking-widest text-white whitespace-nowrap">Excelente no Google</span>
              </div>
            </div>
          </motion.div>

          {/* Image/Visual Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full"
          >
            {/* Main Image */}
            <div className="relative glass-panel overflow-hidden shadow-2xl h-full min-h-[400px] border-white/5">
              <img
                src="/imagem-1.png"
                alt="Técnico consertando eletrodoméstico"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass rounded-xl text-white">
                <p className="font-medium flex items-center gap-2 text-sm sm:text-base italic text-slate-300">
                  <ShieldCheck className="w-5 h-5 text-brand-400" />
                  "A máquina voltou outra e funcionando."
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-400 mt-2 pl-7">
                  — Cliente Satisfeita
                </p>
              </div>
            </div>

            {/* Floating Elements Desktop */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -right-6 top-10 lg:-right-12 lg:top-20 hidden md:flex items-center gap-4 glass p-4 rounded-2xl w-64"
            >
              <div className="w-10 h-10 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Experiência
                </p>
                <p className="text-sm font-bold text-white">
                  Mais de 33 anos
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -left-6 bottom-16 lg:-left-12 hidden md:flex items-center gap-4 glass p-4 rounded-2xl"
            >
              <div className="w-10 h-10 bg-brand-600/20 rounded-full flex items-center justify-center text-brand-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  Atendimento
                </p>
                <p className="text-sm font-bold text-white">
                  Santos & Região
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
