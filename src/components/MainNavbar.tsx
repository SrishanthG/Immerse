import type { ReactElement } from 'react';
import { Link } from 'react-router';
import styles from '../styles/Navbar.module.css';

function MainNavbar(): ReactElement {
  return (
    <nav className={styles.navbar} aria-label='Main navigation'>
      <Link to='/'><h1 className={styles.title}>Immerse</h1></Link>
      <Link to='/auth/sign-up' role='button' className={styles.signUp}>Sign Up</Link>
      <Link to='/auth/log-in' role='button' className={styles.logIn}>Log In</Link>
    </nav>
  );
}

export default MainNavbar;
