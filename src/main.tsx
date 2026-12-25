import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, Outlet } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './styles/index.css';
import Home from './components/Home.tsx';
import Auth from './components/Auth.tsx';
import ForgotPassword from "./components/ForgotPassword.tsx";
import MainNavbar from './components/MainNavbar.tsx';
import NotFoundError from './components/NotFoundError.tsx';
import Onboarding from './components/Onboarding.tsx';

const router = createBrowserRouter([
  {
    element: (
      <>
        <MainNavbar />
        <div className='margins'>
          <Outlet />
        </div>
      </>
    ),
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: "/auth/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: '/auth/:mode',
        element: <Auth />,
      },
      {
        path: "/onboarding",
        element: <Onboarding/>
      },
      {
        path: "/*",
        element: <NotFoundError/>
      }
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
