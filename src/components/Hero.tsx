import styles from '../styles/Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero} aria-label='Hero'>
      <div>
        <h1>A better solution to</h1>
        <h1>Language Immersion</h1>
        <p className={styles.description}>
          Immerse is a free platform that recommends language learners
          various media based on their level and interests. We have over
          [insert number here] movies, TV shows, and so much more. Try it out for yourself today!
        </p>
        <a href="#" className={styles.getStarted}>Get Started Today!</a>
      </div>
    </section>
  );
}

export default Hero
