import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import FeatureGrid from './components/FeatureGrid';
import FeatureSplit from './components/FeatureSplit';
import FeatureCards from './components/FeatureCards';
import VideoSection from './components/VideoSection';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-cream font-sans text-dark overflow-x-hidden selection:bg-black selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <LogoCloud />
        <FeatureGrid />
        <FeatureSplit />
        <FeatureCards />
        <VideoSection />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default App;