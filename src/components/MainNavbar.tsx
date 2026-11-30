import styles from '../styles/Navbar.module.css'

function MainNavbar() {
  return (
    <nav className={styles.navbar} aria-label="Main navigation">
      <h1 className={styles.title}>Immerse</h1>
      <a href="#" role="button" className={styles.signUp}>Sign Up</a>
      <a href="#" role="button" className={styles.logIn}>Log In</a>
    </nav>
  );
}

export default MainNavbar
