import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773363567/WhatsApp_Image_2026-03-12_at_9.45.16_PM_a00ud5.jpg",
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773363581/WhatsApp_Image_2026-03-12_at_9.45.19_PM_ycxwfk.jpg",
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773363592/WhatsApp_Image_2026-03-12_at_9.45.20_PM_zyb2wp.jpg",
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773363604/WhatsApp_Image_2026-03-12_at_9.45.22_PM_olqvof.jpg",
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773364007/WhatsApp_Image_2026-03-12_at_9.45.17_PM_v2zaed.jpg",
    "https://res.cloudinary.com/dbkef7ozy/image/upload/v1773364021/WhatsApp_Image_2026-03-12_at_9.45.17_PM_1_uffp3u.jpg",
  ];

  return (
    <section id="galeria" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase mb-3 text-sm">Nuestro Trabajo</h2>
          <h3 className="text-4xl md:text-5xl font-black text-foreground mb-6">GALERÍA DEL TALLER</h3>
          <p className="text-lg text-muted-foreground">
            Un vistazo al interior de nuestras instalaciones y reparaciones diarias.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]">
          {images.map((src, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.1 }}
              className={`relative rounded-xl overflow-hidden cursor-pointer group ${
                idx === 0 ? "sm:col-span-2" : ""
              }`}
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Trabajo en taller ${idx + 1}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground transform scale-50 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-6 h-6" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white hover:text-primary transition-colors bg-white/10 p-2 rounded-full"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              alt="Vista ampliada"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
