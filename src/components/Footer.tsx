import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { IMG, px } from '../data';
import { Logo } from './Header';

export default function Footer() {
  const [done, setDone] = useState(false);
  const gallery = [IMG.latteBlack, IMG.mango, IMG.latteBlue, IMG.bakery, IMG.puff, IMG.cappuccinoMarble];

  return (
    <footer className="bg-espresso text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-6 text-sm leading-relaxed">
            Handcrafted coffee, daily-baked pastry and small-batch roasted beans — served with a lot of warmth
            since 2012.
          </p>
          <div className="mt-6 flex gap-3">
            {['Fb', 'Ig', 'Tw', 'Pi'].map((s) => (
              <a
                key={s}
                href="#/contact"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-xs font-bold text-white/80 transition hover:border-caramel hover:bg-caramel hover:text-white"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-6 font-display text-xl text-white">Visit Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin size={18} className="mt-0.5 shrink-0 text-caramel" /> 214 Roastery Lane, Brooklyn, NY 11201</li>
            <li className="flex gap-3"><Phone size={18} className="shrink-0 text-caramel" /> +1 (555) 234-5678</li>
            <li className="flex gap-3"><Mail size={18} className="shrink-0 text-caramel" /> hello@corretto.cafe</li>
            <li className="flex gap-3"><Clock size={18} className="mt-0.5 shrink-0 text-caramel" /> Mon–Fri 7:00–20:00<br />Sat–Sun 8:00–22:00</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-6 font-display text-xl text-white">Instagram</h4>
          <div className="grid grid-cols-3 gap-2">
            {gallery.map((g) => (
              <a key={g} href="#/" className="group relative block aspect-square overflow-hidden">
                <img src={px(g, 200, 200)} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
                <span className="absolute inset-0 bg-caramel/0 transition group-hover:bg-caramel/40" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-6 font-display text-xl text-white">Newsletter</h4>
          <p className="mb-4 text-sm">Fresh roasts, recipes and secret offers — once a month, never spam.</p>
          {done ? (
            <p className="border border-caramel/50 bg-caramel/10 p-4 text-sm text-gold">Thank you! You're on the list ☕</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="flex"
            >
              <input
                required
                type="email"
                placeholder="Your email"
                className="min-w-0 flex-1 border border-white/20 bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-white/40 focus:border-caramel"
              />
              <button className="bg-caramel px-4 text-white transition hover:bg-gold" aria-label="Subscribe">
                <Send size={18} />
              </button>
            </form>
          )}
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs tracking-widest text-white/40">
        © 2025 CORRETTO COFFEE HOUSE — INSPIRED DESIGN DEMO. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
