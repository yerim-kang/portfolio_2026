import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/Container';
import { gsap } from 'gsap';
import busanImg from '../assets/images/busan.png';
import busan2Img from '../assets/images/busan2.png';
import busan3Img from '../assets/images/busan3.png';
import busan4Img from '../assets/images/busan4.png';
import busan5Img from '../assets/images/busan5.png';
import hwasungImg from '../assets/images/hwasung.png';
import hwasung2Img from '../assets/images/hwasung2.png';
import hwasung3Img from '../assets/images/hwasung3.png';
import hwasung4Img from '../assets/images/hwasung4.png';
import hwasung5Img from '../assets/images/hwasung5.png';
import jejuImg from '../assets/images/jeju.png';
import jeju2Img from '../assets/images/jeju2.png';
import jeju3Img from '../assets/images/jeju3.png';
import jeju4Img from '../assets/images/jeju4.png';
import styles from './CareerDetail.module.css';

type ResponsivePair = {
  label: string;
  desktop: string;
  mobile: string;
};

type ExtraImage = {
  label: string;
  src: string;
};

type CareerItem = {
  id: string;
  period: string;
  title: string;
  role: string;
  org: string;
  description: string;
  image: string;
  responsivePairs?: ResponsivePair[];
  extraImages?: ExtraImage[];
};

const careerItems: CareerItem[] = [
  {
    id: 'busan',
    period: '2026. 04 — 2026. 08',
    title: '부산시교육청 방과후학교 포털',
    role: '관리자, 학부모/강사포털',
    org: '그로스코드',
    description:
      '부산시교육청 방과후학교 관련 관리자·학부모/강사 포털 화면을 중심으로 UI 구현과 퍼블리싱을 진행했습니다. 데스크톱·모바일 반응형으로 제작했습니다.',
    image: busanImg,
    responsivePairs: [
      {
        label: '강사 포털',
        desktop: busan2Img,
        mobile: busan3Img,
      },
      {
        label: '학부모 포털',
        desktop: busan4Img,
        mobile: busan5Img,
      },
    ],
  },
  {
    id: 'hwasung',
    period: '2026. 08 — 2026. 11',
    title: '화성시 시민소통 플랫폼',
    role: '사용자 전체, 관리자 일부',
    org: '그로스코드',
    description:
      '화성시 시민소통 플랫폼의 사용자 화면 전반과 관리자 일부 구간에 대한 UI 구현을 담당했습니다. 데스크톱·모바일 반응형으로 제작했습니다.',
    image: hwasungImg,
    responsivePairs: [
      {
        label: '시민소통 플랫폼',
        desktop: hwasungImg,
        mobile: hwasung5Img,
      },
    ],
    extraImages: [
      { label: '주요 화면 01', src: hwasung2Img },
      { label: '주요 화면 02', src: hwasung3Img },
      { label: '주요 화면 03', src: hwasung4Img },
    ],
  },
  {
    id: 'jeju',
    period: '2026. 08 — 2026. 11',
    title: '제주시 외국인주민 포털',
    role: '사용자',
    org: '그로스코드',
    description:
      '제주시 외국인주민을 위한 포털의 사용자 화면 UI 구현과 퍼블리싱을 진행했습니다. 데스크톱·모바일 반응형으로 제작했습니다.',
    image: jejuImg,
    responsivePairs: [
      {
        label: '외국인주민 포털',
        desktop: jejuImg,
        mobile: jeju2Img,
      },
    ],
    extraImages: [
      { label: '주요 화면 01', src: jeju3Img },
      { label: '주요 화면 02', src: jeju4Img },
    ],
  },
];

export const CareerDetail = () => {
  const pageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.hero}`, {
        y: 28,
        autoAlpha: 0,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from(`.${styles.careerCard}`, {
        y: 32,
        autoAlpha: 0,
        duration: 0.55,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <main className={styles.careerDetail} ref={pageRef}>
      <Container>
        <header className={styles.hero}>
          <span className={styles.eyebrow}>Career</span>
          <h1 className={styles.title}>경력 프로젝트</h1>
          <p className={styles.lead}>
            그로스코드에서 진행한 공공·포털 프로젝트입니다.
            <br />
            관리자·사용자 화면의 UI 구현과 퍼블리싱을 중심으로 참여했습니다.
          </p>
        </header>

        <div className={styles.list}>
          {careerItems.map((item) => (
            <article key={item.id} id={item.id} className={styles.careerCard}>
              <div className={styles.cardBody}>
                <div className={styles.cardMeta}>
                  <span className={styles.period}>{item.period}</span>
                  <span className={styles.org}>{item.org}</span>
                </div>
                <h2 className={styles.cardTitle}>{item.title}</h2>
                <p className={styles.cardRole}>{item.role}</p>
                <p className={styles.cardDesc}>{item.description}</p>
              </div>

              {item.responsivePairs || item.extraImages ? (
                <div className={styles.responsiveShowcase}>
                  {item.responsivePairs?.map((pair) => (
                    <div key={pair.label} className={styles.responsiveSet}>
                      <p className={styles.responsiveLabel}>{pair.label}</p>
                      <div className={styles.responsivePair}>
                        <figure className={styles.desktopFrame}>
                          <div className={styles.shot}>
                            <img
                              src={pair.desktop}
                              alt={`${item.title} ${pair.label} 데스크톱 화면`}
                            />
                          </div>
                          <figcaption>Desktop</figcaption>
                        </figure>
                        <figure className={styles.mobileFrame}>
                          <div className={`${styles.shot} ${styles.shotMobile}`}>
                            <img
                              src={pair.mobile}
                              alt={`${item.title} ${pair.label} 모바일 화면`}
                            />
                          </div>
                          <figcaption>Mobile</figcaption>
                        </figure>
                      </div>
                    </div>
                  ))}

                  {item.extraImages && item.extraImages.length > 0 && (
                    <div className={styles.extraGallery}>
                      {item.extraImages.map((extra) => (
                        <figure key={extra.src} className={styles.extraItem}>
                          <div className={styles.shot}>
                            <img
                              src={extra.src}
                              alt={`${item.title} ${extra.label}`}
                            />
                          </div>
                          <figcaption>{extra.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className={styles.cardMedia}>
                  <img src={item.image} alt={`${item.title} 화면`} />
                </div>
              )}
            </article>
          ))}
        </div>

        <div className={styles.actions}>
          <Link to="/" className={styles.backLink}>
            ← 메인으로
          </Link>
          <Link to="/#contact" className={styles.contactLink}>
            연락하기
          </Link>
        </div>
      </Container>
    </main>
  );
};
