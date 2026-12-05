import { createBrowserRouter } from 'react-router';

import AppLayout from '../layouts/AppLayout';
import AuthLayout from '../layouts/AuthLayout';
import Chat from '../pages/Chat';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';
import Signup from '../pages/Signup';
import AuthLoader from './AuthLoader';
import GuestLoader from './GuestLoader';

// Роутер держит состояние навигации, поэтому он создаётся при каждом вызове
// init(), а не на уровне модуля: синглтон пережил бы размонтирование и протёк
// в следующий тест устаревшим экраном вместо свежего.
export const createAppRouter = () =>
  createBrowserRouter([
    {
      path: '/',
      Component: AppLayout,
      loader: AuthLoader,
      children: [
        { index: true, Component: Chat },
        { path: '*', Component: NotFound },
      ],
    },
    {
      path: '/',
      Component: AuthLayout,
      loader: GuestLoader,
      children: [
        { path: 'login', Component: Login },
        { path: 'signup', Component: Signup },
      ],
    },
  ]);
