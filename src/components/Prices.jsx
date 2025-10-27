import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from '@/hooks/useInView';
import { Landmark, CreditCard } from 'lucide-react'; // Changed Banknote to Landmark

const Prices = () => {
  const [ref, isInView] = useInView({
    threshold: 0.1
  });
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 30
    },
    visible: i => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6
      }
    })
  };
  const paymentMethods = [{
    icon: <Landmark className="w-10 h-10 text-gray-900" />,
    // Icon changed to Landmark
    name: 'Transferencia bancaria'
  }, {
    icon: <CreditCard className="w-10 h-10 text-gray-900" />,
    name: 'PayPal'
  }];
  return <section id="precios" ref={ref} className="py-24 px-6 bg-stone-100/70">
      <div className="container mx-auto max-w-6xl text-center">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8
      }}>
          <h2 className="text-4xl md:text-5xl font-light text-gray-900">Precios y pagos</h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mt-4 mb-12"></div>
        </motion.div>

        <motion.div className="mb-16" initial={{
        opacity: 0,
        y: 20
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8,
        delay: 0.2
      }}>
          <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-8">Inversión en tu bienestar</h3>
          <div className="grid md:grid-cols-2 gap-10 justify-center mb-12">
            <motion.div custom={0} variants={cardVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center space-y-4">
              <h4 className="text-3xl font-normal text-gray-900">Primera sesión</h4>
              <p className="text-4xl font-normal text-custom-red">55 EUR</p>
              <p className="text-lg text-gray-900 font-light">Incluye evaluación completa y sesión inicial.</p>
            </motion.div>
            <motion.div custom={1} variants={cardVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center space-y-4">
              <h4 className="text-3xl font-normal text-gray-900">Sesiones sucesivas</h4>
              <p className="text-4xl font-normal text-custom-red">45 EUR</p>
              <p className="text-lg text-gray-900 font-light">Continuidad para tu proceso de equilibrio interior.</p>
            </motion.div>
          </div>

          <h3 className="text-2xl md:text-3xl font-light text-gray-900 mb-8">Métodos de pago</h3>
          <div className="flex flex-wrap justify-center gap-10">
            {paymentMethods.map((method, i) => <motion.div key={method.name} custom={i} variants={cardVariants} initial="hidden" animate={isInView ? 'visible' : 'hidden'} className="flex flex-col items-center space-y-3 bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                {method.icon}
                <span className="text-lg font-light text-gray-900">{method.name}</span>
              </motion.div>)}
          </div>
        </motion.div>
      </div>
    </section>;
};
export default Prices;