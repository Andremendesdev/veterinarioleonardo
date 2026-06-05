'use client';

import { useEffect, useState } from 'react';
import styles from './Hero.module.css';

export default function MobileHeroBg() {
  const [inHero, setInHero] = useState(true);

  useEffect(() => {
    const hero = document.getElementById('inicio');
    if (!hero) return;

    const HIDE_AT = 0.48;

    const update = () => {
      const { bottom } = hero.getBoundingClientRect();
      setInHero(bottom > window.innerHeight * HIDE_AT);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <>
      <div
        className={styles.heroBgFundo2}
        data-visible={inHero}
        aria-hidden="true"
      />
      <div
        className={styles.mobileBg}
        data-visible={inHero}
        aria-hidden="true"
      />
    </>
  );
}
