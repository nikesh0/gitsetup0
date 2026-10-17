import React from 'react'
import styles from './NavBar.module.css'


export default function NavBar() {
  const navItems = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Media', href: '#media' },
    { label: 'Services', href: '#services' },
    { label: 'Login', href: '#login' },
  ]

  return (
    <nav className={styles.navigation}>
      <a className={styles.brand} href="#hero">Creative Studio</a>
      <ul className={styles.navitems}>
        {navItems.map((item) => (
          <li key={item.href} className={styles.navitem}>
            <a className={styles.navlink} href={item.href}>
              {item.label}
            </a>
          </li>
        ))}
        </ul>
    </nav>
  )
}
