import React from 'react'
import styles from '../Nav/Navigation.module.css'
export default function Navigation() {
    let list= ["Home","About","Services","Contact","Blog","FAQ","Support",'Privacy Policy','Terms of Service'];
  return (
    <div>
      <ul className={styles.listItems}>
        {list.map(item => (
            <li key={item} className={styles.listItem}>{item}</li>
        ))}
      </ul>
    </div>
  )
}
