import styles from './Home.module.css'

const services = [
  {
    title: 'Trip planning',
    description: 'Turn your ideas into a thoughtful itinerary that fits your pace and budget.',
  },
  {
    title: 'Local stays',
    description: 'Find welcoming places to stay, from quiet retreats to city hideaways.',
  },
  {
    title: 'Guided experiences',
    description: 'Explore with local guides who know the stories behind every stop.',
  },
  {
    title: 'Travel support',
    description: 'Get helpful recommendations and practical tips before you set off.',
  },
]

export default function Services() {
  return (
    <section className={styles.section} id="services" aria-labelledby="services-title">
      <p className={styles.eyebrow}>Make it your kind of trip</p>
      <h2 className={styles.sectionTitle} id="services-title">Travel, made easier</h2>
      <div className={styles.serviceGrid}>
        {services.map((service) => (
          <article className={styles.serviceCard} key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
