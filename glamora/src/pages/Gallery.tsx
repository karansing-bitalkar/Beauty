import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { galleryImages } from '@/data/services';

const additionalImages = [
  'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600',
  'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=600',
  'https://images.unsplash.com/photo-1494783367193-149034c05e8f?w=600',
  'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600',
];

const allImages = [...galleryImages, ...additionalImages];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[var(--gradient-hero)]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="text-rose-gold font-medium">Our Portfolio</span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-plum mt-2 mb-4">
              Beauty Gallery
            </h1>
            <p className="text-muted-foreground">
              Explore our collection of stunning transformations and artistry.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
            {allImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="break-inside-avoid cursor-pointer group"
                onClick={() => setSelectedImage(img)}
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    className="w-full transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-plum/0 group-hover:bg-plum/20 transition-colors duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-plum/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 rounded-full bg-plum-foreground/10 hover:bg-plum-foreground/20 text-plum-foreground"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage}
            alt="Selected"
            className="max-w-full max-h-[90vh] rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </motion.div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;