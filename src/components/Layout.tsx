import { ScrollRestoration, Outlet, useLocation } from 'react-router';
import { NewYear } from '../features/newYear';

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollRestoration />
      <Outlet />
      {!pathname.startsWith('/login') && <NewYear />}
    </>
  );
}
