import { useRef, useEffect, useState } from 'react';
import { Container } from '../../components/Container';
import { LiquidGlassCluster } from '../../components/LiquidGlassCluster';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const WORDMARK_LINE_HEIGHT = 0.9;

function wordmarkFontSize(viewportWidth: number) {
  return Math.round(Math.min(104, Math.max(48, viewportWidth * 0.078)));
}

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(() =>
    wordmarkFontSize(typeof window !== 'undefined' ? window.innerWidth : 1200)
  );

  useEffect(() => {
    const update = () => setFontSize(wordmarkFontSize(window.innerWidth));
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    if (!heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(metaRef.current, { y: 12, duration: 0.45, clearProps: 'transform' }, 0.05)
        .from(wordmarkRef.current, { y: 22, scale: 0.985, duration: 1, ease: 'power3.out', clearProps: 'transform' }, 0.12)
        .from(subtitleRef.current, { y: 16, duration: 0.55, clearProps: 'transform' }, 0.4)
        .from(ctaRef.current, { y: 14, duration: 0.5, clearProps: 'transform' }, 0.52);

      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.3,
            },
          }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={heroRef} className={styles.hero}>
      <div className={styles.heroAtmosphere} aria-hidden="true">
        <span className={styles.heroGrain} />
        <span className={styles.heroWash} />
        <span className={styles.heroOrb} />
      </div>

      <div className={styles.heroStage}>
        <Container>
          <div className={styles.heroLayout}>
            <div className={styles.heroMain}>
              <div ref={metaRef} className={styles.heroMeta}>
                <span className={styles.metaLabel}>Web Publisher</span>
                <span className={styles.metaDot} aria-hidden />
                <span className={styles.metaLabel}>Seoul · 2026</span>
              </div>

              {/* HTML 타이틀은 항상 보이고, 글래스는 그 위에서 굴절만 */}
              <div ref={wordmarkRef} className={styles.wordmarkStage}>
                <h1
                  className={styles.wordmark}
                  style={{
                    fontSize: `${fontSize}px`,
                    lineHeight: WORDMARK_LINE_HEIGHT,
                    letterSpacing: `${Math.round(fontSize * -0.04)}px`,
                  }}
                >
                  <span>Yerim&apos;s</span>
                  <span>Portfolio</span>
                </h1>

                <div className={styles.glassOverlay} aria-hidden="true">
                  <LiquidGlassCluster
                    className={styles.glassCanvas}
                    background="#f2f1ef"
                    drawPlate={false}
                    shape="Torus"
                    depth={48}
                    size={88}
                    speed={22}
                    direction="Clockwise"
                    glass={{
                      tint: '#FFFFFF',
                      chromatic: 26,
                      frost: 22,
                    }}
                    backdrop={{
                      type: 'Text',
                      text: "Yerim's\nPortfolio",
                      textColor: '#0d0d0d',
                      font: {
                        fontFamily: 'Syne, Pretendard, sans-serif',
                        fontSize,
                        fontWeight: 800,
                        letterSpacing: Math.round(fontSize * -0.04),
                        lineHeight: WORDMARK_LINE_HEIGHT,
                      },
                    }}
                    orient={{
                      angleX: 100,
                      angleY: 0,
                      angleZ: 0,
                      offsetX: 0,
                      offsetY: 0,
                    }}
                  />
                </div>
              </div>

              <p ref={subtitleRef} className={styles.heroSubtitle}>
                사용자 경험을 중시하며, 섬세한 UI 구현과
                <br />
                최적화된 코드로 완성도 높은 웹사이트를 만듭니다.
              </p>

              <div ref={ctaRef} className={styles.ctaGroup}>
                <a
                  href="#projects"
                  className={styles.heroCta}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#projects');
                  }}
                >
                  <span>프로젝트 보기</span>
                  <span className={styles.ctaArrow} aria-hidden>
                    →
                  </span>
                </a>
                <a
                  href="#contact"
                  className={styles.heroCtaGhost}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo('#contact');
                  }}
                >
                  연락하기
                </a>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <button
        type="button"
        className={styles.scrollIndicator}
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
        aria-label="아래로 스크롤"
      >
        <span className={styles.scrollLine} />
        <span className={styles.scrollText}>Scroll</span>
      </button>

      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressRef} className={styles.progressBar} />
      </div>
    </section>
  );
};
