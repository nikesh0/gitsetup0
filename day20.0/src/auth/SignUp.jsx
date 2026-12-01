import { useState } from "react";
import { Link } from "react-router-dom";
import {
  createAccountRecord,
  getAccounts,
  saveAccounts,
} from "./localStorage.js";
import styles from "./SignUp.module.css";

export default function SignUp() {
  const [notice, setNotice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name")).trim();
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));
    const updates = formData.get("updates") === "on";

    try {
      const accounts = getAccounts();
      if (accounts.some((account) => account.email === email)) {
        setNotice(
          "An account with this email already exists. Please sign in instead.",
        );
        return;
      }

      const newAccount = await createAccountRecord({
        name,
        email,
        password,
        updates,
      });
      if (!saveAccounts([...accounts, newAccount])) {
        setNotice(
          "Your browser could not save this account. Check your storage settings and try again.",
        );
        return;
      }

      setNotice(
        "Your account was created on this device. You can now sign in.",
      );
      form.reset();
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.startsWith("Saved account data")
      ) {
        setNotice(error.message);
        return;
      }

      if (
        error instanceof DOMException &&
        [
          "SecurityError",
          "NotSupportedError",
          "OperationError",
          "QuotaExceededError",
        ].includes(error.name)
      ) {
        setNotice(
          "Account creation is unavailable in this browser. Try a secure browser context with local storage enabled.",
        );
        return;
      }

      throw error;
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
          <span className={styles.photoEyebrow}>Your table is waiting</span>
          <p>Find your new favorite, one delicious bite at a time.</p>
          <span className={styles.photoCaption}>
            Good people. Really good food.
          </span>
        </div>
        <span className={styles.photoCredit}>
          A FRESH TAKE ON FEEL-GOOD FOOD
        </span>
      </div>

      <section className={styles.formPanel} aria-labelledby="signup-title">
        <Link className={styles.mobileWordmark} to="/">
          goodkind<span>.</span>
        </Link>
        <div className={styles.formCard}>
          <Link className={styles.backLink} to="/">
            <span aria-hidden="true">←</span> Back to home
          </Link>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Come join the table</span>
            <h1 id="signup-title">Make yourself at home.</h1>
            <p>
              Create a local demo account to save your details on this device.
            </p>
          </div>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.field}>
              <span>Your name</span>
              <input
                autoComplete="name"
                name="name"
                placeholder="How should we call you?"
                required
                type="text"
              />
            </label>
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
                autoComplete="new-password"
                minLength={8}
                name="password"
                placeholder="At least 8 characters"
                required
                type="password"
              />
            </label>
            <label className={styles.consent}>
              <input type="checkbox" name="updates" />
              <span>
                Send me the occasional menu update and a little good news.
              </span>
            </label>
            <button className={styles.submitButton} type="submit">
              Create account <span aria-hidden="true">→</span>
            </button>
            {notice && (
              <p className={styles.notice} role="status">
                {notice}
              </p>
            )}
          </form>

          <div className={styles.divider}>
            <span>or</span>
          </div>
          <p className={styles.switchPrompt}>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
          <p className={styles.terms}>
            By creating an account, you agree to our{" "}
            <a href="mailto:hello@goodkind.example?subject=Terms">Terms</a> and{" "}
            <a href="mailto:hello@goodkind.example?subject=Privacy">
              Privacy Policy
            </a>
            .
          </p>
        </div>
        <p className={styles.bottomNote}>
          A little joy, delivered daily <span aria-hidden="true">✳</span>
        </p>
      </section>
    </main>
  );
}
