
import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const PersonalNote = () => {
  const [ref, isInView] = useInView({ threshold: 0.5, triggerOnce: true });

  return (
    <section ref={ref} className="py-20 px-6 bg-white/50">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          <p className="text-2xl md:text-3xl font-light text-gray-900 leading-relaxed italic">
            "Ahora que conoces la técnica, te invito a conocer a la persona que te acompañará."
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default PersonalNote;
