import { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Login.module.css'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')
  const [hasError, setHasError] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    try {
      const savedUser = localStorage.getItem('harvestTableUser')
      const registeredUser = savedUser ? JSON.parse(savedUser) : null
      const isRegistered =
        typeof registeredUser?.email === 'string' &&
        registeredUser.email.trim().toLowerCase() ===
          form.email.trim().toLowerCase()

      setHasError(!isRegistered)
      setMessage(
        isRegistered
          ? 'An account was found for this email.'
          : 'No account was found for this email. Please sign up first.',
      )
    } catch {
      setHasError(true)
      setMessage('Unable to verify your account right now. Please try again.')
    }
  }

  return (
    <div className={styles.screen}>
      <aside className={styles.brand} aria-hidden="true">
        <p className={styles.kicker}>Harvest Table</p>
        <h1>Come in. Sit down. Stay for dinner.</h1>
        <p>
          Sign in to reserve a table, save favourite plates, and pick up where
          you left last visit.
        </p>
      </aside>

      <main className={styles.panel}>
        <Link to="/" className={styles.back}>
          Harvest Table
        </Link>
        <div className={styles.card}>
          <p className={styles.eyebrow}>Welcome back</p>
          <h2>Log in to your account</h2>
          <p className={styles.lede}>
            Use the email you reserved with. New here?{' '}
            <Link to="/signup">Create an account</Link>
          </p>
          {message && (
            <p
              className={`${styles.message} ${hasError ? styles.messageError : ''}`}
              role={hasError ? 'alert' : 'status'}
            >
              {message}
            </p>
          )}

          <form className={styles.form} onSubmit={handleSubmit}>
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
                autoComplete="current-password"
                placeholder="Your password"
                value={form.password}
                onChange={handleChange}
                required
              />
            </label>
            <div className={styles.row}>
              <label className={styles.check}>
                <input type="checkbox" name="remember" />
                Remember me
              </label>
              <button type="button" className={styles.textButton}>
                Forgot password?
              </button>
            </div>
            <button type="submit" className={styles.submit}>
              Log in
            </button>
          </form>
        </div>
      </main>
    </div>
  )
}
