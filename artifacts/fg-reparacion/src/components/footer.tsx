import { Wrench, Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] pt-16 pb-8 border-t border-border/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Col */}
          <div className="space-y-6">
            <a href="#inicio" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                <Wrench className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl leading-none text-foreground tracking-tight">
                  FG<span className="text-primary">.</span>
                </span>
                <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider">
                  Reparaciones
                </span>
              </div>
            </a>
            <p className="text-muted-foreground text-sm max-w-xs leading-relaxed">
              Taller especializado en diagnóstico y reparación de herramientas eléctricas. Compromiso, calidad y rapidez en cada trabajo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-section-dark flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-section-dark flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-section-dark flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li><a href="#inicio" className="text-muted-foreground hover:text-primary transition-colors">Inicio</a></li>
              <li><a href="#nosotros" className="text-muted-foreground hover:text-primary transition-colors">Sobre Nosotros</a></li>
              <li><a href="#servicios" className="text-muted-foreground hover:text-primary transition-colors">Servicios</a></li>
              <li><a href="#como-funciona" className="text-muted-foreground hover:text-primary transition-colors">Cómo Funciona</a></li>
              <li><a href="#galeria" className="text-muted-foreground hover:text-primary transition-colors">Galería</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-foreground text-lg mb-6">Contacto</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>Av. Industrial 1234, Buenos Aires</li>
              <li>+54 11 1234-5678</li>
              <li>info@fgreparacion.com</li>
            </ul>
            <a 
              href="#contacto" 
              className="inline-block mt-6 px-6 py-2.5 rounded border border-primary text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Pedir Presupuesto
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} FG Reparación de Herramientas. Todos los derechos reservados.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground transition-colors">Términos y Condiciones</a>
            <a href="#" className="hover:text-foreground transition-colors">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
