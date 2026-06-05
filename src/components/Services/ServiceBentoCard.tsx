'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import type { Service } from './types';
import styles from './Services.module.css';

interface ServiceBentoCardProps {
  service: Service;
}

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ServiceBentoCard({ service }: ServiceBentoCardProps) {
  const isOrange = service.accentColor === 'orange-500';

  return (
    <motion.article
      className={`${styles.card} ${styles[`card--${service.size}`]}`}
      variants={cardVariants}
      whileHover="hovered"
      aria-label={service.title}
    >
      {/* Image layer */}
      <div className={styles.cardImageWrap}>
        <motion.div
          className={styles.cardImageInner}
          variants={{ hovered: { scale: 1.06 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.cardImage}
          />
        </motion.div>

        {/* Gradient overlay */}
        <div className={`${styles.cardOverlay} ${isOrange ? styles.cardOverlayOrange : ''}`} aria-hidden="true" />
      </div>

      {/* Badge */}
      {service.badge && (
        <motion.div
          className={`${styles.cardBadge} ${isOrange ? styles.cardBadgeOrange : ''}`}
          variants={{ hovered: { y: -2, scale: 1.04 } }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          {service.badge}
        </motion.div>
      )}

      {/* Text */}
      <div className={styles.cardContent}>
        <motion.h3
          className={styles.cardTitle}
          variants={{ hovered: { y: -2 } }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {service.title}
        </motion.h3>
        <motion.p
          className={styles.cardDescription}
          variants={{ hovered: { opacity: 1, y: 0 } }}
          initial={{ opacity: 0.85, y: 4 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {service.description}
        </motion.p>

        {/* Accent line */}
        <motion.div
          className={`${styles.cardLine} ${isOrange ? styles.cardLineOrange : ''}`}
          variants={{ hovered: { scaleX: 1 } }}
          initial={{ scaleX: 0 }}
          style={{ originX: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />
      </div>
    </motion.article>
  );
}
