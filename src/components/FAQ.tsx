import { motion } from "motion/react";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "A SegáS atende em domicílio?",
    answer:
      "Sim! Realizamos atendimento a domicílio em toda a cidade de Santos e região. Agende uma visita pelo nosso WhatsApp e o técnico João irá até você para avaliar seu eletrodoméstico.",
  },
  {
    question: "Quais marcas de eletrodomésticos vocês consertam?",
    answer:
      "Trabalhamos com as principais marcas do mercado: Brastemp, Consul, Electrolux, LG, Samsung, Panasonic, Midea, Philco, entre outras. Consertamos Lavadoras, Lava e Seca, Secadoras a Gás, Lava-louças e Ar Condicionado Split.",
  },
  {
    question: "O orçamento é cobrado?",
    answer:
      "A taxa de visita técnica tem um custo padrão para cobrir os deslocamentos, mas esse valor costuma ser abatido caso o conserto seja aprovado. Fale conosco no WhatsApp para consultar as condições exatas para a sua região.",
  },
  {
    question: "Vocês dão garantia no serviço prestado?",
    answer:
      "Com certeza. Todos os nossos serviços e as peças substituídas possuem garantia garantindo total segurança e tranquilidade para você.",
  },
  {
    question: "Minha secadora a gás não esquenta. Vocês consertam?",
    answer:
      "Sim! O técnico João é especialista em secadoras a gás. Fazemos manutenção, revisão completa e até a conversão do tipo de gás da sua máquina.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-transparent relative">
      <div className="container-custom max-w-4xl">
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 bg-brand-900/50 border border-brand-800/50 text-brand-400 rounded-full text-[10px] font-bold uppercase tracking-wider mb-6">
            Tire suas dúvidas
          </div>
          <h3 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight text-white">
            Perguntas Frequentes
          </h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className={`glass transition-colors rounded-2xl ${
                  isOpen ? "border-brand-500/30 bg-white/5" : "border-white/10"
                }`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-bold text-white uppercase tracking-wider text-sm"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                >
                  <span className="pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-500 flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "-rotate-180" : ""
                    }`}
                  />
                </button>

                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-96 pb-5 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-slate-400 leading-relaxed pt-4 border-t border-white/10 text-sm">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
