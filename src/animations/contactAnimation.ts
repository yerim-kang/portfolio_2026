/**
 * Contact Animation
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ContactAnimationTargets {
  container: HTMLElement | null;
  title: HTMLElement | null;
  email: HTMLElement | null;
  text: HTMLElement | null;
  info: HTMLElement | null;
  github: HTMLElement | null;
}

export const createContactAnimation = (targets: ContactAnimationTargets) => {
  const { container, title, email, text, info, github } = targets;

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

  if (title) tl.from(title, { autoAlpha: 0, y: 28, duration: 0.75 }, 0);
  if (email) tl.from(email, { autoAlpha: 0, y: 22, scale: 0.96, duration: 0.8 }, 0.12);
  if (text) tl.from(text, { autoAlpha: 0, y: 16, duration: 0.55 }, 0.28);
  if (info) tl.from(info, { autoAlpha: 0, y: 16, duration: 0.5 }, 0.35);
  if (github) tl.from(github, { autoAlpha: 0, y: 14, duration: 0.5 }, 0.4);

  return tl;
};
