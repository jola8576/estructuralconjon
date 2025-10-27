import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
const FAQ = () => {
  const [ref, isInView] = useInView({
    threshold: 0.1
  });
  const faqs = [{
    question: '¿Es un método seguro? ¿Tiene efectos secundarios?',
    answer: 'La Técnica Estructural nunca puede perjudicar, pero puede hacer aflorar pensamientos y emociones que pueden ser propios y que habíamos tapado, o heredados y que no conocíamos.'
  }, {
    question: '¿Necesito estar presente durante la sesión?',
    answer: 'No, las sesiones se realizan a distancia. Yo me encargo de todo y te envío un reporte al finalizar. Puedes seguir con tu día a día sin interrupciones.'
  }, {
    question: '¿En qué se diferencia de otras terapias energéticas o manuales?',
    answer: 'A diferencia de otras técnicas, la Técnica Estructural no utiliza manipulación física ni presión. Trabaja desde la información energética que sostiene la estructura corporal, permitiendo trabajar desde cualquier parte del mundo.'
  }, {
    question: '¿Cuántas sesiones necesitaré?',
    answer: 'Por lo general se necesitan cuatro sesiones con un espacio de una o dos semanas entre sesión, pero puede variar en función de las necesidades específicas de cada persona.'
  }, {
    question: '¿Es compatible con otros tratamientos?',
    answer: '¡Sí! La Técnica Estructural es totalmente compatible con cualquier tratamiento médico, psicológico o farmacológico que estés siguiendo. Actúa como un complemento para tu bienestar integral.'
  }, {
    question: '¿Es indicado para menores?',
    answer: '¡Sí! Solo necesito el permiso de uno de los progenitores o tutor legal.'
  }, {
    question: '¿Lo puede recibir mi mascota?',
    answer: 'Por supuesto. Solo necesito el permiso de la persona a cargo.'
  }, {
    question: '¿Cuánto me costará el proceso?',
    answer: 'El precio estipulado para la primera sesión es 55 € y para las siguientes 45 €. Es decir, para un trabajo de 4 sesiones el total sería de 190 €.'
  }, {
    question: '¿Cómo se realiza el pago?',
    answer: 'El pago se realiza de forma segura a través de transferencia bancaria o PayPal. Contáctame y vemos qué método es más conveniente para ambos.'
  }];
  return <section id="faq" ref={ref} className="py-24 px-6 bg-stone-100/70">
      <div className="container mx-auto max-w-4xl">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8
      }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">Preguntas frecuentes</h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-900 font-light max-w-2xl mx-auto leading-relaxed">Estaré encantado de resolver tus dudas si este apartado no lo consigue.</p>
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.7,
        delay: 0.2
      }}>
            <Accordion type="single" collapsible className="w-full bg-white p-6 rounded-2xl shadow-lg">
            {faqs.map((faq, i) => <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>)}
            </Accordion>
        </motion.div>
      </div>
    </section>;
};
export default FAQ;