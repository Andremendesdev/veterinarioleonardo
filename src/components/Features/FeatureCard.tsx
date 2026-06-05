'use client';

import { motion } from 'framer-motion';
import AnimatedCounter from '../shared/AnimatedCounter';
import FeatureIcon from './FeatureIcon';
import type { Feature } from './types';
import styles from './Features.module.css';

interface FeatureCardProps {
  feature: Feature;
}

export default function FeatureCard({ feature }: FeatureCardProps) {
  return (
    <motion.article
      className={`${styles.card} ${feature.id === '24h' ? styles.cardOrange : ''}`}
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
        },
      }}
      whileHover={{ y: -6, scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      <div className={styles.cardGlow} aria-hidden="true" />

      <motion.div
        className={styles.iconWrap}
        whileHover={{ scale: 1.08, rotate: -3 }}
        transition={{ type: 'spring', stiffness: 400, damping: 14 }}
      >
        <FeatureIcon name={feature.icon} className={styles.icon} />
        {feature.highlight && (
          <AnimatedCounter
            value={feature.highlight}
            suffix="h"
            className={styles.counter}
            suffixClassName={styles.counterSuffix}
          />
        )}
      </motion.div>

      <h3 className={styles.cardTitle}>{feature.title}</h3>
      <p className={styles.cardDescription}>{feature.description}</p>
    </motion.article>
  );
}
