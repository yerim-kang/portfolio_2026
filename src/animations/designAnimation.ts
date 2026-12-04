/**
 * Design Animation — clip/stagger reveal
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface DesignAnimationTargets {
  container: HTMLElement | null;
  title: HTMLElement | null;
  cards: HTMLElement[];
}

export const createDesignAnimation = (targets: DesignAnimationTargets) => {
  const { container, title, cards } = targets;

  if (!container) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: 'top 85%',
      toggleActions: 'play none none none',
      once: true,
    },
    defaults: {
      ease: 'power3.out',
    },
  });

  if (title) {
    tl.from(title, { autoAlpha: 0, y: 28, duration: 0.75 }, 0);
  }

  if (cards.length > 0) {
    tl.from(
      cards,
      {
        autoAlpha: 0,
        y: 48,
        clipPath: 'inset(10% 0 0 0)',
        duration: 0.8,
        ease: 'power4.out',
        stagger: { amount: 0.45, from: 'start' },
      },
      0.12
    );
  }

  return tl;
};
