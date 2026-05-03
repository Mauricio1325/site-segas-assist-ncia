import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Fabia Luna",
    text: "Maravilhosos!!!! Não tem máquina que João não dê um jeito! Inclusive secadora a gás!!! Confiança total! Rápido e preço justo !!!!!",
  },
  {
    name: "Denise Nogueira",
    text: "Segas é uma assistência de confiança justa nos orçamentos são pontuais educados e simpáticos. Só pontos positivos, sou cliente a 10 anos e recomendo sem dúvidas.",
  },
  {
    name: "Edmon Martinez",
    text: "Excelência em serviço de manutenção! Técnico João, prestativo e de maior confiança!",
  },
  {
    name: "Walkiria Victor",
    text: "Sr João, apresenta qualidade no serviço prestado, um excelente trabalho, muito atencioso, cuidadoso, dedicado e comprometido com sua responsabilidade.",
  },
  {
    name: "Pedro Veras",
    text: "Atendimento rápido e eficiente. Recomendo. Técnico foi bastante assertivo no apontamento do defeito e pontual na conclusão/entrega.",
  },
  {
    name: "Glaucia Barbara",
    text: "Atendimento excepcional! Sr João muito competente, nos atendeu muito bem, nossa máquina está novinha!",
  },
];

export default function Testimonials() {
  return (
    <section id="avaliacoes" className="section-padding bg-transparent relative">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star key={i} className="w-6 h-6 text-yellow-500 fill-yellow-500" />
            ))}
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 text-white text-center tracking-tight">
            Nossos Clientes Recomendam
          </h2>
          <p className="text-slate-400 text-lg">
            Veja o que as pessoas que já contratam a SegáS em Santos têm a dizer
            sobre o nosso serviço e atendimento do técnico João.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card relative border-white/10"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-600/30" />
              <div className="flex items-center gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-500 fill-yellow-500"
                  />
                ))}
              </div>
              <p className="text-slate-300 italic mb-6 relative z-10 leading-relaxed text-sm">
                "{review.text}"
              </p>
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center font-bold text-sm text-white">
                  {review.name.charAt(0)}
                </div>
                <p className="font-bold text-white text-xs uppercase tracking-widest">{review.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="https://www.google.com/search?q=Seg%C3%A1S+Assist%C3%AAncia+T%C3%A9cnica"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-2xl font-bold hover:scale-105 transition-transform text-xs uppercase tracking-widest"
          >
            Ver mais avaliações no Google
          </a>
        </div>
      </div>
    </section>
  );
}
