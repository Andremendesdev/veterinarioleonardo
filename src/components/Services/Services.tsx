'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import ServiceBentoCard from './ServiceBentoCard';
import { services } from './servicesData';
import styles from './Services.module.css';

const headerVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="services-title"
    >
      <div className={styles.bgBlobs} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
        <div className={`${styles.blob} ${styles.blob3}`} />
      </div>

      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={headerVariants}
        >
          <span className={styles.eyebrow}>O que oferecemos</span>
          <h2 id="services-title" className={styles.title}>
            Serviços <span>Veterinários</span>
          </h2>
          <p className={styles.subtitle}>
            Cuidado completo em um só lugar — da consulta de rotina ao atendimento de emergência.
          </p>
        </motion.header>

        <motion.div
          className={styles.bento}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={gridVariants}
        >
          {services.map((service) => (
            <ServiceBentoCard key={service.id} service={service} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
