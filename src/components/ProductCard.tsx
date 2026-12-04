import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { px, type Product } from '../data';

export default function ProductCard({ p, onAdd }: { p: Product; onAdd: (id: string) => void }) {
  const [added, setAdded] = useState(false);
  return (
    <div className="group">
      <div className="relative aspect-square overflow-hidden bg-paper">
        <img
          src={px(p.img, 700, 700)}
          alt={p.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        {p.tag && (
          <span className="absolute left-4 top-4 bg-caramel px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white">
            {p.tag}
          </span>
        )}
        <button
          onClick={() => {
            onAdd(p.id);
            setAdded(true);
            setTimeout(() => setAdded(false), 1400);
          }}
          className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-espresso py-4 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-white transition-transform duration-500 hover:bg-caramel group-hover:translate-y-0"
        >
          {added ? <Check size={16} /> : <ShoppingBag size={16} />}
          {added ? 'Added' : 'Add to cart'}
        </button>
      </div>
      <div className="pt-5 text-center">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-caramel">{p.origin}</p>
        <h3 className="mt-2 font-display text-xl text-espresso">{p.name}</h3>
        <p className="mt-1 font-semibold text-bark">${p.price}.00</p>
      </div>
    </div>
  );
}
