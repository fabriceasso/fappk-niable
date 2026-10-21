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
import MotionProvider from '@/components/MotionProvider';

// Composant serveur : le HTML complet est généré au build (contenu visible
// avant l'hydratation → FCP/LCP nettement plus rapides, SEO préservé).
export default function Home() {
  return (
    <MotionProvider>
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
    </MotionProvider>
  );
}
