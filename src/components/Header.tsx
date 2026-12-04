import { useEffect, useState } from 'react';
import { Coffee, Menu, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { products, px } from '../data';

export type Cart = Record<string, number>;

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu & Shop' },
  { to: '/journal', label: 'Journal' },
  { to: '/contact', label: 'Contact' },
];

export function Logo({ light = true }: { light?: boolean }) {
  return (
    <a href="#/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-caramel text-caramel">
        <Coffee size={18} />
      </span>
      <span className="leading-none">
        <span className={`block font-display text-2xl font-semibold tracking-wide ${light ? 'text-white' : 'text-espresso'}`}>
          Corretto
        </span>
        <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-caramel">Coffee House</span>
      </span>
    </a>
  );
}

export default function Header({
  route,
  cart,
  setQty,
}: {
  route: string;
  cart: Cart;
  setQty: (id: string, qty: number) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setOpen(false), [route]);

  const entries = Object.entries(cart).filter(([, q]) => q > 0);
  const count = entries.reduce((s, [, q]) => s + q, 0);
  const total = entries.reduce((s, [id, q]) => s + (products.find((p) => p.id === id)?.price ?? 0) * q, 0);
  const solid = scrolled || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'bg-espresso/95 py-3 shadow-xl backdrop-blur' : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden items-center gap-10 lg:flex">
            {links.map((l) => {
              const active = l.to === '/' ? route === '/' : route.startsWith(l.to);
              return (
                <a
                  key={l.to}
                  href={`#${l.to}`}
                  className={`group relative text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-colors ${
                    active ? 'text-gold' : 'text-white/90 hover:text-gold'
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>
          <div className="flex items-center gap-5">
            <button
              onClick={() => setCartOpen(true)}
              className="relative text-white transition hover:text-gold"
              aria-label="Open cart"
            >
              <ShoppingBag size={22} />
              {count > 0 && (
                <span className="absolute -right-2.5 -top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-caramel text-[0.65rem] font-bold text-white">
                  {count}
                </span>
              )}
            </button>
            <button className="text-white lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="mt-4 flex flex-col border-t border-white/10 bg-espresso px-6 pb-6 lg:hidden">
            {links.map((l) => (
              <a
                key={l.to}
                href={`#${l.to}`}
                className="border-b border-white/10 py-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/90"
              >
                {l.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Cart drawer */}
      <div
        className={`fixed inset-0 z-[60] bg-espresso/60 backdrop-blur-sm transition-opacity ${
          cartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setCartOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-cream shadow-2xl transition-transform duration-500 ${
          cartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-sand px-7 py-6">
          <h3 className="font-display text-2xl text-espresso">Your Cart</h3>
          <button onClick={() => setCartOpen(false)} aria-label="Close cart" className="text-bark hover:text-espresso">
            <X />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-7 py-4">
          {entries.length === 0 ? (
            <div className="mt-24 text-center text-bark">
              <ShoppingBag className="mx-auto mb-4 text-caramel" size={42} />
              <p className="font-display text-xl text-espresso">Your cart is empty</p>
              <p className="mt-2 text-sm">Add some freshly roasted beans to get started.</p>
              <a href="#/menu" onClick={() => setCartOpen(false)} className="btn btn-dark mt-8">
                Browse shop
              </a>
            </div>
          ) : (
            entries.map(([id, q]) => {
              const p = products.find((x) => x.id === id)!;
              return (
                <div key={id} className="flex gap-4 border-b border-sand py-5">
                  <img src={px(p.img, 200, 200)} alt={p.name} className="h-20 w-20 object-cover" />
                  <div className="flex-1">
                    <h4 className="font-display text-lg leading-tight text-espresso">{p.name}</h4>
                    <p className="text-sm text-bark">${p.price}.00 · 250g</p>
                    <div className="mt-2 inline-flex items-center border border-sand">
                      <button className="p-2 hover:bg-paper" onClick={() => setQty(id, q - 1)} aria-label="Decrease">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{q}</span>
                      <button className="p-2 hover:bg-paper" onClick={() => setQty(id, q + 1)} aria-label="Increase">
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="font-semibold text-espresso">${p.price * q}.00</div>
                </div>
              );
            })
          )}
        </div>
        {entries.length > 0 && (
          <div className="border-t border-sand bg-paper px-7 py-6">
            <div className="mb-5 flex justify-between font-display text-xl text-espresso">
              <span>Subtotal</span>
              <span>${total}.00</span>
            </div>
            <button className="btn w-full justify-center">Checkout</button>
          </div>
        )}
      </aside>
    </>
  );
}
