import { useState } from 'react'
import styles from './Navigation.module.css'
import { Link } from 'react-router-dom'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/story', label: 'Our Story' },
  { href: '/chefs', label: 'Chefs' },
  { href: '/contact', label: 'Contact' },
]

export default function Navigation() {
  const [open, setOpen] = useState(false)

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Primary">
        <Link to="/" className={styles.logo}>
          Harvest Table
        </Link>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={open}
          aria-controls="primary-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className={styles.menuIcon} data-open={open} />
          <span className={styles.srOnly}>{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <ul id="primary-menu" className={`${styles.links} ${open ? styles.linksOpen : ''}`}>
          {links.map((link) => (
            <li key={link.href}>
              <Link to={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link className={styles.login} to="/login" onClick={() => setOpen(false)}>
              Log in
            </Link>
          </li>
          <li>
            <a className={styles.cta} href="#contact" onClick={() => setOpen(false)}>
              Reserve a table
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
