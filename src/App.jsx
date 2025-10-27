
import React from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Technique from '@/components/Technique';
import HowItWorks from '@/components/HowItWorks';
import Testimonials from '@/components/Testimonials';
// import PersonalNote from '@/components/PersonalNote'; // Import new Prices component
import Prices from '@/components/Prices';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import { Toaster } from '@/components/ui/toaster';

function App() {
  return (
    <>
      <Helmet>
        <title>Técnica Estructural - Equilibrio y Bienestar</title>
        <meta name="description" content="Descubre la Técnica Estructural, un enfoque holístico para el equilibrio corporal y emocional. Sesiones personalizadas para tu bienestar integral." />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-b from-stone-50 via-amber-50/30 to-stone-50">
        <Header />
        <main>
          <Hero />
          <Technique />
          <HowItWorks />
					<Testimonials />
          {/* <PersonalNote /> */}
          <Prices /> {/* Add Prices component here */}
					<About />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </div>
    </>
  );
}

export default App;
