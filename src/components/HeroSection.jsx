'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import ForestDivider from './ForestDivider';
import prefix from '../utils/prefix';

const heroSlides = [
  { src: `${prefix}/images/site_FAPPK_1.webp`, alt: 'Vue panoramique de la Ferme Agropastorale Petit Kouassi de Niablé, Côte d\'Ivoire' },
  { src: `${prefix}/images/poulets_6.webp`, alt: 'Poulets fermiers élevés en plein air dans les poulaillers de la FAPPK à Niablé' },
  { src: `${prefix}/images/lapins_1.webp`, alt: 'Enclos de lapins de chair nourris avec des aliments naturels à la ferme FAPPK' },
  { src: `${prefix}/images/canards_0.webp`, alt: 'Canards de lac élevés dans les bassins naturels de la FAPPK' },
  { src: `${prefix}/images/site_4.webp`, alt: 'Bassins de pisciculture durable à la Ferme Agropastorale Petit Kouassi' },
  { src: `${prefix}/images/poissons_4.webp`, alt: 'Poissons tilapia et clarias fraîchement pêchés dans les bassins de la FAPPK' },
  { src: `${prefix}/images/porcs_6.webp`, alt: 'Porcs élevés dans des enclos modernes et bien entretenus à la FAPPK' },
  { src: `${prefix}/images/pintades.webp`, alt: 'Pintades rustiques élevées en plein air à la Ferme Agropastorale de Niablé' },
  { src: `${prefix}/images/escargots_1.webp`, alt: 'Escargots gros calibre élevés en milieu contrôlé à la FAPPK, prêts à cuire' },
];

// Ken Burns direction variants — each slide gets a unique pan/zoom path
const kenBurnsVariants = [
  { scale: [1, 1.12], x: [0, -3], y: [0, -2] },   // zoom + pan left-up
  { scale: [1, 1.15], x: [0, 3], y: [0, 0] },      // zoom + pan right
  { scale: [1.08, 1], x: [-2, 0], y: [0, 2] },     // zoom out + pan right-down
  { scale: [1, 1.1], x: [0, 2], y: [0, -3] },      // zoom + pan right-up
  { scale: [1.05, 1.12], x: [0, -2], y: [0, 1] },  // zoom + pan left
  { scale: [1, 1.18], x: [0, 0], y: [0, -2] },     // zoom only + pan up
  { scale: [1, 1.1], x: [0, 3], y: [0, -1] },      // zoom + pan right
  { scale: [1.06, 1.14], x: [-2, 0], y: [0, -2] }, // zoom + pan left-up
  { scale: [1, 1.12], x: [0, -2], y: [0, 2] },     // zoom + pan left-down
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Bienvenue à la Ferme Agropastorale Petit Kouassi (FAPPK) de Niablé';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentVariant = kenBurnsVariants[current % kenBurnsVariants.length];

  return (
    <section id="accueil" className="relative h-screen min-h-[600px] overflow-hidden bg-dark-green">
      {/* Carousel images with Ken Burns */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: currentVariant.scale[0], x: 0, y: 0 }}
          animate={{
            opacity: 1,
            scale: currentVariant.scale,
            x: currentVariant.x,
            y: currentVariant.y,
          }}
          exit={{ opacity: 0, scale: currentVariant.scale[0] }}
          transition={{
            opacity: { duration: 1.2, ease: 'easeInOut' },
            scale: { duration: 5, ease: 'linear' },
            x: { duration: 5, ease: 'linear' },
            y: { duration: 5, ease: 'linear' },
          }}
          className="absolute inset-0 z-[1]"
        >
          <Image
            src={heroSlides[current].src}
            alt={heroSlides[current].alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlay sombre pour contraste du texte */}
      <div className="absolute inset-0 z-[2] bg-gradient-to-b from-black/30 via-black/15 to-black/40" />

      {/* Éléments décoratifs */}
      <div className="absolute inset-0 z-[3] pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-3 h-3 bg-accent rounded-full opacity-50"
          animate={{ y: [0, 30, 0], scale: [1, 1.3, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 right-20 w-2 h-2 bg-white rounded-full opacity-40"
          animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-40 left-1/4 w-4 h-4 bg-accent rounded-full opacity-30"
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      {/* Contenu */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12">
            {/* Texte Hero */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
            {/* Titre avec effet machine à écrire */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-4xl"
              style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6), 0 4px 20px rgba(0,0,0,0.4)' }}
            >
              {typedText}
              <span className="animate-pulse text-accent">|</span>
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              className="text-base sm:text-lg md:text-xl text-white leading-relaxed mb-10 max-w-2xl"
              style={{ textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}
            >
              Découvrez notre ferme agropastorale dédiée à l&apos;élevage et à la vente de lapins, poulets, poissons et porcs. Nous nous engageons à fournir des produits de qualité supérieure.
            </motion.p>

            {/* Boutons CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
              className="flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <a
                href="#produits"
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all duration-300 shadow-lg shadow-black/30 hover:shadow-xl hover:-translate-y-1"
              >
                <span>Nos Produits</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#activites"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-md text-white font-semibold rounded-full border-2 border-white/40 hover:bg-white/30 transition-all duration-300 hover:-translate-y-1"
              >
                <span>Nos Activités</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      </div>

      {/* Indicateur de défilement */}
      <motion.div
        className="absolute bottom-20 right-8 z-10 hidden md:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-white/60 text-xs tracking-widest uppercase rotate-90 origin-center mb-10" style={{ textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>Défiler</span>
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1">
          <motion.div
            className="w-1.5 h-3 bg-accent rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Barre de progression + Indicateurs au-dessus du ForestDivider */}
      <div className="absolute bottom-[120px] left-0 right-0 z-10 flex justify-center">
        <div className="flex gap-2">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-accent' : 'w-3 bg-white/50 hover:bg-white/70'
                }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      <ForestDivider color="#2ba13cff" opacity={0.6} />
    </section>
  );
}
