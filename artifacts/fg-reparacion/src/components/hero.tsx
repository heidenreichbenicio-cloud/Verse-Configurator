import { motion } from "framer-motion";
import { ShieldCheck, Zap, PenTool, ChevronDown } from "lucide-react";

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero workshop tools */}
        <img
          src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1920&q=80"
          alt="Taller de reparación de herramientas"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40"></div>
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Especialistas Técnicos
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-foreground leading-[1.1] mb-6">
              REPARAMOS TUS HERRAMIENTAS PARA QUE <span className="text-primary">VUELVAS A TRABAJAR</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
              Especialistas en reparación de taladros, amoladoras, sierras y herramientas eléctricas de todas las marcas. Diagnóstico preciso y repuestos de alta calidad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a
                href="#contacto"
                className="px-8 py-4 rounded-lg font-bold text-lg bg-primary text-primary-foreground text-center shadow-[0_0_20px_rgba(255,193,7,0.3)] hover:shadow-[0_0_30px_rgba(255,193,7,0.5)] hover:-translate-y-1 transition-all duration-300"
              >
                Solicitar diagnóstico
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-lg font-bold text-lg bg-transparent border-2 border-border text-foreground text-center hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                Escribir por WhatsApp
              </a>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border/50">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-section-dark">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-sm text-foreground/90">Reparación rápida</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-section-dark">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-sm text-foreground/90">Técnicos especializados</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-md bg-section-dark">
                  <PenTool className="w-5 h-5 text-primary" />
                </div>
                <span className="font-medium text-sm text-foreground/90">Repuestos de calidad</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground z-10"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <span className="text-xs font-semibold tracking-widest uppercase">Descubrir</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
}
