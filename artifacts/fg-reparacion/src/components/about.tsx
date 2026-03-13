import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, Wrench } from "lucide-react";

export function About() {
  const stats = [
    { icon: Wrench, value: "500+", label: "Herramientas reparadas" },
    { icon: TrendingUp, value: "10+", label: "Años de experiencia" },
    { icon: CheckCircle2, value: "1000+", label: "Diagnósticos realizados" },
    { icon: Users, value: "98%", label: "Clientes satisfechos" },
  ];

  return (
    <section id="nosotros" className="py-24 bg-section-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Sobre Nosotros</h2>
            <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6 leading-tight">
              PASIÓN POR LA <br />
              <span className="text-stroke text-transparent">PRECISIÓN Y EL DETALLE</span>
            </h3>
            <div className="space-y-6 text-muted-foreground text-lg">
              <p>
                En <strong>FG Reparación de Herramientas</strong> entendemos que tu herramienta es tu medio de vida. Un equipo detenido significa pérdida de tiempo y dinero, por eso nos enfocamos en brindar soluciones rápidas, efectivas y duraderas.
              </p>
              <p>
                Nuestro taller cuenta con técnicos altamente capacitados y equipamiento de precisión para diagnosticar y resolver fallas eléctricas y mecánicas en todas las marcas líderes del mercado. No somos cambia-piezas; somos reparadores de vocación.
              </p>
              <p className="border-l-4 border-primary pl-4 py-1 italic font-medium text-foreground/90">
                "Nuestra misión es extender la vida útil de tus equipos garantizando el máximo rendimiento y seguridad en cada trabajo."
              </p>
            </div>
          </motion.div>

          {/* Image & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 group">
              <div className="absolute inset-0 bg-primary/20 mix-blend-overlay z-10 group-hover:bg-transparent transition-all duration-500"></div>
              {/* about us workshop focus photo */}
              <img
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80"
                alt="Técnico reparando herramienta"
                className="w-full h-[500px] object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            {/* Stats Grid Overlay */}
            <div className="absolute -bottom-10 -left-6 -right-6 lg:-left-12 grid grid-cols-2 gap-4 z-20">
              {stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="bg-card p-6 rounded-xl border border-border shadow-xl hover:border-primary/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <stat.icon className="w-8 h-8 text-primary mb-4" />
                  <div className="text-3xl font-black text-foreground mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
