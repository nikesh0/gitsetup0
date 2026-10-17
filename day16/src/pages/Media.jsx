import styles from './Home.module.css'

const mediaItems = [
  {
    title: 'The art of traveling slowly',
    description: 'Simple ways to leave room for the unexpected and enjoy the journey.',
    type: 'Travel journal',
  },
  {
    title: 'A weekend in the mountains',
    description: 'A short guide to fresh air, scenic trails, and cozy evenings.',
    type: 'Destination guide',
  },
  {
    title: 'Pack light, travel well',
    description: 'A practical checklist for taking what you need and leaving the rest.',
    type: 'Travel tips',
  },
  {
    title: 'Meet the people behind the place',
    description: 'Why local stories can make a destination feel like it is yours.',
    type: 'Stories',
  },
]

export default function Media() {
  return (
    <section className={styles.section} id="media" aria-labelledby="media-title">
      <p className={styles.eyebrow}>Stories and inspiration</p>
      <h2 className={styles.sectionTitle} id="media-title">
        A little inspiration for the road
      </h2>
      <ul className={styles.mediaList}>
        {mediaItems.map((item) => (
          <li className={styles.mediaItem} key={item.title}>
            <span className={styles.mediaType}>{item.type}</span>
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
