import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAccounts, verifyAccountPassword } from './localStorage.js'
import styles from './Login.module.css'

export default function Login() {
  const [notice, setNotice] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const email = String(formData.get('email')).trim().toLowerCase()
    const password = String(formData.get('password'))

    try {
      const account = getAccounts().find((savedAccount) => savedAccount.email === email)
      if (!account) {
        setNotice('No account found for this email. Please sign up first.')
        return
      }

      if (!(await verifyAccountPassword(account, password))) {
        setNotice('That password does not match this account. Please try again.')
        return
      }

      setNotice(`Welcome back, ${account.name}! Your account was verified on this device.`)
      form.reset()
    } catch (error) {
      if (error instanceof Error && error.message.startsWith('Saved account data')) {
        setNotice(error.message)
        return
      }

      if (error instanceof DOMException && ['SecurityError', 'NotSupportedError', 'OperationError'].includes(error.name)) {
        setNotice('Local account verification is unavailable in this browser. Try a secure browser context.')
        return
      }

      throw error
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.photoPanel} aria-hidden="true">
        <div className={styles.photoOverlay} />
        <Link className={styles.wordmark} to="/">
          goodkind<span>.</span>
        </Link>
        <div className={styles.photoCopy}>
          <span className={styles.photoEyebrow}>A seat at our table</span>
          <p>Good food tastes even better when it feels like yours.</p>
          <span className={styles.photoCaption}>Freshly made. Happily shared.</span>
        </div>
        <span className={styles.photoCredit}>MADE WITH A LITTLE EXTRA LOVE</span>
      </div>

      <section className={styles.formPanel} aria-labelledby="login-title">
        <Link className={styles.mobileWordmark} to="/">
          goodkind<span>.</span>
        </Link>
        <div className={styles.formCard}>
          <Link className={styles.backLink} to="/">
            <span aria-hidden="true">←</span> Back to home
          </Link>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Welcome back</span>
            <h1 id="login-title">Come on in.</h1>
            <p>Sign in with the email and password you used to join us.</p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              <span>Email address</span>
              <input
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
                type="email"
              />
            </label>
            <label className={styles.field}>
              <span>Password</span>
              <input
                autoComplete="current-password"
                name="password"
                placeholder="Enter your password"
                required
                type="password"
              />
            </label>
            <div className={styles.formOptions}>
              <a href="mailto:hello@goodkind.example?subject=Password%20help">Forgot password?</a>
            </div>
            <button className={styles.submitButton} type="submit">
              Sign in <span aria-hidden="true">→</span>
            </button>
            {notice && <p className={styles.notice} role="status">{notice}</p>}
          </form>

          <div className={styles.divider}><span>or</span></div>
          <p className={styles.switchPrompt}>
            New to goodkind? <Link to="/signup">Create an account</Link>
          </p>
          <p className={styles.terms}>
            By continuing, you agree to our <a href="mailto:hello@goodkind.example?subject=Terms">Terms</a> and{' '}
            <a href="mailto:hello@goodkind.example?subject=Privacy">Privacy Policy</a>.
          </p>
        </div>
        <p className={styles.bottomNote}>A little joy, delivered daily <span aria-hidden="true">✳</span></p>
      </section>
    </main>
  )
}
