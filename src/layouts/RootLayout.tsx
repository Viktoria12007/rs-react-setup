import { Outlet } from 'react-router';

export default function RootLayout() {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
      <h1>Layout</h1>
      <Outlet />
    </main>
  );
}
