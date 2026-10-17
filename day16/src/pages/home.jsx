import NavBar from '../navigation/NavBar'
import About from './About'
import Hero from './Hero'
import Login from './Login'
import Media from './Media'
import Services from './Services'
import styles from './Home.module.css'

export default function Home() {
  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <Hero />
        <Services />
        <About />
        <Media />
        <Login />
      </main>
      <footer className={styles.footer}>
        <p>&copy; {new Date().getFullYear()} Wayfarer. Made for curious travelers.</p>
        <a href="#home">Back to top</a>
      </footer>
    </>
  )
}
