import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const Testimonials = () => {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const testimonials = [
    {
      name: 'María González',
      text: 'La Técnica Estructural cambió mi vida. Después de años de tensión y estrés, finalmente encontré paz y equilibrio. Las sesiones son profundamente transformadoras.',
      rating: 5,
    },
    {
      name: 'Carlos Ruiz',
      text: 'Un enfoque único que realmente funciona. Me ayudó a reconectar con mi cuerpo y a entender las señales que había estado ignorando durante años.',
      rating: 5,
    },
    {
      name: 'Ana Martínez',
      text: 'Cada sesión es un regalo para mi bienestar. El ambiente de calma y la profesionalidad hacen que sea una experiencia inolvidable. Totalmente recomendado.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonios" ref={ref} className="py-24 px-6 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Testimonios
          </h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-900 font-light max-w-2xl mx-auto leading-relaxed">
            Historias reales de personas que han encontrado su camino hacia el bienestar.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-white to-amber-50/30 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-stone-200/50"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                ))}
              </div>
              <p className="text-gray-900 font-light leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <p className="text-gray-900 font-normal">
                {testimonial.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;