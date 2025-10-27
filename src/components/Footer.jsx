import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4">
          <p className="text-2xl font-light text-stone-100">
            Técnica Estructural
          </p>
          <p className="text-sm font-light flex items-center justify-center gap-2">
            Creado con <Heart className="w-4 h-4 fill-custom-red text-custom-red" /> para tu bienestar
          </p>
          <p className="text-xs text-stone-400">
            © {new Date().getFullYear()} Técnica Estructural. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;