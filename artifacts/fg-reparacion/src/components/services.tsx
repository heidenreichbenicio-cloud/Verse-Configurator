import { motion } from "framer-motion";
import { PenTool, Settings, Zap, Wrench, Search, ShieldAlert } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Zap,
      title: "Reparación de Taladros",
      description: "Diagnóstico y reparación de fallas eléctricas, cambio de escobillas, mandriles y engranajes mecánicos."
    },
    {
      icon: Settings,
      title: "Reparación de Amoladoras",
      description: "Cambio de carbones, rodamientos, reparación de motor e interruptores de encendido."
    },
    {
      icon: PenTool,
      title: "Reparación de Sierras",
      description: "Solución de problemas de motor, sistemas de corte, guías y calibración de precisión."
    },
    {
      icon: ShieldAlert,
      title: "Mantenimiento Preventivo",
      description: "Limpieza profunda, lubricación y revisión completa para evitar futuras fallas en tu equipo."
    },
    {
      icon: Wrench,
      title: "Cambio de Repuestos",
      description: "Instalación de piezas originales o compatibles de primera calidad con garantía."
    },
    {
      icon: Search,
      title: "Diagnóstico Técnico",
      description: "Evaluación precisa del problema y cotización transparente antes de realizar la reparación."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="servicios" className="py-24 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Nuestros Servicios</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6">LO QUE HACEMOS MEJOR</h3>
          <p className="text-lg text-muted-foreground">
            Ofrecemos un servicio técnico integral para devolverle la potencia y funcionalidad a tu herramienta de trabajo.
          </p>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              variants={itemVariants}
              className="bg-card p-8 rounded-2xl border border-border hover:border-primary hover:shadow-[0_8px_30px_rgba(255,193,7,0.1)] transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-section-dark rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h4 className="text-xl font-bold text-foreground mb-3">{service.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 text-center">
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-lg bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            Consultar por otras herramientas
          </a>
        </div>
      </div>
    </section>
  );
}
