import { useState } from 'react'
import styles from './Home.module.css'

export default function Login() {
  const [notice, setNotice] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setNotice('This demo form is ready to connect to an authentication service.')
  }

  return (
    <section className={styles.section} id="login" aria-labelledby="login-title">
      <p className={styles.eyebrow}>Welcome back</p>
      <h2 className={styles.sectionTitle} id="login-title">Sign in to your account</h2>
      <p className={styles.loginIntro}>
        Save your favorite places and keep your travel plans together.
      </p>
      <form className={styles.loginForm} onSubmit={handleSubmit}>
        <label className={styles.formGroup} htmlFor="email">
          Email address
          <input
            className={styles.input}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
        <label className={styles.formGroup} htmlFor="password">
          Password
          <input
            className={styles.input}
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
        </label>
        <button className={styles.submitButton} type="submit">Sign in</button>
        <p className={styles.formNotice} aria-live="polite">{notice}</p>
        <p className={styles.demoNote}>
          This is a front-end demo; it does not authenticate or store your credentials.
        </p>
      </form>
    </section>
  )
}
