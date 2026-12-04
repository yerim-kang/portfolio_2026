/**
 * About Section Component
 * 자기소개 섹션
 */

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../components/Container';
import { useGsap } from '../../hooks/useGsap';
import { createAboutAnimation } from '../../animations/aboutAnimation';
import aboutmeImg from '../../assets/images/aboutme.jpg';
import styles from './About.module.css';

export const About = () => {
  const aboutRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const contentTextRef = useRef<HTMLDivElement>(null);
  const careerRef = useRef<HTMLDivElement>(null);
  const educationRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);

  // 진입 애니메이션 (ScrollTrigger)
  useGsap(() => {
    if (aboutRef.current) {
      createAboutAnimation({
        container: aboutRef.current,
        image: imageRef.current,
        title: titleRef.current,
        description: descriptionRef.current,
        contentText: contentTextRef.current,
        career: careerRef.current,
        education: educationRef.current,
        button: buttonRef.current,
      });
    }
  }, { dependencies: [] });

  return (
    <section id="about" ref={aboutRef} className={styles.about}>
      <Container>
        <div className={styles.aboutContent}>
          <div className={styles.aboutGrid}>
            {/* 좌측: 이미지 영역 */}
            <div ref={imageRef} className={styles.aboutImage}>
              <div className={styles.imageWrapper}>
                <img 
                  src={aboutmeImg} 
                  alt="웹 퍼블리셔 강예림 프로필 이미지" 
                  className={styles.profileImg}
                  loading="lazy"
                />
                <div className={styles.imagePlaceholder}>
                  <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="200" cy="200" r="200" fill="#E5E5E5"/>
                    <circle cx="200" cy="160" r="60" fill="#C4C4C4"/>
                    <path d="M100 320 Q100 260 200 260 Q300 260 300 320" fill="#C4C4C4"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* 우측: 텍스트 영역 */}
            <div className={styles.aboutText}>
              <span className={styles.aboutEyebrow}>About</span>
              <h2 ref={titleRef} className={styles.aboutTitle}>
                About Me
              </h2>
              
              <p ref={descriptionRef} className={styles.aboutDescription}>
                사용자 흐름을 구조로 풀어내는{' '}
                <span className="mona12-kr mona12-bold">웹 퍼블리셔 강예림</span>입니다.
              </p>

              <div ref={contentTextRef} className={styles.aboutContentText}>
                <p>
                Figma로 와이어프레임과 디자인을 작업합니다. HTML·CSS(SCSS)·JavaScript(jQuery)로 반응형 UI를 구현하고 SEO최적화를 진행합니다.
                Cursor AI와 ImageFX 등 이미지 생성 AI를 활용하여 시각 소재를 보완한 경험이 있습니다.
                </p>
              </div>

              <div ref={careerRef} className={styles.resumeSection}>
                <h3 className={styles.resumeTitle}>Career</h3>
                <div className={styles.resumeContent}>
                  <div className={styles.resumeItem}>
                    <span className={styles.resumePeriod}>2026. 04 - 2026. 08</span>
                    <span className={styles.resumeRole}>
                      부산시교육청 방과후학교 관리자, 학부모/강사포털
                    </span>
                    <span className={styles.resumeOrg}>그로스코드</span>
                  </div>
                  <div className={styles.resumeItem}>
                    <span className={styles.resumePeriod}>2026. 08 - 2026. 11</span>
                    <span className={styles.resumeRole}>
                      화성시 시민소통 플랫폼 (사용자 전체, 관리자 일부)
                    </span>
                    <span className={styles.resumeOrg}>그로스코드</span>
                  </div>
                  <div className={styles.resumeItem}>
                    <span className={styles.resumePeriod}>2026. 08 - 2026. 11</span>
                    <span className={styles.resumeRole}>제주시 외국인주민 포털 (사용자)</span>
                    <span className={styles.resumeOrg}>그로스코드</span>
                  </div>
                </div>
              </div>

              <div ref={educationRef} className={styles.resumeSection}>
                <h3 className={styles.resumeTitle}>Education</h3>
                <div className={styles.resumeContent}>
                  <div className={styles.resumeItem}>
                    <span className={styles.resumePeriod}>2025. 07 - 2025. 12</span>
                    <span className={styles.resumeRole}>UXUI프론트엔드&웹디자인</span>
                    <span className={styles.resumeOrg}>이젠아카데미</span>
                  </div>
                  <div className={styles.resumeItem}>
                    <span className={styles.resumePeriod}>2025. 12 - 2026. 01</span>
                    <span className={styles.resumeRole}>생성형AI 기반 마케팅</span>
                    <span className={styles.resumeOrg}>이젠아카데미</span>
                  </div>
                </div>
              </div>

              <Link
                ref={buttonRef}
                to="/about"
                className={styles.moreLink}
              >
                자기소개 더 보기
                <span className={styles.arrowIcon}>→</span>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

