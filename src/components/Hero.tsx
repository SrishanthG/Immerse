import type { ReactElement } from 'react';
import { Link } from 'react-router';
import styles from '../styles/Hero.module.css';

function Hero(): ReactElement {
  return (
    <section className={styles.hero} aria-label='Hero'>
      <div>
        <h1 className={styles.headingIntro}>A better solution to</h1>
        <h1 className={styles.headingMain}>Language Immersion</h1>
        <p className={styles.description}>
          Immerse is a free platform that recommends language learners
          various media based on their level and interests. We have over
          [insert number here] movies, TV shows, and so much more. Try it out for yourself today!
        </p>
        <Link to='/auth/sign-up' className={styles.getStarted}>Get Started Today!</Link>
      </div>
    </section>
  );
}

export default Hero;
