import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import AccountPage from './pages/AccountPage';
import TransactionPage from './pages/TransactionPage';
import PaymentPage from './pages/PaymentPage';
import TopUpPage from './pages/TopUpPage';

const IndexElement = () => {
  const token = localStorage.getItem('token');
  return token ? <HomePage /> : <LoginPage />;
};


export const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <IndexElement />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'registration',
        element: <RegistrationPage />,
      },
      {
        path: 'home',
        element: <HomePage />,
      },
      {
        path: 'topup',
        element: <TopUpPage />,
      },
      {
        path: 'transaction',
        element: <TransactionPage />,
      },
      {
        path: 'account',
        element: <AccountPage />,
      },
      {
        path: 'payment',
        element: <PaymentPage />,
      }
    ],
  },
]);
