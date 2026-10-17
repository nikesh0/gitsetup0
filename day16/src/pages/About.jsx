import styles from './Home.module.css'

const stats = [
  { value: 'Plan', label: 'a trip at your own pace' },
  { value: 'Explore', label: 'places beyond the usual' },
  { value: 'Connect', label: 'with local stories and people' },
  { value: 'Remember', label: 'the moments along the way' },
]

export default function About() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <p className={styles.eyebrow}>A little about us</p>
      <h2 className={styles.sectionTitle} id="about-title">Travel with more meaning</h2>
      <div className={styles.aboutContent}>
        <div>
          <p>
            Wayfarer helps curious travelers make the most of the places they visit.
            We bring useful planning tools, local recommendations, and inspiring ideas
            together so you can spend less time worrying about the details and more time
            enjoying the journey.
          </p>
          <p>
            Whether it is a weekend away or the trip of a lifetime, start with what
            excites you and let the next destination unfold from there.
          </p>
        </div>
        <div className={styles.statsGrid}>
          {stats.map((stat) => (
            <div className={styles.statCard} key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
