'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import FeatureCard from './FeatureCard';
import { features } from './featuresData';
import styles from './Features.module.css';

const PARTICLES = [
  { left: '6%', top: '12%', delay: '0s', dur: '16s' },
  { left: '18%', top: '68%', delay: '2s', dur: '20s' },
  { left: '42%', top: '8%', delay: '1.2s', dur: '14s' },
  { left: '72%', top: '55%', delay: '3.4s', dur: '18s' },
  { left: '88%', top: '18%', delay: '0.6s', dur: '22s' },
  { left: '55%', top: '82%', delay: '1.8s', dur: '15s' },
];

const headerVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="diferenciais" ref={sectionRef} className={styles.section}>
      <div className={styles.blobContainer} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
      </div>

      <div className={styles.particlesContainer} aria-hidden="true">
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className={`${styles.particle} ${i % 2 === 1 ? styles.particleOrange : ''}`}
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
      </div>

      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={headerVariants}
        >
          <span className={styles.badge}>Nossos diferenciais</span>
          <h2 className={styles.title}>
            Por que escolher <span>nossa clínica?</span>
          </h2>
          <p className={styles.subtitle}>
            Excelência em cada detalhe — do primeiro atendimento ao acompanhamento contínuo do seu pet.
          </p>
        </motion.header>

        <motion.div
          className={styles.grid}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={gridVariants}
        >
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
