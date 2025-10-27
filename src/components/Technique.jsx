import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Zap, BatteryLow, Bone, Frown, CloudFog } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const Technique = () => {
  const [ref, isInView] = useInView({
    threshold: 0.1
  });

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6
      }
    })
  };

  const features = [
    {
      icon: <Heart className="w-10 h-10 text-custom-red" />,
      title: 'Bienestar emocional',
      description: 'Libera bloqueos emocionales y encuentra una mayor paz interior.'
    },
    {
      icon: <Brain className="w-10 h-10 text-custom-red" />,
      title: 'Claridad mental',
      description: 'Reduce el estrés y la ansiedad, mejorando tu enfoque y concentración.'
    },
    {
      icon: <Zap className="w-10 h-10 text-custom-red" />,
      title: 'Vitalidad física',
      description: 'Alivia tensiones y dolores, restaurando la energía natural de tu cuerpo.'
    },
  ];

  const symptoms = [
    { icon: <CloudFog className="w-8 h-8 text-gray-900" />, name: 'Fatiga mental' },
    { icon: <Frown className="w-8 h-8 text-gray-900" />, name: 'Desánimo' },
    { icon: <Brain className="w-8 h-8 text-gray-900" />, name: 'Dolor de cabeza' },
    { icon: <Bone className="w-8 h-8 text-gray-900" />, name: 'Dolor de espalda' },
  ];

  return (
    <section id="tecnica" ref={ref} className="py-24 px-6 bg-stone-100/70">
      <div className="container mx-auto max-w-6xl text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900">Técnica Estructural</h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mt-4 mb-12"></div>
        </motion.div>

        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-8">
            ¿Sientes a menudo...?
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            {symptoms.map((symptom, i) => (
              <motion.div
                key={symptom.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                className="flex flex-col items-center space-y-3"
              >
                <div className="flex-shrink-0 bg-white p-4 rounded-full shadow-md">
                  {symptom.icon}
                </div>
                <span className="text-lg font-light text-gray-900">{symptom.name}</span>
              </motion.div>
            ))}
          </div>
          <p className="text-lg text-gray-900 font-light leading-relaxed w-auto text-justify">
            La Técnica Estructural entiende que todo <b>desequilibrio físico</b> tiene un <b>origen emocional</b>, ya sea consciente o no.
            Estos desequilibrios <b>desplazan las vértebras</b> de su posición ideal, pinzando nervios y generando <b>molestias</b> en órganos, glándulas y otros miembros. 
            <br/ ><br/ >
            La Técnica Estructural trabaja sobre el <b>plano físico, emocional y espiritual</b> de la persona que ayuda a restablecer el equilibrio físico del cuerpo y a liberar bloqueos emocionales,
            de manera que se consiga un efecto duradero. Algunos de sus <b>beneficios</b> son:
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={isInView ? 'visible' : 'hidden'}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center space-y-4"
            >
              <div className="bg-custom-red/10 p-4 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-normal text-gray-900">{feature.title}</h3>
              <p className="text-gray-900 font-light">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Technique;