import { motion } from "framer-motion";
import { Store, SearchCheck, ClipboardList, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: Store,
      title: "Traes tu herramienta",
      description: "Recibimos tu equipo en nuestro taller y tomamos nota de los detalles y la falla reportada."
    },
    {
      icon: SearchCheck,
      title: "Diagnóstico técnico",
      description: "Nuestros especialistas evalúan el estado de la máquina para encontrar el origen exacto del problema."
    },
    {
      icon: ClipboardList,
      title: "Presupuesto",
      description: "Te informamos la falla y el costo de reparación de forma transparente, sin compromisos."
    },
    {
      icon: CheckCircle,
      title: "Reparación y prueba",
      description: "Una vez aprobado, reparamos la herramienta con repuestos de calidad y la probamos."
    }
  ];

  return (
    <section id="como-funciona" className="py-24 bg-section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Proceso Sencillo</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">CÓMO FUNCIONA</h3>
        </div>

        <div className="relative">
          {/* Timeline Line (Desktop) */}
          <div className="hidden lg:block absolute top-12 left-0 right-0 h-1 bg-border/50">
            <div className="absolute top-0 left-0 h-full w-full bg-gradient-to-r from-primary/50 via-primary to-primary/50 opacity-20"></div>
          </div>

          <div className="grid lg:grid-cols-4 gap-12 lg:gap-8">
            {steps.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative flex flex-col items-center text-center group"
              >
                {/* Mobile Timeline Line */}
                {idx !== steps.length - 1 && (
                  <div className="lg:hidden absolute top-24 bottom-[-3rem] left-1/2 w-0.5 bg-border/50 -translate-x-1/2"></div>
                )}

                <div className="w-24 h-24 rounded-full bg-card border-4 border-background flex items-center justify-center relative z-10 shadow-xl group-hover:border-primary transition-colors duration-300">
                  <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-primary text-primary-foreground font-black flex items-center justify-center text-sm shadow-lg">
                    {idx + 1}
                  </div>
                  <step.icon className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                </div>

                <h4 className="text-xl font-bold text-foreground mt-8 mb-3">{step.title}</h4>
                <p className="text-muted-foreground">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
