'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import prefix from '../utils/prefix';
import { PHONE, PHONE_DISPLAY, EMAIL } from '../config/constants';

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Produits', href: '#produits' },
  { label: 'Activités', href: '#activites' },
  { label: 'Galerie', href: '#gallery' },
  { label: 'Contacts', href: '#contacts' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#accueil');
  const sectionsRef = useRef([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observers = [];
    const sectionIds = navItems.map((item) => item.href.replace('#', ''));

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${id}`);
          }
        },
        { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/98 backdrop-blur-xl shadow-xl shadow-black/10 border-b border-gray-100'
          : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#accueil" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.05 }}
              whileTap={{ scale: 0.9, rotate: 360 }}
              transition={{ duration: 0.5 }}
              className={`relative w-11 h-11 md:w-14 md:h-14 rounded-full overflow-hidden transition-shadow duration-300 ${
                scrolled
                  ? 'ring-2 ring-primary/40 shadow-md shadow-primary/20'
                  : 'ring-2 ring-white/50 shadow-lg shadow-black/30'
              } group-hover:ring-primary group-hover:shadow-primary/40`}
            >
              <Image src={`${prefix}/images/logo_FAPPK.jpeg`} alt="FAPPK Logo" fill className="object-cover" />
            </motion.div>
            <div className="hidden sm:block">
              <span className={`font-heading font-bold text-xl leading-tight block transition-colors ${
                scrolled ? 'text-primary' : 'text-white drop-shadow-lg'
              }`}>
                FAPPK
              </span>
              <span className={`text-xs tracking-wider uppercase font-medium transition-colors ${
                scrolled ? 'text-gray-500' : 'text-white/90 drop-shadow'
              }`}>
                Ferme Agropastorale
              </span>
            </div>
          </a>

          {/* Navigation Bureau */}
          <nav className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`relative px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                      scrolled 
                        ? isActive
                          ? 'text-primary bg-primary/10'
                          : 'text-gray-700 hover:text-primary hover:bg-primary/10'
                        : isActive
                          ? 'text-white bg-white/15'
                          : 'text-white/95 hover:text-white hover:bg-white/15 drop-shadow-sm'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-accent"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            <div className={`flex flex-col items-end gap-1 border-l pl-6 transition-colors ${
              scrolled ? 'border-gray-200' : 'border-white/30'
            }`}>
              <a
                href={`tel:+${PHONE}`}
                className={`text-sm font-bold flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                  scrolled 
                    ? 'text-white bg-primary hover:bg-primary/90 shadow-md shadow-primary/30' 
                    : 'text-white bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30'
                }`}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className={`text-xs font-medium hover:underline transition-colors ${
                  scrolled ? 'text-gray-500 hover:text-primary' : 'text-white/80 hover:text-white'
                }`}
              >
                {EMAIL}
              </a>
            </div>
          </nav>

          {/* Bouton de menu mobile */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden relative w-12 h-12 flex items-center justify-center rounded-xl transition-all duration-300 ${
              scrolled 
                ? 'bg-gray-100 hover:bg-gray-200' 
                : 'bg-white/20 hover:bg-white/30 backdrop-blur-sm'
            }`}
            aria-label="Menu"
          >
            <div className="flex flex-col gap-1.5">
              <span className={`block w-6 h-0.5 transition-all duration-300 rounded-full ${
                scrolled ? 'bg-gray-800' : 'bg-white drop-shadow-sm'
              } ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 rounded-full ${
                scrolled ? 'bg-gray-800' : 'bg-white drop-shadow-sm'
              } ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 transition-all duration-300 rounded-full ${
                scrolled ? 'bg-gray-800' : 'bg-white drop-shadow-sm'
              } ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Navigation Mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-xl overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-2">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`relative z-20 px-4 py-3.5 font-semibold rounded-xl transition-all block w-full ${
                      activeSection === item.href
                        ? 'text-primary bg-primary/10'
                        : 'text-gray-700 hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 pt-6 border-t border-gray-100 px-4">
                <a
                  href={`tel:+${PHONE}`}
                  className="flex items-center gap-4 text-primary font-bold mb-4 p-3 bg-primary/5 rounded-xl"
                >
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-md shadow-primary/30">
                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-lg block">{PHONE_DISPLAY}</span>
                    <span className="text-xs text-gray-500 font-normal">Appelez-nous</span>
                  </div>
                </a>
                <a
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-4 text-gray-600 font-medium p-3 hover:bg-gray-50 rounded-xl transition-colors"
                >
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <span className="block">{EMAIL}</span>
                    <span className="text-xs text-gray-400">Envoyez un email</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
