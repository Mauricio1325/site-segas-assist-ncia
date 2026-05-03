export default function Footer() {
  return (
    <footer className="bg-[#0A1020] text-slate-400 pt-16 pb-8 border-t border-white/5">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6 group inline-flex">
              <img src="/logo.jpg" alt="SegáS Logo" className="w-10 h-10 sm:w-12 sm:h-12 object-cover rounded-lg" />
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tighter uppercase leading-none text-white">
                  SegáS
                </h1>
                <span className="text-[10px] sm:text-xs text-brand-400 font-bold tracking-widest uppercase opacity-80">
                  Assistência Técnica
                </span>
              </div>
            </a>
            <p className="text-slate-500 leading-relaxed max-w-md text-sm">
              Com mais de 33 anos de história, somos referência no conserto de
              eletrodomésticos na cidade de Santos. Qualidade, preço justo e
              transparência.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block">Links Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#servicos"
                  className="hover:text-brand-400 transition-colors text-sm"
                >
                  Serviços
                </a>
              </li>
              <li>
                <a
                  href="#sobre"
                  className="hover:text-brand-400 transition-colors text-sm"
                >
                  Sobre a Empresa
                </a>
              </li>
              <li>
                <a
                  href="#avaliacoes"
                  className="hover:text-brand-400 transition-colors text-sm"
                >
                  Avaliações
                </a>
              </li>
              <li>
                <a
                  href="#contato"
                  className="hover:text-brand-400 transition-colors text-sm"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-widest mb-6 border-b border-white/10 pb-4 inline-block">Contato</h4>
            <ul className="space-y-3">
              <li className="text-slate-500 text-sm">R. Dr. Antônio Bento, 55</li>
              <li className="text-slate-500 text-sm">Vila Matias, Santos - SP</li>
              <li>
                <a
                  href="https://wa.me/5513988063698"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 font-bold transition-colors text-sm flex items-center gap-2"
                >
                  WhatsApp: (13) 98806-3698
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-600 font-bold uppercase tracking-widest">
          <p>
            © {new Date().getFullYear()} SegáS Assistência Técnica.
          </p>
          <p>Feito para durar.</p>
        </div>
      </div>
    </footer>
  );
}
