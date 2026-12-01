import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { products } from './data/products'
import {
  addToCart,
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartSubtotal,
} from './slices/cartSlice'
import './App.css'

const categories = ['All', ...new Set(products.map((product) => product.category))]

function formatPrice(price) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(price)
}

function Header() {
  const itemCount = useSelector(selectCartCount)

  return (
    <header className="topbar">
      <a className="brand" href="#" aria-label="Morrow home">
        <span className="brand-mark">m</span>
        <span>morrow<span className="brand-period">.</span></span>
      </a>
      <p className="topbar-note">Thoughtful things for everyday life</p>
      <a className="bag-link" href="#your-bag">
        Your bag <span className="bag-count">{itemCount}</span>
      </a>
    </header>
  )
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className={`product-art ${product.artClass}`} aria-hidden="true">
        <span>{product.emoji}</span>
        <span className="art-label">{product.artLabel}</span>
      </div>
      <div className="product-info">
        <div>
          <p className="product-category">{product.category}</p>
          <h3>{product.name}</h3>
          <p className="product-description">{product.description}</p>
        </div>
        <div className="product-buy-row">
          <span className="product-price">{formatPrice(product.price)}</span>
          <button className="add-button" onClick={() => onAdd(product.id)}>
            Add <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>
    </article>
  )
}

function CartPanel({ onOrderPlaced }) {
  const dispatch = useDispatch()
  const cartItems = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6
  const total = subtotal + shipping

  return (
    <aside className="cart-panel" id="your-bag">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">YOUR SELECTION</p>
          <h2>Your bag <span className="cart-heading-count">{cartItems.length}</span></h2>
        </div>
        {cartItems.length > 0 && (
          <button
            className="text-button"
            onClick={() => {
              dispatch(clearCart())
              onOrderPlaced('')
            }}
          >
            Clear
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <span className="empty-cart-icon" aria-hidden="true">✳</span>
          <h3>Your bag is taking a breather</h3>
          <p>Add something you love and it&apos;ll show up here.</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(({ product, quantity }) => (
              <div className="cart-item" key={product.id}>
                <div className={`cart-item-art ${product.artClass}`} aria-hidden="true">
                  {product.emoji}
                </div>
                <div className="cart-item-details">
                  <div className="cart-item-title">
                    <div>
                      <h3>{product.name}</h3>
                      <p>{formatPrice(product.price)}</p>
                    </div>
                    <button
                      className="remove-button"
                      aria-label={`Remove ${product.name} from bag`}
                      onClick={() => dispatch(removeFromCart(product.id))}
                    >
                      ×
                    </button>
                  </div>
                  <div className="quantity-control" aria-label={`${product.name} quantity`}>
                    <button
                      aria-label={`Decrease ${product.name} quantity`}
                      onClick={() => dispatch(decrementQuantity(product.id))}
                    >
                      −
                    </button>
                    <span>{quantity}</span>
                    <button
                      aria-label={`Increase ${product.name} quantity`}
                      onClick={() => dispatch(incrementQuantity(product.id))}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span><span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
            </div>
            {subtotal > 0 && subtotal < 75 && (
              <p className="shipping-hint">Add {formatPrice(75 - subtotal)} more for free shipping.</p>
            )}
            <div className="summary-row total-row">
              <span>Total</span><span>{formatPrice(total)}</span>
            </div>
            <button
              className="checkout-button"
              onClick={() => {
                dispatch(clearCart())
                onOrderPlaced('Your demo order is all set. Thanks for trying the Redux shop!')
              }}
            >
              Place demo order <span aria-hidden="true">→</span>
            </button>
            <p className="demo-note">Demo only — no payment or shipping details needed.</p>
          </div>
        </>
      )}
    </aside>
  )
}

export default function App() {
  const dispatch = useDispatch()
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [notice, setNotice] = useState('')
  const cartCount = useSelector(selectCartCount)

  const visibleProducts = products.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory
    const matchesSearch = `${product.name} ${product.description} ${product.category}`
      .toLowerCase()
      .includes(search.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })

  function handleAdd(productId) {
    dispatch(addToCart(productId))
    setNotice('')
  }

  return (
    <div className="app-shell">
      <Header />
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">THE EVERYDAY EDIT · NO. 04</p>
            <h1>A little more<br />lovely, every day.</h1>
            <p className="hero-description">
              Useful, considered objects for the small rituals that make a day.
              Pick a favorite and see your bag update instantly.
            </p>
            <a className="hero-link" href="#shop">Explore the collection <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-sun" />
            <span className="hero-emoji">☕</span>
            <span className="hero-art-caption">MADE FOR SLOW MORNINGS</span>
            <span className="hero-art-number">04</span>
          </div>
        </section>

        <section className="shop-layout" id="shop">
          <div className="catalog">
            <div className="section-heading">
              <div>
                <p className="eyebrow">GOOD THINGS, WELL MADE</p>
                <h2>The collection <span className="result-count">{visibleProducts.length} pieces</span></h2>
              </div>
              <label className="search-box">
                <span aria-hidden="true">⌕</span>
                <input
                  type="search"
                  placeholder="Find your thing"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  aria-label="Search products"
                />
              </label>
            </div>

            <div className="category-list" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`category-button${activeCategory === category ? ' active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={activeCategory === category}
                >
                  {category}
                </button>
              ))}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAdd={handleAdd} />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <span aria-hidden="true">⌕</span>
                <h3>No pieces found</h3>
                <p>Try a different search or category.</p>
              </div>
            )}
          </div>

          <CartPanel onOrderPlaced={setNotice} />
        </section>

        <section className="redux-note" aria-label="What this demo teaches">
          <div className="redux-note-icon" aria-hidden="true">↗</div>
          <div>
            <p className="eyebrow">A REDUX TOOLKIT DEMO</p>
            <h2>One store, shared everywhere.</h2>
            <p>
              Product cards dispatch actions to update the cart. The header and bag
              read the same Redux state, while selectors calculate item count and totals.
            </p>
          </div>
          <div className="redux-concepts">
            <span><b>01</b> Actions</span>
            <span><b>02</b> Reducers</span>
            <span><b>03</b> Selectors</span>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span>morrow<span className="brand-period">.</span></span>
        <span>Good things for the everyday.</span>
      </footer>
      {notice && (
        <div className="toast" role="status">
          <span aria-hidden="true">✓</span> {notice}
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {cartCount} {cartCount === 1 ? 'item' : 'items'} in your bag
      </span>
    </div>
  )
}
