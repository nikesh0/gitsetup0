import Navigation from '../components/Navigation.jsx'
import styles from './Home.module.css'

const dishes = [
  {
    name: 'Creamy avocado toast',
    category: 'Breakfast',
    rating: '4.9',
    price: '$12.50',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Avocado toast topped with fresh ingredients',
  },
  {
    name: 'Garden harvest bowl',
    category: 'Lunch',
    rating: '4.8',
    price: '$15.00',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Colorful bowl of fresh vegetables and greens',
  },
  {
    name: 'Sunday berry pancakes',
    category: 'Breakfast',
    rating: '5.0',
    price: '$13.50',
    image:
      'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=900&q=85',
    imageAlt: 'Stack of pancakes with berries',
  },
]

const categories = ['All dishes', 'Breakfast', 'Lunch', 'Dinner', 'Desserts']

function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={styles.starIcon}>
      <path d="m10 1.8 2.5 5.1 5.6.8-4.1 4 .9 5.6-4.9-2.7-5 2.7 1-5.6-4.1-4 5.6-.8L10 1.8Z" />
    </svg>
  )
}

export default function Home() {
  return (
    <div className={styles.page}>
      <Navigation />

      <main>
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              Fresh, local, and made with love
            </p>
            <h1 id="hero-title">
              Good food.
              <br />
              <span>Good mood.</span>
            </h1>
            <p className={styles.heroDescription}>
              Thoughtful ingredients, feel-good flavors, and a little something
              delicious for every day.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#menu">
                Explore our menu
                <span aria-hidden="true">↗</span>
              </a>
              <a className={styles.textLink} href="#story">
                Our story <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className={styles.socialProof}>
              <div className={styles.avatarStack} aria-hidden="true">
                <span>J</span>
                <span>M</span>
                <span>A</span>
                <span>+</span>
              </div>
              <div>
                <div className={styles.reviewStars} aria-label="Rated 4.9 out of 5">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <strong>4.9</strong>
                </div>
                <p>Loved by 2,000+ happy eaters</p>
              </div>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroImageFrame}>
              <img
                className={styles.heroImage}
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1400&q=90"
                alt="Fresh, colorful salad bowl topped with herbs"
              />
            </div>
            <div className={styles.floatingNote}>
              <span className={styles.noteIcon} aria-hidden="true">
                ✳
              </span>
              <div>
                <strong>Made fresh daily</strong>
                <span>Always the good stuff</span>
              </div>
            </div>
            <div className={styles.deliveryBadge}>
              <span aria-hidden="true">⌁</span>
              <strong>Goodness<br />on its way</strong>
            </div>
            <span className={styles.heroSparkle} aria-hidden="true">✳</span>
          </div>
        </section>

        <section className={styles.menuSection} id="menu" aria-labelledby="menu-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>A little bit of delicious</p>
              <h2 id="menu-title">The good stuff</h2>
            </div>
            <a className={styles.viewAll} href="#menu">
              View full menu <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.categoryList} aria-label="Menu categories">
            {categories.map((category, index) => (
              <a
                className={index === 0 ? styles.activeCategory : styles.category}
                href="#menu"
                key={category}
              >
                {category}
              </a>
            ))}
          </div>

          <div className={styles.dishGrid}>
            {dishes.map((dish) => (
              <article className={styles.dishCard} key={dish.name}>
                <a className={styles.dishImageLink} href="#menu" aria-label={`Explore ${dish.name}`}>
                  <img src={dish.image} alt={dish.imageAlt} />
                  <span className={styles.dishRating}>
                    <StarIcon /> {dish.rating}
                  </span>
                  <span className={styles.addButton} aria-hidden="true">+</span>
                </a>
                <div className={styles.dishDetails}>
                  <div>
                    <p>{dish.category}</p>
                    <h3>{dish.name}</h3>
                  </div>
                  <strong>{dish.price}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.storyStrip} id="story">
          <span className={styles.storyIcon} aria-hidden="true">✳</span>
          <p>
            Good food starts with good people. <span>We know our farmers by name.</span>
          </p>
          <a href="#menu">Get to know us <span aria-hidden="true">→</span></a>
        </section>
      </main>
    </div>
  )
}
