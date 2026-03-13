import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";
import { useContactSubmit, contactSchema, type ContactFormData } from "@/hooks/use-contact";

export function Contact() {
  const { submit, isSubmitting, isSuccess } = useContactSubmit();
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    await submit(data);
    reset();
  };

  return (
    <section id="contacto" className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Contacto</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">HABLEMOS HOY</h3>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card p-8 rounded-2xl border border-border shadow-2xl relative overflow-hidden"
          >
            {isSuccess ? (
              <div className="absolute inset-0 bg-card z-10 flex flex-col items-center justify-center text-center p-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-primary mb-4" />
                </motion.div>
                <h4 className="text-2xl font-bold text-foreground mb-2">¡Gracias por contactarnos!</h4>
                <p className="text-muted-foreground">Hemos recibido tu consulta. Nos comunicaremos contigo a la brevedad.</p>
              </div>
            ) : null}

            <h4 className="text-2xl font-bold text-foreground mb-6">Solicitar Diagnóstico</h4>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Nombre completo</label>
                  <input
                    {...register("name")}
                    type="text"
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="Ej. Juan Pérez"
                  />
                  {errors.name && <p className="text-destructive text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Teléfono</label>
                  <input
                    {...register("phone")}
                    type="tel"
                    className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="Ej. 11 1234-5678"
                  />
                  {errors.phone && <p className="text-destructive text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Tipo de herramienta</label>
                <select
                  {...register("toolType")}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none"
                >
                  <option value="">Selecciona una opción...</option>
                  <option value="taladro">Taladro / Agujereadora</option>
                  <option value="amoladora">Amoladora</option>
                  <option value="sierra">Sierra Eléctrica</option>
                  <option value="rotomartillo">Rotomartillo</option>
                  <option value="otro">Otro</option>
                </select>
                {errors.toolType && <p className="text-destructive text-xs mt-1">{errors.toolType.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Marca y Modelo</label>
                <input
                  {...register("brand")}
                  type="text"
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  placeholder="Ej. DeWalt DWD024"
                />
                {errors.brand && <p className="text-destructive text-xs mt-1">{errors.brand.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">Descripción del problema</label>
                <textarea
                  {...register("description")}
                  rows={4}
                  className="w-full bg-input border border-border rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="¿Qué problema presenta la herramienta?"
                ></textarea>
                {errors.description && <p className="text-destructive text-xs mt-1">{errors.description.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-lg font-bold text-lg bg-primary text-primary-foreground flex items-center justify-center gap-2 hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(255,193,7,0.3)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <span className="w-6 h-6 border-4 border-primary-foreground border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  <>
                    Solicitar diagnóstico
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-section-dark flex items-center justify-center shrink-0 border border-border">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-lg mb-1">Dirección</h5>
                  <p className="text-muted-foreground">Av. Industrial 1234<br/>Buenos Aires, Argentina</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-section-dark flex items-center justify-center shrink-0 border border-border">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-lg mb-1">Teléfono</h5>
                  <p className="text-muted-foreground">+54 11 1234-5678</p>
                  <a href="tel:+541112345678" className="text-primary font-medium text-sm hover:underline mt-1 inline-block">Llamar ahora</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-section-dark flex items-center justify-center shrink-0 border border-border">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-lg mb-1">Email</h5>
                  <p className="text-muted-foreground">info@fgreparacion.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-section-dark flex items-center justify-center shrink-0 border border-border">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h5 className="font-bold text-foreground text-lg mb-1">Horarios</h5>
                  <p className="text-muted-foreground">Lun - Vie: 8:00 a 18:00 hrs<br/>Sábados: 9:00 a 13:00 hrs</p>
                </div>
              </div>
            </div>

            {/* Map Frame */}
            <div className="w-full h-64 rounded-xl overflow-hidden border border-border opacity-80 hover:opacity-100 transition-opacity">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209715.08310944417!2d-58.70089965!3d-34.61315045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e87!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
