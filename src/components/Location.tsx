import { motion } from "motion/react";
import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";

export default function Location() {
  const whatsappNumber = "5513988063698";
  const waUrl = `https://wa.me/${whatsappNumber}?text=Olá,%20gostaria%20de%20agendar%20uma%20visita%20técnica.`;

  return (
    <section id="contato" className="section-padding bg-transparent relative">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel"
          >
            <div className="inline-block px-3 py-1 bg-brand-900/50 border border-brand-800/50 text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6">
              Contato & Localização
            </div>
            <h3 className="text-3xl md:text-5xl font-extrabold mb-8 tracking-tight text-white">
              Onde Estamos & Como Falar Conosco
            </h3>

            <p className="text-slate-400 text-lg mb-10 leading-relaxed">
              Precisa de um conserto urgente? Entre em contato agora mesmo via
              WhatsApp ou telefone. Nossa equipe está pronta para atender Santos
              e região com agilidade.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-brand-600/20 text-brand-400 rounded-full flex items-center justify-center flex-shrink-0 border border-brand-500/20">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Endereço
                  </p>
                  <p className="text-slate-300 text-sm">
                    R. Dr. Antônio Bento, 55 - Vila Matias
                    <br />
                    Santos - SP, 11075-260
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-brand-600/20 text-brand-400 rounded-full flex items-center justify-center flex-shrink-0 border border-brand-500/20">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Horário
                  </p>
                  <p className="text-slate-300 text-sm">Seg a Sex: 09:00 as 17:30</p>
                  <p className="text-slate-300 text-sm">Sábado: 09:00 as 12:00</p>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center flex-shrink-0 border border-green-500/20">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">
                    Telefone
                  </p>
                  <p className="text-white text-xl font-bold mb-2">
                    (13) 98806-3698
                  </p>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg font-bold transition-colors text-xs uppercase tracking-widest accent-glow"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chamar no WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full h-full min-h-[400px] rounded-3xl overflow-hidden glass border border-white/5"
          >
            <iframe
              src="https://maps.google.com/maps?q=R.+Dr.+Antônio+Bento,+55+-+Vila+Mathias,+Santos+-+SP,+11075-260&t=&z=15&ie=UTF8&iwloc=&output=embed"
              style={{ width: "100%", height: "100%", minHeight: "400px", border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(80%) grayscale(50%)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa de localização da SegáS Assistência Técnica"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
