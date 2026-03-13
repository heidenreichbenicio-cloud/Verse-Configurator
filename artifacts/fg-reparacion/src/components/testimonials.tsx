import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const testimonials = [
    {
      name: "Carlos Rodríguez",
      initials: "CR",
      quote: "Llevé mi taladro que no funcionaba y lo arreglaron en un día. Excelente servicio y precio justo."
    },
    {
      name: "María González",
      initials: "MG",
      quote: "Muy profesionales. Repararon mi amoladora y quedó como nueva. Los recomiendo totalmente."
    },
    {
      name: "Alejandro Méndez",
      initials: "AM",
      quote: "Servicio rápido y efectivo. Diagnóstico preciso y reparación de calidad. Volveré cuando necesite."
    },
    {
      name: "Roberto Silva",
      initials: "RS",
      quote: "Llevé una sierra eléctrica que nadie quería arreglar y aquí la dejaron impecable. Gracias!"
    },
    {
      name: "Laura Fernández",
      initials: "LF",
      quote: "Profesionales, puntuales y con precios razonables. El mejor servicio técnico de la zona."
    }
  ];

  useEffect(() => {
    if (isHovered) return;
    
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 4000);
    
    return () => clearInterval(interval);
  }, [isHovered, testimonials.length]);

  return (
    <section id="testimonios" className="py-24 bg-section-dark relative overflow-hidden">
      {/* Decorative large quote mark */}
      <Quote className="absolute top-10 left-10 lg:left-32 w-64 h-64 text-white/[0.02] -rotate-12" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Opiniones</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">CLIENTES SATISFECHOS</h3>
        </div>

        <div 
          className="relative bg-card p-8 md:p-12 rounded-3xl border border-border shadow-2xl"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="min-h-[220px] flex items-center justify-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="w-full flex flex-col items-center"
              >
                <div className="flex gap-1 mb-6 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                
                <p className="text-xl md:text-2xl font-medium text-foreground/90 italic mb-8 leading-relaxed">
                  "{testimonials[activeIndex].quote}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted border-2 border-primary flex items-center justify-center font-bold text-foreground">
                    {testimonials[activeIndex].initials}
                  </div>
                  <div className="text-left">
                    <h5 className="font-bold text-foreground text-lg">{testimonials[activeIndex].name}</h5>
                    <span className="text-sm text-muted-foreground">Cliente Verificado</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-3 mt-10">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "bg-primary w-8" : "bg-border hover:bg-border/80"
                }`}
                aria-label={`Ver testimonio ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
