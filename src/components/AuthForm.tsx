import type { ReactElement, SubmitEvent } from 'react';
import { Link, useNavigate, type NavigateFunction } from "react-router";
import styles from '../styles/AuthForm.module.css';

interface AuthFormProps {
  mode: 'log-in' | 'sign-up';
}

function AuthForm({ mode }: AuthFormProps): ReactElement {
  const navigate: NavigateFunction = useNavigate();
  const title: string = mode === 'log-in' ? 'Log In' : 'Sign Up';

  return (
    <form
      className={styles.authForm}
      onSubmit={(event: SubmitEvent<HTMLFormElement>): void => {
        event.preventDefault();
        if (mode === "sign-up") {
          void navigate("/onboarding");
          return;
        }
        window.location.reload();
      }}
    >
      <h1 className={styles.authFormTitle}>{title}</h1>
      <label htmlFor='username'>Username</label>
      <input className={styles.authFormInput} id='username' name='username' type='text' autoComplete='username' />
      <label htmlFor='password'>Password</label>
      <input className={styles.authFormInput} id='password' name='password' type='password' autoComplete={mode === 'log-in' ? 'current-password' : 'new-password'} />
      {mode === "log-in" && (
        <Link to="/auth/forgot-password" className={styles.forgotPasswordLink}>
          Forgot password?
        </Link>
      )}
      <button className={styles.authFormButton} type='submit'>{title}</button>
    </form>
  );
}

export default AuthForm;
