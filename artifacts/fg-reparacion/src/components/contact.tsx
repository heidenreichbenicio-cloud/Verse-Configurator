import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Contacto</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground">HABLEMOS HOY</h3>
          <p className="mt-4 text-muted-foreground text-lg">
            Estamos listos para ayudarte. Acercate al taller o comunicate por WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Dirección</h5>
                <p className="text-muted-foreground">Ferrocarril oeste 1877<br/>Urcas reparaciones</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Teléfono</h5>
                <p className="text-muted-foreground">2323636071</p>
                <a href="tel:2323636071" className="text-primary font-medium text-sm hover:underline mt-1 inline-block">Llamar ahora</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Email</h5>
                <a href="mailto:Facuhour@outlook.com" className="text-muted-foreground hover:text-primary transition-colors">Facuhour@outlook.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Horarios</h5>
                <p className="text-muted-foreground">Lun - Vie: 8:30 a 18:00 hs<br/>Sábados: 8:30 a 12:30 hs</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Instagram</h5>
                <a href="https://www.instagram.com/urcasreparaciones" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">@urcasreparaciones</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-card flex items-center justify-center shrink-0 border border-border">
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-primary" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-foreground text-lg mb-1">Facebook</h5>
                <a href="https://www.facebook.com/urcasreparaciones" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">urcasreparaciones</a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="tel:2323636071"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg shadow-primary/20"
              >
                <Phone className="w-5 h-5" />
                Llamar ahora
              </a>
              <a
                href="https://wa.me/2323636071"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-bold bg-[#25D366] text-white hover:bg-[#22c55e] transition-all duration-200 shadow-lg shadow-green-500/20"
              >
                <MessageCircle className="w-5 h-5" />
                Escribir por WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="w-full flex-1 min-h-[420px] rounded-2xl overflow-hidden border border-border shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d209715.08310944417!2d-58.70089965!3d-34.61315045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcca3b4ef90cbd%3A0xa0b3812e88e88e87!2sBuenos%20Aires%2C%20Argentina!5e0!3m2!1ses!2sar!4v1710000000000!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "420px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de ubicación"
              ></iframe>
            </div>
            <div className="bg-card rounded-xl p-5 border border-border flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-foreground">Ferrocarril oeste 1877</p>
                <p className="text-sm text-muted-foreground">Urcas reparaciones</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
