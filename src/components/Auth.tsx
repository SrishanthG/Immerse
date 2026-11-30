import type { ReactElement } from 'react';
import { Link, useParams } from 'react-router';
import styles from '../styles/Auth.module.css';
import AuthForm from './AuthForm.tsx';
import NotFoundError from './NotFoundError';

function Auth(): ReactElement {
  const { mode } = useParams<{ mode: 'log-in' | 'sign-up' }>();

  if (mode === 'log-in') {
    return (
      <>
        <AuthForm mode='log-in' />
        <p className={styles.switchMode}>
          Don't have an account? <Link to='/auth/sign-up' className={styles.switchModeLink}>Sign Up</Link>
        </p>
      </>
    );
  }

  if (mode === 'sign-up') {
    return (
      <>
        <AuthForm mode='sign-up' />
        <p className={styles.switchMode}>
          Already have an account? <Link to='/auth/log-in' className={styles.switchModeLink}>Log In</Link>
        </p>
      </>
    );
  }

  return <NotFoundError />;
}

export default Auth;
