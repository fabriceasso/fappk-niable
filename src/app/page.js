'use client';

import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProductsSection from '@/components/ProductsSection';
import ActivitiesSection from '@/components/ActivitiesSection';
import GallerySection from '@/components/GallerySection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import SmoothScroll from '@/components/SmoothScroll';
import Loader from '@/components/Loader';
import { useState, useEffect, useCallback } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let ready = false;
    let minPassed = false;

    const onLoad = () => { ready = true; if (minPassed) setLoading(false); };
    const timer = setTimeout(() => { minPassed = true; if (ready) setLoading(false); }, 1500);

    if (document.readyState === 'complete') {
      onLoad();
    } else {
      window.addEventListener('load', onLoad);
    }

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', onLoad);
    };
  }, []);

  if (loading) return <Loader />;

  return (
    <SmoothScroll>
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ProductsSection />
        <ActivitiesSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </SmoothScroll>
  );
}
