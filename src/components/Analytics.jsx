'use client';

import { useEffect } from 'react';

const GA_ID = 'G-JZ0XNGJ0N0';

/**
 * Google Analytics chargé uniquement quand le navigateur est inactif
 * (ou à la première interaction, ou au plus tard après 3 s).
 * Évite de bloquer le rendu / le LCP avec ~180 Ko de JS tiers.
 */
export default function Analytics() {
  useEffect(() => {
    let done = false;

    const load = () => {
      if (done) return;
      done = true;

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID);

      const script = document.createElement('script');
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      script.async = true;
      document.head.appendChild(script);
    };

    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
    events.forEach((event) => window.addEventListener(event, load, { once: true, passive: true }));

    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(load, { timeout: 8000 })
      : setTimeout(load, 8000);

    return () => {
      events.forEach((event) => window.removeEventListener(event, load));
      if (window.cancelIdleCallback && typeof idle === 'number') window.cancelIdleCallback(idle);
      else clearTimeout(idle);
    };
  }, []);

  return null;
}
