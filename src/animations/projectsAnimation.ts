/**
 * Projects Animation — clip/stagger reveal
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ProjectsAnimationTargets {
  container: HTMLElement | null;
  title: HTMLElement | null;
  cards: HTMLElement[];
}

export const createProjectsAnimation = (targets: ProjectsAnimationTargets) => {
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
    tl.from(title, { autoAlpha: 0, y: 32, duration: 0.8 }, 0);
  }

  if (cards.length > 0) {
    tl.from(
      cards,
      {
        autoAlpha: 0,
        y: 56,
        clipPath: 'inset(12% 0 0 0)',
        duration: 0.85,
        ease: 'power4.out',
        stagger: { amount: 0.5, from: 'start' },
      },
      0.15
    );
  }

  return tl;
};
