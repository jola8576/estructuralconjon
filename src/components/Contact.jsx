import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { useInView } from '@/hooks/useInView';
const Contact = () => {
  const [ref, isInView] = useInView({
    threshold: 0.1
  });
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const handleSubmit = e => {
    e.preventDefault();
    toast({
      title: "¡Mensaje enviado!",
      description: "Gracias por contactarme. Te responderé pronto."
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: ''
    });
  };
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const contactInfo = [{
    icon: Mail,
    title: 'E-mail',
    value: 'jonlarrasixto@gmail.com',
    href: 'mailto:jonlarrasixto@gmail.com'
  }, {
    icon: Phone,
    title: 'Teléfono',
    value: '+34 638 83 78 66',
    href: 'tel:+34638837866'
  }, {
    icon: Send,
    title: 'Telegram',
    value: '@estructuralconjon',
    href: 'https://t.me/estructuralconjon'
  }];
  return <section id="contacto" ref={ref} className="py-24 px-6 bg-gradient-to-b from-white/50 to-amber-50/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{
        opacity: 0,
        y: 30
      }} animate={isInView ? {
        opacity: 1,
        y: 0
      } : {}} transition={{
        duration: 0.8
      }} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900 mb-4">
            Contacto
          </h2>
          <div className="w-20 h-1 bg-custom-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-900 font-light max-w-2xl mx-auto leading-relaxed">
            Estoy aquí para acompañarte en tu camino hacia el bienestar. ¡Te espero!
          </p>
        </motion.div>

        <motion.div className="grid md:grid-cols-3 gap-8 mb-16" initial={{
        opacity: 0
      }} animate={isInView ? {
        opacity: 1
      } : {}} transition={{
        duration: 0.5,
        delay: 0.2
      }}>
          {contactInfo.map((info, index) => <a href={info.href} target="_blank" rel="noopener noreferrer" key={info.title}>
              <motion.div className="flex items-center space-x-4 bg-white p-6 rounded-2xl shadow-md h-full hover:shadow-lg transition-shadow duration-300" initial={{
            opacity: 0,
            y: 20
          }} animate={isInView ? {
            opacity: 1,
            y: 0
          } : {}} transition={{
            duration: 0.5,
            delay: 0.4 + index * 0.1
          }}>
                <div className="bg-amber-100 p-3 rounded-full">
                  <info.icon className="w-6 h-6 text-custom-red" />
                </div>
                <div>
                  <h3 className="text-lg font-normal text-gray-900 mb-1">
                    {info.title}
                  </h3>
                  <p className="text-gray-900 font-light">{info.value}</p>
                </div>
              </motion.div>
            </a>)}
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} animate={isInView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.7,
          delay: 0.6
        }}>
            <img alt="Espacio de terapia tranquilo con luz natural" className="w-full h-auto object-cover rounded-2xl shadow-lg" src="https://horizons-cdn.hostinger.com/088b0b94-0c2b-4faa-ac32-e561ffc6a7af/img-20250314-wa0460_-xvEb0.jpg" />
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 30
        }} animate={isInView ? {
          opacity: 1,
          x: 0
        } : {}} transition={{
          duration: 0.7,
          delay: 0.8
        }}>
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg space-y-6">
              <div>
                <Input type="text" name="name" placeholder="Tu nombre" value={formData.name} onChange={handleChange} required className="w-full border-stone-300 focus:border-custom-red focus:ring-custom-red" />
              </div>
              <div>
                <Input type="email" name="email" placeholder="Tu email" value={formData.email} onChange={handleChange} required className="w-full border-stone-300 focus:border-custom-red focus:ring-custom-red" />
              </div>
              <div>
                <Input type="tel" name="phone" placeholder="Tu teléfono" value={formData.phone} onChange={handleChange} className="w-full border-stone-300 focus:border-custom-red focus:ring-custom-red" />
              </div>
              <div>
                <Textarea name="message" placeholder="Cuéntame cómo puedo ayudarte..." value={formData.message} onChange={handleChange} required rows={5} className="w-full border-stone-300 focus:border-custom-red focus:ring-custom-red resize-none" />
              </div>
              <Button type="submit" className="w-full bg-custom-red hover:bg-amber-800 text-white py-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                <Send className="w-5 h-5" />
                Enviar Mensaje
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default Contact;