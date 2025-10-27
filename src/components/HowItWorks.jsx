import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';

const HowItWorks = () => {
  const [ref, isInView] = useInView({
    threshold: 0.2
  });

  const steps = [
    {
      number: '01',
      title: 'Consulta inicial',
      description: 'Empezamos con una pequeña charla para conocerte y comprender cómo te sientes en este momento.'
    },
    {
      number: '02',
      title: 'Comenzamos',
      description: 'Realizo las sesiones de forma independiente; no es necesario que estés presente. Al finalizar, te enviaré un breve informe del trabajo realizado.'
    },
    {
      number: '03',
      title: 'Integración',
      description: 'El trabajo se integra de forma natural los días posteriores. Podrás escribirme para compartir cómo te sientes o resolver cualquier duda.'
    }
  ];

  return (
    <section id="como-funciona" ref={ref} className="py-24 px-6 bg-gradient-to-b from-amber-50/30 to-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">¿Cómo funciona?</h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-900 font-light w-auto mx-auto leading-relaxed text-justify">
            Primero <b>preparamos el cuerpo</b>, liberando tensiones y favoreciendo la alineación natural de la columna vertebral de manera no invasiva,
            para posteriormente abordar los <b>bloqueos emocionales</b>, ayudando a liberar la causa profunda para <b>mantener el equilibrio</b> de forma estable y duradera, <b>sin necesidad de revivir experiencias</b>.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-stone-200/50 h-full">
                <div className="flex items-start space-x-6">
                  <span className="text-6xl font-light text-custom-red">
                    {step.number}
                  </span>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-normal text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-900 font-light leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mt-16"
        >          
        <p className="text-lg text-gray-900 font-light w-auto mx-auto leading-relaxed italic">
          Este método no invasivo es compatible con cualquier tratamiento psicológico, médico o farmacológico.
        </p>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;