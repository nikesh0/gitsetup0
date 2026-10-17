import styles from './Home.module.css'
import heroImage from '../assets/hero1.png'

export default function Hero() {
  return (
    <section className={`${styles.section} ${styles.hero}`} id="home" aria-labelledby="hero-title">
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>Find your next escape</p>
        <h1 className={styles.heroTitle} id="hero-title">
          The world is waiting. <span>Go see it.</span>
        </h1>
        <p className={styles.heroText}>
          Discover inspiring places, thoughtful travel services, and practical ideas for
          making every journey memorable.
        </p>
        <a className={styles.ctaButton} href="#services">Explore our services</a>
      </div>
      <img
        className={styles.heroImage}
        src={heroImage}
        alt="Mountain peaks and evergreen trees reflected in a clear alpine lake"
      />
    </section>
  )
}
