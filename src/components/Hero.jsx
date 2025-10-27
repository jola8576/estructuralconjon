
import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="container mx-auto grid md:grid-cols-[3fr_1fr_2fr] gap-12 items-center">

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl md:text-6xl font-light text-gray-900 leading-tight">
            Encuentra tu
            <span className="block text-custom-red font-normal">equilibrio interior</span>
          </h1>
          <p className="text-lg text-justify text-gray-900 font-light leading-relaxed max-w-lg">
            La Técnica Estructural es un camino hacia el bienestar integral, armonizando cuerpo, mente y espíritu a través de un enfoque holístico y personalizado.
          </p>
          <div className="flex gap-4">
            <Button 
              onClick={() => document.getElementById('contacto').scrollIntoView({ behavior: 'smooth' })} 
              className="bg-custom-red hover:bg-red-700 text-white px-8 py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Contáctame
            </Button>
            <Button 
              onClick={() => document.getElementById('tecnica').scrollIntoView({ behavior: 'smooth' })} 
              variant="outline" 
              className="border-2 border-stone-300 text-gray-900 hover:bg-stone-100 px-8 py-6 rounded-full transition-all duration-300"
            >
              Conoce más
            </Button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex flex-col items-center"
        >
          <div className="relative overflow-hidden">
            <img 
              alt="Columna vertebral" 
              className="w-auto h-auto max-h-[500px] object-contain" 
              src="https://horizons-cdn.hostinger.com/088b0b94-0c2b-4faa-ac32-e561ffc6a7af/columna-BwUU7.png" 
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="pt-8">
            <p className="text-xl text-custom-red italic font-light">"En caso de enfermedad, mira primero la columna vertebral."</p>
            <p className="mt-2 text-md text-gray-900">— Hipócrates, padre de la medicina.</p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
