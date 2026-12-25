import Header from '../components/Header.tsx';
import { useState } from 'react';
import Catalog from '../components/Catalog.tsx';
import CartPage from '../components/CartPage.tsx';
import CartFlyout from '../components/CartFlyout.tsx';

export default function RootLayout() {
  const [view, setView] = useState('catalog');

  return (
    <>
      <Header view={view} onViewChange={setView} />
      <main className="mx-auto max-w-6xl px-4 pt-6 pb-24">
        {view === 'catalog' ? <Catalog /> : <CartPage />}
      </main>
      <CartFlyout />
    </>
  );
}
