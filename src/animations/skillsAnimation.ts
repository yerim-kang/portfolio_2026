/**
 * Skills Animation
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface SkillsAnimationTargets {
  container: HTMLElement | null;
  title: HTMLElement | null;
  grid: HTMLElement | null;
}

export const createSkillsAnimation = (targets: SkillsAnimationTargets) => {
  const { container, title, grid } = targets;

  if (!container) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: 'top 88%',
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
  if (grid) {
    tl.from(grid, { autoAlpha: 0, y: 24, duration: 0.7 }, 0.12);
  }

  return tl;
};
