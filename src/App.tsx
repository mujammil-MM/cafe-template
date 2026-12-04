import { useCallback, useEffect, useState } from 'react';
import Header, { type Cart } from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

function useRoute() {
  const get = () => window.location.hash.replace(/^#/, '') || '/';
  const [route, setRoute] = useState(get);
  useEffect(() => {
    const on = () => {
      setRoute(get());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export default function App() {
  const route = useRoute();
  const [cart, setCart] = useState<Cart>({});

  const setQty = useCallback((id: string, qty: number) => {
    setCart((c) => ({ ...c, [id]: Math.max(0, qty) }));
  }, []);
  const add = useCallback((id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 })), []);

  let page;
  if (route.startsWith('/menu')) page = <MenuPage onAdd={add} cart={cart} />;
  else if (route.startsWith('/journal')) page = <Journal slug={route.split('/')[2]} />;
  else if (route.startsWith('/contact')) page = <Contact />;
  else page = <Home onAdd={add} />;

  return (
    <div className="min-h-screen overflow-x-hidden bg-cream">
      <Header route={route} cart={cart} setQty={setQty} />
      <main key={route}>{page}</main>
      <Footer />
    </div>
  );
}
