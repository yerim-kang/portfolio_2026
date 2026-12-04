/**
 * About Animation — reveal without permanently hiding content
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface AboutAnimationTargets {
  container: HTMLElement | null;
  image: HTMLElement | null;
  title: HTMLElement | null;
  description: HTMLElement | null;
  contentText: HTMLElement | null;
  career?: HTMLElement | null;
  education: HTMLElement | null;
  button: HTMLElement | null;
}

export const createAboutAnimation = (targets: AboutAnimationTargets) => {
  const { container, image, title, description, contentText, career, education, button } = targets;

  if (!container) return;

  const contentParagraphs = contentText
    ? (Array.from(contentText.querySelectorAll('p')) as HTMLElement[])
    : [];
  const careerItems = career
    ? (Array.from(career.querySelectorAll('[class*="resumeItem"]')) as HTMLElement[])
    : [];
  const educationItems = education
    ? (Array.from(education.querySelectorAll('[class*="resumeItem"]')) as HTMLElement[])
    : [];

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

  if (image) {
    tl.from(image, { autoAlpha: 0, x: -36, duration: 0.7 }, 0);
  }
  if (title) {
    tl.from(title, { autoAlpha: 0, y: 28, duration: 0.55 }, 0.05);
  }
  if (description) {
    tl.from(description, { autoAlpha: 0, y: 18, duration: 0.45 }, 0.15);
  }
  if (contentText) {
    tl.from(contentText, { autoAlpha: 0, y: 16, duration: 0.4 }, 0.22);
  }
  if (contentParagraphs.length > 0) {
    tl.from(contentParagraphs, { autoAlpha: 0, y: 12, duration: 0.35, stagger: 0.08 }, 0.28);
  }
  if (career) {
    tl.from(career, { autoAlpha: 0, y: 16, duration: 0.4 }, 0.34);
  }
  if (careerItems.length > 0) {
    tl.from(careerItems, { autoAlpha: 0, y: 10, duration: 0.3, stagger: 0.07 }, 0.38);
  }
  if (education) {
    tl.from(education, { autoAlpha: 0, y: 16, duration: 0.4 }, 0.46);
  }
  if (educationItems.length > 0) {
    tl.from(educationItems, { autoAlpha: 0, y: 10, duration: 0.3, stagger: 0.07 }, 0.5);
  }
  if (button) {
    tl.from(button, { autoAlpha: 0, y: 14, duration: 0.35 }, 0.58);
  }

  return tl;
};
