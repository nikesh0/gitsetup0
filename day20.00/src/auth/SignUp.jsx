import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './SignUp.module.css'

export default function SignUp() {
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    try {
      localStorage.setItem(
        'harvestTableUser',
        JSON.stringify({ name: form.name, email: form.email }),
      )
      setMessage('Your account details have been saved.')
    } catch {
      setMessage('Unable to save your account details. Please try again.')
    }
  }

  return (
    <div className={styles.screen}>
      <aside className={styles.brand} aria-hidden="true">
        <p className={styles.kicker}>Harvest Table</p>
        <h1>Join the table. Taste the season.</h1>
        <p>
          Create an account to book seats, follow tonight&apos;s menu, and keep
          your favourite dishes close.
        </p>
      </aside>

      <main className={styles.panel}>
        <Link to="/" className={styles.back}>
          Harvest Table
        </Link>
        <div className={styles.card}>
          <p className={styles.eyebrow}>New guest</p>
          <h2>Create your account</h2>
          <p className={styles.lede}>
            Already dining with us? <Link to="/login">Log in instead</Link>
          </p>
          {message && <p role="status">{message}</p>}

          <form className={styles.form} onSubmit={handleSubmit}>
            <label>
              Full name
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete="new-password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                name="confirm"
                autoComplete="new-password"
                placeholder="Repeat password"
                value={form.confirm}
                onChange={handleChange}
                required
              />
            </label>
            <button type="submit" className={styles.submit}>
              Sign up
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
