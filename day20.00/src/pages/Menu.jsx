import Navigation from '../components/Navigation'
import styles from './Menu.module.css'

const foodItems = [
  {
    name: 'Saffron risotto',
    price: '$24',
    category: 'Mains',
    note: 'Arborio rice, roasted squash, pecorino',
    image:
      'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Heritage steak',
    price: '$38',
    category: 'Mains',
    note: 'Charred greens, bone marrow butter',
    image:
      'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Garden harvest bowl',
    price: '$18',
    category: 'Starters',
    note: 'Seasonal greens, citrus, toasted seeds',
    image:
      'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Wood-fired mushroom pizza',
    price: '$22',
    category: 'Mains',
    note: 'Wild mushrooms, taleggio, thyme oil',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Seared salmon',
    price: '$29',
    category: 'Mains',
    note: 'Fennel salad, brown butter, lemon',
    image:
      'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Mushroom ravioli',
    price: '$21',
    category: 'Mains',
    note: 'Porcini filling, sage, browned butter',
    image:
      'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Roasted tomato soup',
    price: '$12',
    category: 'Starters',
    note: 'San Marzano tomatoes, basil oil, sourdough',
    image:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Caesar salad',
    price: '$14',
    category: 'Starters',
    note: 'Little gem, anchovy dressing, croutons',
    image:
      'https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Lamb chops',
    price: '$36',
    category: 'Mains',
    note: 'Mint yogurt, grilled eggplant, sumac',
    image:
      'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Herb roast chicken',
    price: '$26',
    category: 'Mains',
    note: 'Crisp skin, pan juices, roasted potatoes',
    image:
      'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Burrata plate',
    price: '$16',
    category: 'Starters',
    note: 'Peak tomatoes, olive oil, grilled bread',
    image:
      'https://images.unsplash.com/photo-1608897013039-887f21dba900?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Tuna tartare',
    price: '$19',
    category: 'Starters',
    note: 'Avocado, sesame, citrus, wonton crisps',
    image:
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Harvest burger',
    price: '$20',
    category: 'Mains',
    note: 'Dry-aged beef, cheddar, pickles, fries',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Truffle pasta',
    price: '$28',
    category: 'Mains',
    note: 'Tagliatelle, black truffle, parmesan',
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Grilled market vegetables',
    price: '$15',
    category: 'Starters',
    note: 'Charred squash, peppers, herb yogurt',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Crispy fish and chips',
    price: '$23',
    category: 'Mains',
    note: 'Beer batter, tartar sauce, malt vinegar',
    image:
      'https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Duck confit',
    price: '$32',
    category: 'Mains',
    note: 'Crisp leg, lentils, orange gastrique',
    image:
      'https://images.unsplash.com/photo-1432139509613-5c619acf891c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Dark chocolate tart',
    price: '$12',
    category: 'Desserts',
    note: 'Sea salt, whipped cream, espresso',
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Lemon panna cotta',
    price: '$11',
    category: 'Desserts',
    note: 'Vanilla cream, citrus, shortbread',
    image:
      'https://images.unsplash.com/photo-1488477182946-8597d863a4da?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Berry crumble',
    price: '$11',
    category: 'Desserts',
    note: 'Seasonal berries, oat topping, ice cream',
    image:
      'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&w=800&q=80',
  },
]

export default function Menu() {
  return (
    <div className={styles.page}>
      <Navigation />

      <main>
        <section className={styles.intro}>
          <p className={styles.eyebrow}>Full menu</p>
          <h1>Twenty plates from the kitchen tonight.</h1>
          <p className={styles.lede}>
            Starters, wood-fired mains, and a few sweets. Prices change with
            the market; this is our current list of favorites.
          </p>
        </section>

        <section className={styles.menu} aria-label="Food menu">
          <div className={styles.grid}>
            {foodItems.map((item) => (
              <article className={styles.card} key={item.name}>
                <img src={item.image} alt={item.name} />
                <div className={styles.cardBody}>
                  <p className={styles.category}>{item.category}</p>
                  <div className={styles.cardTitle}>
                    <h2>{item.name}</h2>
                    <span>{item.price}</span>
                  </div>
                  <p>{item.note}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Harvest Table · seasonal cooking in the city</p>
      </footer>
    </div>
  )
}
