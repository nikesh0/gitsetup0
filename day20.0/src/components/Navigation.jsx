import { Link, useLocation } from 'react-router-dom'
import styles from './Navigation.module.css'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Our menu', href: '/menu' },
  { label: 'Our story', href: '/#story' },
  { label: 'Sign in', href: '/login' },
]

export default function Navigation() {
  const { pathname } = useLocation()

  return (
    <header className={styles.header} id="home">
      <div className={styles.navigation}>
        <Link className={styles.brand} to="/" aria-label="Goodkind home">
          <span className={styles.brandMark} aria-hidden="true">g</span>
          <span>goodkind<span className={styles.brandPeriod}>.</span></span>
        </Link>

        <nav className={styles.navLinks} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              className={link.label !== 'Our story' && link.href === pathname ? styles.currentLink : ''}
              to={link.href}
              key={link.label}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link className={styles.cartButton} to="/menu" aria-label="Browse the menu">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M4 5h2l2.1 9.1a2 2 0 0 0 2 1.5h7.6a2 2 0 0 0 1.9-1.4L21 8H7" />
              <circle cx="10" cy="19" r="1.2" />
              <circle cx="18" cy="19" r="1.2" />
            </svg>
          </Link>
          <Link className={styles.orderButton} to="/menu">
            Order now <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </header>
  )
}