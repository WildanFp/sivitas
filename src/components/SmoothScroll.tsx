'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05, // Lower value = smoother and slightly more inertial (default is 0.1)
      wheelMultiplier: 0.7, // Lower multiplier = slower scroll per wheel click
      smoothWheel: true,
    });

    // Ensure ScrollTrigger updates in sync with Lenis
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis's RAF with GSAP's ticker
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(raf);
    };
  }, []);

  return null;
}
