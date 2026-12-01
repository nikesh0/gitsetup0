import Navigation from '../components/Navigation'
import styles from './Home.module.css'

const dishes = [
  {
    name: 'Saffron risotto',
    price: '$24',
    note: 'Arborio rice, roasted squash, pecorino',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Heritage steak',
    price: '$38',
    note: 'Charred greens, bone marrow butter',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Garden harvest bowl',
    price: '$18',
    note: 'Seasonal greens, citrus, toasted seeds',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
]

const chefs = [
  { name: 'Maya Chen', role: 'Executive chef', origin: 'Taipei & Lyon' },
  { name: 'Leo Hart', role: 'Pastry chef', origin: 'Portland' },
]

export default function Home() {
  return (
    <div className={styles.page}>
      <Navigation />

      <main>
        <section className={styles.hero} id="home">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Neighborhood kitchen · est. 2014</p>
            <h1>Food that tastes like it came from the garden this morning.</h1>
            <p className={styles.lede}>
              Harvest Table is a seasonal restaurant in the city center. We cook
              with local farms, wood fire, and a short, changing menu.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#menu">
                View tonight&apos;s menu
              </a>
              <a className={styles.ghost} href="#contact">
                Book a table
              </a>
            </div>
          </div>
          <div className={styles.heroImageWrap}>
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80"
              alt="Plated restaurant dishes on a wooden table"
            />
          </div>
        </section>

        <section className={styles.menu} id="menu">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>This week</p>
            <h2>A few plates we are proud of</h2>
          </div>
          <div className={styles.grid}>
            {dishes.map((dish) => (
              <article className={styles.card} key={dish.name}>
                <img src={dish.image} alt={dish.name} />
                <div className={styles.cardBody}>
                  <div className={styles.cardTitle}>
                    <h3>{dish.name}</h3>
                    <span>{dish.price}</span>
                  </div>
                  <p>{dish.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.story} id="story">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80"
            alt="Chef plating a dish in the kitchen"
          />
          <div>
            <p className={styles.eyebrow}>Our story</p>
            <h2>We cook like a dinner party, not a factory.</h2>
            <p>
              The kitchen started as a weekend supper club. Today we still buy
              from the same farms, bake our bread, and change the menu when the
              market does. Come for a long lunch or a late table for two.
            </p>
          </div>
        </section>

        <section className={styles.chefs} id="chefs">
          <div className={styles.sectionHead}>
            <p className={styles.eyebrow}>The kitchen</p>
            <h2>Chefs at the pass</h2>
          </div>
          <div className={styles.chefRow}>
            {chefs.map((chef) => (
              <article className={styles.chefCard} key={chef.name}>
                <h3>{chef.name}</h3>
                <p>{chef.role}</p>
                <span>{chef.origin}</span>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.contact} id="contact">
          <div>
            <p className={styles.eyebrow}>Reservations</p>
            <h2>Save a seat at Harvest Table</h2>
            <p>Open Tuesday–Sunday, 11:30am–10pm. Walk-ins welcome at the bar.</p>
            <p className={styles.meta}>
              18 Oak Street · (555) 014-2210 · hello@harvesttable.example
            </p>
          </div>
          <form className={styles.form} onSubmit={(event) => event.preventDefault()}>
            <label>
              Name
              <input type="text" name="name" placeholder="Your name" required />
            </label>
            <label>
              Guests
              <input type="number" name="guests" min="1" max="12" defaultValue="2" />
            </label>
            <label>
              Date
              <input type="date" name="date" required />
            </label>
            <button type="submit">Request a table</button>
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Harvest Table · seasonal cooking in the city</p>
      </footer>
    </div>
  )
}
