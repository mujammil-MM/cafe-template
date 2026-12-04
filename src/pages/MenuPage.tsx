import { useState } from 'react';
import { Leaf, Flame, Truck } from 'lucide-react';
import { IMG, menu, products, px } from '../data';
import { PageBanner, Reveal, SectionTitle } from '../components/ui';
import ProductCard from '../components/ProductCard';
import type { Cart } from '../components/Header';

export default function MenuPage({ onAdd }: { onAdd: (id: string) => void; cart: Cart }) {
  const tabs = Object.keys(menu);
  const [tab, setTab] = useState(tabs[0]);
  const current = menu[tab];

  return (
    <>
      <PageBanner title="Our Menu" kicker="Taste the difference" img={px(IMG.cafe2, 1920, 900)} />

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="Café favourites"
          title="Coffee, Pastry & More"
          text="Served from opening to close. Ask us about oat, almond or soy milk — all at no extra charge."
        />

        <div className="mb-16 flex flex-wrap justify-center gap-3">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`border px-7 py-3 text-[0.72rem] font-bold uppercase tracking-[0.2em] transition ${
                tab === t
                  ? 'border-caramel bg-caramel text-white'
                  : 'border-sand text-bark hover:border-caramel hover:text-caramel'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div key={tab} className="fade-up grid items-center gap-14 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <img
              src={px(current.img, 800, 1000)}
              alt={tab}
              className="aspect-[4/5] w-full object-cover shadow-2xl"
            />
            <div className="absolute -inset-3 -z-10 translate-x-5 translate-y-5 border border-caramel" />
          </div>
          <div className="lg:col-span-3">
            <h3 className="mb-8 font-display text-3xl text-espresso">{tab}</h3>
            <ul className="space-y-7">
              {current.items.map((it) => (
                <li key={it.name}>
                  <div className="flex items-end gap-3">
                    <span className="font-display text-xl text-espresso">{it.name}</span>
                    <span className="dotted-leader" />
                    <span className="font-display text-xl text-caramel">{it.price}</span>
                  </div>
                  <p className="mt-1 text-sm text-bark">{it.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-roast py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
          {[
            { i: Leaf, t: 'Ethically sourced', d: 'Direct trade with farmers we know by name.' },
            { i: Flame, t: 'Roasted in-house', d: 'Small batches, twice a week, always fresh.' },
            { i: Truck, t: 'Free shipping', d: 'On every order over $35, delivered in 48 hours.' },
          ].map((f, idx) => (
            <Reveal key={f.t} delay={idx * 120} className="flex items-start gap-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-caramel text-gold">
                <f.i size={24} strokeWidth={1.4} />
              </span>
              <div>
                <h4 className="font-display text-xl">{f.t}</h4>
                <p className="mt-1 text-sm text-white/65">{f.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="Brew at home"
          title="Online Coffee Shop"
          text="250g bags of whole beans, roasted to order. Hover a product and add it to your cart."
        />
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <Reveal key={p.id} delay={(idx % 3) * 110}>
              <ProductCard p={p} onAdd={onAdd} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
