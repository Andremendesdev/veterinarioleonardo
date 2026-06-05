import styles from './Hero.module.css';
import MobileHeroBg from './MobileHeroBg';
import PortraitMockup from '../PortraitMockup/PortraitMockup';

const PARTICLES = [
  { left: '8%',  top: '18%', delay: '0s',   dur: '14s' },
  { left: '23%', top: '75%', delay: '2.2s', dur: '18s' },
  { left: '46%', top: '6%',  delay: '1s',   dur: '16s' },
  { left: '67%', top: '58%', delay: '3.1s', dur: '12s' },
  { left: '81%', top: '22%', delay: '0.5s', dur: '20s' },
  { left: '14%', top: '42%', delay: '4.2s', dur: '15s' },
  { left: '54%', top: '85%', delay: '1.7s', dur: '17s' },
  { left: '91%', top: '68%', delay: '2.8s', dur: '13s' },
  { left: '37%', top: '33%', delay: '3.6s', dur: '19s' },
  { left: '76%', top: '47%', delay: '0.9s', dur: '11s' },
];

export default function Hero() {
  return (
    <section id="inicio" className={styles.heroSection}>
      <MobileHeroBg />

      <div className={styles.blobContainer} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
      </div>

      <div className={styles.particlesContainer} aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={styles.particle}
            style={{ left: p.left, top: p.top, animationDelay: p.delay, animationDuration: p.dur }}
          />
        ))}
      </div>

      <div className={styles.container}>
        <div className={styles.content}>

          <div className={`${styles.badge} ${styles.badgeOrange}`} style={{ animationDelay: '0s' }}>
            <span className={styles.badgeDot} />
            Atendimento 24h
          </div>

          <h1 className={styles.headline} style={{ animationDelay: '0.12s' }}>
            Cuidado veterinário de <span>excelência</span>{' '}
            <br />
            para quem faz parte da sua família.
          </h1>

          <p className={styles.description} style={{ animationDelay: '0.26s' }}>
            Atendimento especializado para cães, gatos e animais exóticos com tecnologia moderna e cuidado humanizado.
          </p>

          <div className={styles.ctaGroup} style={{ animationDelay: '0.4s' }}>
            <button className={styles.primaryCta}>
              Agendar Consulta
              <svg
                className={styles.ctaArrow}
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <a href="#servicos" className={styles.secondaryCta}>Nossos serviços</a>
          </div>

          <div className={styles.socialProof} style={{ animationDelay: '0.55s' }}>
            <div className={styles.avatars}>
              <div className={styles.avatar}>M</div>
              <div className={styles.avatar}>A</div>
              <div className={styles.avatar}>R</div>
            </div>
            <span className={styles.socialDivider} aria-hidden="true" />
            <p className={styles.socialText}>
              Mais de <strong>2.000+</strong> pets felizes
            </p>
          </div>
        </div>

        <div className={styles.visuals}>
          <div className={styles.mockupWrapper}>
            <PortraitMockup />
            <div className={styles.petLayer} aria-hidden="true">
              <div className={styles.goldenRetriever} />
              <div className={styles.cat} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
