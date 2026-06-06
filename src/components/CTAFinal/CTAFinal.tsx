'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { CLINIC, getWhatsAppHref } from '@/config/site';
import styles from './CTAFinal.module.css';

const BADGES = [
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
          clipRule="evenodd"
        />
      </svg>
    ),
    label: 'Atendimento Humanizado',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
      </svg>
    ),
    label: 'Equipe Especializada',
  },
  {
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
          clipRule="evenodd"
        />
      </svg>
    ),
    label: 'Atendimento 24 Horas',
    accent: 'orange',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.5,
      delay: i * 0.1,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function CTAFinal() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const dogY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const catY = useTransform(scrollYProgress, [0, 1], [-30, 50]);
  const blob1Y = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const blob2Y = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const scheduleHref = getWhatsAppHref(CLINIC.whatsappMessage);
  const talkHref = getWhatsAppHref(CLINIC.whatsappTalkMessage);

  return (
    <section id="contato" ref={sectionRef} className={styles.section} aria-labelledby="cta-heading">

      <div className={styles.ctaBgFundo2} aria-hidden="true" />

      {/* ── Parallax blobs ───────────────────────────────────────── */}
      <div className={styles.blobLayer} aria-hidden="true">
        <motion.div className={`${styles.blob} ${styles.blob1}`} style={{ y: blob1Y }} />
        <motion.div className={`${styles.blob} ${styles.blob2}`} style={{ y: blob2Y }} />
        <div className={styles.blob3} />
      </div>

      {/* ── Noise texture overlay ─────────────────────────────────── */}
      <div className={styles.noiseOverlay} aria-hidden="true" />

      {/* ── Decorative ring ──────────────────────────────────────── */}
      <div className={styles.ringOuter} aria-hidden="true">
        <div className={styles.ringInner} />
      </div>

      {/* ── Pet photos ───────────────────────────────────────────── */}
      <motion.div
        className={`${styles.petPhoto} ${styles.petDog}`}
        style={{ y: dogY }}
        aria-hidden="true"
      >
        <Image
          src="/images/dog.png"
          alt=""
          fill
          sizes="220px"
          className={styles.petImg}
        />
        <div className={styles.petPhotoGlow} />
      </motion.div>

      <motion.div
        className={`${styles.petPhoto} ${styles.petCat}`}
        style={{ y: catY }}
        aria-hidden="true"
      >
        <Image
          src="/images/cat.png"
          alt=""
          fill
          sizes="190px"
          className={styles.petImg}
        />
        <div className={styles.petPhotoGlowOrange} />
      </motion.div>

      {/* ── Main content ─────────────────────────────────────────── */}
      <div className={styles.container}>
        <motion.div
          className={styles.content}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={containerVariants}
        >

          {/* Trust badges */}
          <motion.div className={styles.badges} variants={itemVariants}>
            {BADGES.map((b, i) => (
              <motion.span
                key={b.label}
                className={`${styles.badge} ${'accent' in b && b.accent === 'orange' ? styles.badgeOrange : ''}`}
                custom={i}
                variants={badgeVariants}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              >
                <span className={styles.badgeIcon}>{b.icon}</span>
                {b.label}
              </motion.span>
            ))}
          </motion.div>

          {/* Headline */}
          <motion.h2
            id="cta-heading"
            className={styles.headline}
            variants={itemVariants}
          >
            Seu pet merece o{' '}
            <span className={styles.headlineAccent}>melhor cuidado.</span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p className={styles.subtitle} variants={itemVariants}>
            Agende uma consulta e conte com uma equipe preparada para cuidar da
            saúde e do bem-estar do seu melhor amigo.
          </motion.p>

          {/* CTA buttons */}
          <motion.div className={styles.ctaRow} variants={itemVariants}>
            <motion.a
              href={scheduleHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
            >
              <span className={styles.whatsappIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </span>
              Agendar pelo WhatsApp
            </motion.a>

            <motion.a
              href={talkHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 340, damping: 22 }}
            >
              Falar com a Clínica
            </motion.a>
          </motion.div>

          {/* Social proof line */}
          <motion.p className={styles.proofLine} variants={itemVariants}>
            <span className={styles.proofDot} aria-hidden="true" />
            Mais de <strong>2.000 pets</strong> atendidos com excelência
          </motion.p>

        </motion.div>
      </div>
    </section>
  );
}
