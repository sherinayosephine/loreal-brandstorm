import { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { ScentNotesSlider } from './components/ScentNotesSlider';
import { CustomerJourney } from './components/CustomerJourney';
import { ProductCarousel } from './components/ProductCarousel';
import { DigitalIntegration } from './components/DigitalIntegration';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />
      
      <main>
        {/* SECTION 1: Hero & Scent Notes */}
        <HeroSection />
        <ScentNotesSlider />
        <CustomerJourney />
        
        {/* SECTION 2: Product Catalog */}
        <ProductCarousel />
        
        {/* SECTION 3: Digital Integration */}
        <DigitalIntegration />
      </main>
      
      <Footer />
    </div>
  );
}
