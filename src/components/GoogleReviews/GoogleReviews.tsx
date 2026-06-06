'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ReviewCard from './ReviewCard';
import RateOnGoogleCard from './RateOnGoogleCard';
import StarRating from './StarRating';
import { GOOGLE_RATING, reviews } from './reviewsData';
import styles from './GoogleReviews.module.css';

const headerVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const marqueeItems = [...reviews.map((review) => ({ type: 'review' as const, review })), { type: 'rate' as const }];

export default function GoogleReviews() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-60px' });

  return (
    <section
      id="avaliacoes"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="reviews-title"
    >
      <div className={styles.blobContainer} aria-hidden="true">
        <div className={`${styles.blob} ${styles.blob1}`} />
        <div className={`${styles.blob} ${styles.blob2}`} />
      </div>

      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={headerVariants}
        >
          <span className={styles.badge}>Avaliações no Google</span>
          <h2 id="reviews-title" className={styles.title}>
            O que nossos clientes <span>dizem</span>
          </h2>
          <p className={styles.subtitle}>
            Experiências reais de tutores que confiam no cuidado da nossa clínica.
          </p>

          <div className={styles.summary}>
            <span className={styles.summaryScore}>{GOOGLE_RATING.average}</span>
            <div className={styles.summaryMeta}>
              <StarRating rating={5} />
              <p className={styles.summaryText}>
                Baseado em <strong>{GOOGLE_RATING.total}+</strong> avaliações no Google
              </p>
            </div>
          </div>
        </motion.header>
      </div>

      <div className={styles.marqueeViewport}>
        <div className={styles.marqueeFadeLeft} aria-hidden="true" />
        <div className={styles.marqueeFadeRight} aria-hidden="true" />

        <div className={styles.marqueeTrack}>
          {[0, 1].map((set) => (
            <div key={set} className={styles.marqueeSet} aria-hidden={set === 1}>
              {marqueeItems.map((item) =>
                item.type === 'review' ? (
                  <ReviewCard key={`${set}-${item.review.id}`} review={item.review} />
                ) : (
                  <RateOnGoogleCard key={`${set}-rate`} />
                ),
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
