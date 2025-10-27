import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [{
    name: 'Inicio',
    href: '#inicio'
  }, {
    name: 'Técnica',
    href: '#tecnica'
  }, {
    name: 'Cómo Funciona',
    href: '#como-funciona'
  }, {
    name: 'Testimonios',
    href: '#testimonios'
  }, {
    name: 'Precios', // New nav item for Prices
    href: '#precios'
  }, {
    name: 'Sobre Mí',
    href: '#sobre-mi'
  }, {
    name: 'Contacto',
    href: '#contacto'
  }];
  return <motion.header initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.6
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#inicio" className="text-2xl font-light text-gray-900 tracking-wide">Técnica Estructural con Jon</a>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => <a key={item.name} href={item.href} className="text-gray-900 hover:text-custom-red transition-colors duration-300 text-sm font-light tracking-wide">
                {item.name}
              </a>)}
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-900 p-2">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && <motion.div initial={{
        opacity: 0,
        height: 0
      }} animate={{
        opacity: 1,
        height: 'auto'
      }} exit={{
        opacity: 0,
        height: 0
      }} className="md:hidden mt-4 pb-4 space-y-3">
            {navItems.map(item => <a key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)} className="block text-gray-900 hover:text-custom-red transition-colors duration-300 text-sm font-light tracking-wide py-2">
                {item.name}
              </a>)}
          </motion.div>}
      </nav>
    </motion.header>;
};
export default Header;