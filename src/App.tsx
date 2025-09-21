import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import NutritionalBenefits from './components/NutritionalBenefits';
import Comparison from './components/Comparison';
import About from './components/About';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <WhyChooseUs />
      <Reviews />
      <NutritionalBenefits />
      <Comparison />
      <About />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;