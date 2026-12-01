import { useState } from 'react'
import Navigation from '../components/Navigation.jsx'
import styles from './Menu.module.css'

const menuItems = [
  {
    name: 'Sunrise avocado toast',
    category: 'Breakfast',
    description: 'Sourdough, smashed avocado, chili flakes, and a squeeze of lemon.',
    price: '$12',
    rating: '4.9',
    image: 'photo-1525351484163-7529414344d8',
    alt: 'Avocado toast with fresh toppings',
    tag: 'Bestseller',
  },
  {
    name: 'Berry cloud pancakes',
    category: 'Breakfast',
    description: 'Fluffy buttermilk pancakes with seasonal berries and maple.',
    price: '$14',
    rating: '4.9',
    image: 'photo-1528207776546-365bb710ee93',
    alt: 'Pancakes served with fresh berries',
  },
  {
    name: 'Green goddess omelet',
    category: 'Breakfast',
    description: 'Free-range eggs, garden herbs, spinach, and whipped feta.',
    price: '$13',
    rating: '4.8',
    image: 'photo-1525351484163-7529414344d8',
    alt: 'Fresh breakfast with eggs and greens',
  },
  {
    name: 'Honey oat granola',
    category: 'Breakfast',
    description: 'Toasted oats, Greek yogurt, honey, and fruit from the market.',
    price: '$10',
    rating: '4.7',
    image: 'photo-1517673132405-a56a62b18caf',
    alt: 'Yogurt topped with granola and fruit',
  },
  {
    name: 'Garden harvest bowl',
    category: 'Lunch',
    description: 'Crisp greens, grains, roasted vegetables, and tahini dressing.',
    price: '$15',
    rating: '4.9',
    image: 'photo-1512621776951-a57141f2eefd',
    alt: 'Colorful garden salad bowl',
    tag: 'Fan favorite',
  },
  {
    name: 'Crispy chickpea wrap',
    category: 'Lunch',
    description: 'Spiced chickpeas, crunchy slaw, herbs, and lemon yogurt.',
    price: '$13',
    rating: '4.8',
    image: 'photo-1540420773420-3366772f4999',
    alt: 'Fresh wrap with vegetables',
  },
  {
    name: 'Tomato basil toastie',
    category: 'Lunch',
    description: 'Golden sourdough, ripe tomatoes, basil, and melted cheese.',
    price: '$12',
    rating: '4.7',
    image: 'photo-1528735602780-2552fd46c7af',
    alt: 'Toasted sandwich with fresh filling',
  },
  {
    name: 'Citrus crunch salad',
    category: 'Lunch',
    description: 'Sweet citrus, shaved fennel, greens, and toasted almonds.',
    price: '$14',
    rating: '4.8',
    image: 'photo-1512621776951-a57141f2eefd',
    alt: 'Bright green salad with fresh produce',
  },
  {
    name: 'Roasted veggie plate',
    category: 'Dinner',
    description: 'Seasonal vegetables, herby farro, and a spoon of pesto.',
    price: '$18',
    rating: '4.9',
    image: 'photo-1547592180-85f173990554',
    alt: 'Roasted vegetables and greens',
  },
  {
    name: 'Creamy lemon pasta',
    category: 'Dinner',
    description: 'Silky lemon sauce, parmesan, black pepper, and fresh parsley.',
    price: '$19',
    rating: '4.9',
    image: 'photo-1473093295043-cdd812d0e601',
    alt: 'Pasta tossed with fresh herbs',
    tag: 'Bestseller',
  },
  {
    name: 'Wild mushroom risotto',
    category: 'Dinner',
    description: 'Slow-stirred arborio rice, wild mushrooms, and aged parmesan.',
    price: '$20',
    rating: '4.8',
    image: 'photo-1476124369491-e7addf5db371',
    alt: 'Creamy mushroom risotto',
  },
  {
    name: 'Market veggie burger',
    category: 'Dinner',
    description: 'House-made patty, crunchy greens, pickles, and soft bun.',
    price: '$18',
    rating: '4.7',
    image: 'photo-1520072959219-c595dc870360',
    alt: 'Vegetable burger with fresh greens',
  },
  {
    name: 'Chocolate oat brownie',
    category: 'Dessert',
    description: 'Rich cocoa, toasted oats, and a little flaky sea salt.',
    price: '$8',
    rating: '4.9',
    image: 'photo-1606313564200-e75d5e30476c',
    alt: 'Chocolate brownie dessert',
    tag: 'A little treat',
  },
  {
    name: 'Strawberry shortcake',
    category: 'Dessert',
    description: 'Soft vanilla cake, fresh strawberries, and cloud-like cream.',
    price: '$9',
    rating: '5.0',
    image: 'photo-1464349095431-e9a21285b5f3',
    alt: 'Strawberry cake with cream',
  },
  {
    name: 'Lemon olive oil cake',
    category: 'Dessert',
    description: 'Bright lemon, fruity olive oil, and a dusting of sugar.',
    price: '$8',
    rating: '4.8',
    image: 'photo-1519915028121-7d3463d20b13',
    alt: 'Slice of lemon cake',
  },
  {
    name: 'Peachy chia pudding',
    category: 'Dessert',
    description: 'Vanilla chia, ripe peaches, and crunchy toasted coconut.',
    price: '$8',
    rating: '4.7',
    image: 'photo-1490474418585-ba9bad8fd0ea',
    alt: 'Fresh fruit and chia pudding',
  },
  {
    name: 'Mango sunshine smoothie',
    category: 'Drinks',
    description: 'Mango, banana, orange, and a splash of coconut water.',
    price: '$7',
    rating: '4.9',
    image: 'photo-1505252585461-04db1eb84625',
    alt: 'Fresh mango smoothie',
    tag: 'Feel-good pick',
  },
  {
    name: 'Iced matcha latte',
    category: 'Drinks',
    description: 'Ceremonial green tea whisked smooth with your choice of milk.',
    price: '$6',
    rating: '4.8',
    image: 'photo-1515823064-d6e0c04616a7',
    alt: 'Iced green matcha drink',
  },
  {
    name: 'Strawberry basil fizz',
    category: 'Drinks',
    description: 'Fresh strawberries, garden basil, and sparkling soda.',
    price: '$6',
    rating: '4.8',
    image: 'photo-1513558161293-cdaf765edfd7',
    alt: 'Refreshing strawberry drink',
  },
  {
    name: 'Cold brew cloud',
    category: 'Drinks',
    description: 'Slow-steeped coffee topped with a silky oat milk cloud.',
    price: '$6',
    rating: '4.7',
    image: 'photo-1461023058943-07fcbe16d735',
    alt: 'Cold brew coffee served over ice',
  },
]

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Drinks']

function Menu() {
  const [activeCategory, setActiveCategory] = useState('All')
  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory)

  return (
    <div className={styles.page}>
      <Navigation />
      <main className={styles.main}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>Fresh from our kitchen</p>
          <h1>Made for your <span>good mood.</span></h1>
          <p className={styles.subtitle}>
            A little something for every craving. Everything is made fresh,
            with ingredients we feel good about.
          </p>
          <div className={styles.menuMeta}>
            <span><span className={styles.openDot} /> Open today, 8am – 9pm</span>
            <span>Made with love, served all day</span>
          </div>
        </header>

        <section className={styles.menu} aria-labelledby="menu-heading">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.eyebrow}>Find your favorite</p>
              <h2 id="menu-heading">Our menu</h2>
            </div>
            <p className={styles.itemCount}>{filteredItems.length} delicious things</p>
          </div>

          <div className={styles.filters} aria-label="Filter menu by category">
            {categories.map((category) => (
              <button
                aria-pressed={activeCategory === category}
                className={activeCategory === category ? styles.activeFilter : styles.filter}
                key={category}
                onClick={() => setActiveCategory(category)}
                type="button"
              >
                {category}
              </button>
            ))}
          </div>

          <div className={styles.grid}>
            {filteredItems.map((item) => (
              <article className={styles.card} key={item.name}>
                <div className={styles.imageWrap}>
                  <img
                    alt={item.alt}
                    loading="lazy"
                    src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=800&q=80`}
                  />
                  {item.tag && <span className={styles.tag}>{item.tag}</span>}
                  <span className={styles.rating}>★ {item.rating}</span>
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.cardHeading}>
                    <div>
                      <p className={styles.cardCategory}>{item.category}</p>
                      <h3>{item.name}</h3>
                    </div>
                    <strong>{item.price}</strong>
                  </div>
                  <p className={styles.description}>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default Menu
