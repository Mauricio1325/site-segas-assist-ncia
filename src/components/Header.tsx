import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Serviços", href: "#servicos" },
    { name: "Sobre Nós", href: "#sobre" },
    { name: "Avaliações", href: "#avaliacoes" },
    { name: "Contato", href: "#contato" },
  ];

  const whatsappNumber = "5513988063698";
  const waUrl = `https://wa.me/${whatsappNumber}?text=Olá, quero agendar um conserto!`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "glass py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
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

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs font-semibold uppercase tracking-widest text-slate-300 hover:text-brand-400 transition-colors opacity-70 hover:opacity-100"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 hover:bg-green-500 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all accent-glow uppercase tracking-widest"
            >
              Pedir Orçamento
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-white glass rounded-full"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Abrir menu principal"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden absolute top-full left-0 w-full glass transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-96 border-t border-white/10" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col p-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-semibold uppercase tracking-widest text-slate-300 py-2 border-b border-white/10 last:border-none"
            >
              {link.name}
            </a>
          ))}
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-500 text-white flex justify-center py-3 rounded-lg font-bold text-xs uppercase tracking-widest mt-2 accent-glow"
          >
            Falar pelo WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
