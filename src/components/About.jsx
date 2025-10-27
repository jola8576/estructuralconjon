import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
const About = () => {
  const [ref, isInView] = useInView({
    threshold: 0.2
  });
  return (
    <section id="sobre-mi" ref={ref} className="py-24 px-6 bg-white/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8
      }} className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative rounded-3xl overflow-hidden">
            <img alt="Terapeuta de técnica estructural en ambiente natural" className="w-full h-auto max-h-[600px] object-cover" src="https://horizons-cdn.hostinger.com/088b0b94-0c2b-4faa-ac32-e561ffc6a7af/yop-vinPn.jpg" />
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-light text-gray-900">Sobre mí</h2>
            <div className="w-20 h-1 bg-custom-red"></div>
            <p className="text-justify text-lg text-gray-900 font-light leading-relaxed">Mi nombre es <b>Jon</b>, tengo 28 años y vivo en Berlín, donde estudio un Máster en Ingeniería Computacional.</p>
            <p className="text-justify text-lg text-gray-900 font-light leading-relaxed">Durante mucho tiempo mi mirada estuvo puesta en lo racional, lo tangible, lo que podía demostrarse. Sin embargo,
            desde hace unos años empecé a abrirme a <b>nuevas perspectivas</b> y a <b>cuestionarme</b> los viejos sistemas: <b>el mundo espiritual comenzó a revelarse ante mí</b>.</p>
            <p className="text-justify text-lg text-gray-900 font-light leading-relaxed">
            A través de lecturas, experiencias y encuentros, la vida me condujo a la <b>Técnica Estructural</b>.
            Fiel a mi espíritu crítico, decidí probarla con curiosidad y mente abierta, y me sorprendió su profundidad: cómo algo tan sutil podía <b>influir tan positivamente en mi bienestar</b>, incluso a distancia.
            Esa experiencia despertó en mí una certeza y un deseo: <b>entender y compartir esta herramienta</b>. Así comenzó un proceso de aprendizaje y transformación que hoy forma parte esencial de mi vida.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
export default About;