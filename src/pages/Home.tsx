import { useEffect, useState } from 'react';
import { ArrowRight, Bean, CakeSlice, ChevronLeft, ChevronRight, Coffee, CupSoda, Eye, Quote } from 'lucide-react';
import { IMG, posts, products, px } from '../data';
import { Counter, Ornament, Reveal, SectionTitle } from '../components/ui';
import ProductCard from '../components/ProductCard';

const slides = [
  {
    img: IMG.cafe,
    kicker: 'Welcome to Corretto',
    title: 'Coffee made with love',
    text: 'Small-batch roasted beans, poured by hand, in a corner of the city that feels like home.',
  },
  {
    img: IMG.latteMugs,
    kicker: 'Handcrafted every morning',
    title: 'Every cup tells a story',
    text: 'From the hills of Ethiopia to your table — taste the care in every single sip.',
  },
  {
    img: IMG.dessert,
    kicker: 'Fresh from our oven',
    title: 'Coffee & sweet moments',
    text: 'Buttery croissants, silky tiramisu and tarts baked daily to meet your favourite brew.',
  },
];

function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % slides.length), 7000);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="relative h-screen min-h-[640px] overflow-hidden bg-espresso">
      {slides.map((s, idx) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ${idx === i ? 'opacity-100' : 'opacity-0'}`}
        >
          <img
            src={px(s.img, 1920, 1080)}
            alt=""
            className={`h-full w-full object-cover ${idx === i ? 'kenburns' : ''}`}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/45 to-espresso/80" />
          {idx === i && (
            <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
              <div className="max-w-3xl">
                <span className="fade-up block font-script text-4xl text-gold md:text-5xl">{s.kicker}</span>
                <h1
                  className="fade-up font-display text-5xl font-medium leading-[1.05] text-white md:text-8xl"
                  style={{ animationDelay: '0.15s' }}
                >
                  {s.title}
                </h1>
                <div className="fade-up my-7" style={{ animationDelay: '0.3s' }}>
                  <Ornament light />
                </div>
                <p
                  className="fade-up mx-auto max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
                  style={{ animationDelay: '0.4s' }}
                >
                  {s.text}
                </p>
                <div className="fade-up mt-10 flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.55s' }}>
                  <a href="#/menu" className="btn">
                    Our menu <ArrowRight size={15} />
                  </a>
                  <a href="#/contact" className="btn btn-ghost">
                    Find us
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      ))}
      <button
        onClick={() => setI((i + slides.length - 1) % slides.length)}
        className="absolute left-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-caramel md:flex"
        aria-label="Previous slide"
      >
        <ChevronLeft />
      </button>
      <button
        onClick={() => setI((i + 1) % slides.length)}
        className="absolute right-4 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-white transition hover:bg-caramel md:flex"
        aria-label="Next slide"
      >
        <ChevronRight />
      </button>
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-3">
        {slides.map((s, idx) => (
          <button
            key={s.title}
            onClick={() => setI(idx)}
            aria-label={`Slide ${idx + 1}`}
            className={`h-1 transition-all duration-500 ${idx === i ? 'w-12 bg-gold' : 'w-6 bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
}

const offers = [
  { icon: Coffee, title: 'Types of Coffee', text: 'Espresso, filter, cold brew and seasonal specials — poured by baristas who love their craft.' },
  { icon: Bean, title: 'Bean Varieties', text: 'Single-origin and blended beans from eight partner farms, roasted in small batches twice a week.' },
  { icon: CakeSlice, title: 'Coffee & Pastry', text: 'Croissants, tarts and cakes baked each morning in our kitchen to pair with every cup.' },
  { icon: CupSoda, title: 'Coffee To Go', text: 'Running late? Grab a freshly made cup, or order ahead and skip the line entirely.' },
];

export default function Home({ onAdd }: { onAdd: (id: string) => void }) {
  const gallery = [
    IMG.latteBlack, IMG.mango, IMG.cappuccinoMarble, IMG.bakery,
    IMG.cakes, IMG.latteBlue, IMG.puff, IMG.cafe2,
  ];
  return (
    <>
      <Hero />

      {/* Offer */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="What we serve"
          title="Our Delicious Offer"
          text="Everything we make is made slowly, with the best ingredients we can find — and a little extra love."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o, idx) => (
            <Reveal key={o.title} delay={idx * 120}>
              <a
                href="#/menu"
                className="group relative block h-full overflow-hidden border border-sand bg-white/60 px-8 py-12 text-center transition duration-500 hover:-translate-y-2 hover:border-caramel hover:bg-white hover:shadow-2xl hover:shadow-caramel/20"
              >
                <span className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-caramel text-caramel transition duration-500 group-hover:rotate-[360deg] group-hover:border-solid group-hover:bg-caramel group-hover:text-white">
                  <o.icon size={32} strokeWidth={1.4} />
                </span>
                <h3 className="font-display text-2xl text-espresso">{o.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-bark">{o.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-caramel">
                  Discover <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About split */}
      <section className="bg-paper py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <Reveal className="relative">
            <img
              src={px(IMG.barista, 900, 1100)}
              alt="Barista serving latte"
              className="aspect-[4/5] w-full object-cover shadow-2xl"
            />
            <img
              src={px(IMG.espresso, 500, 500)}
              alt="Espresso cup"
              className="absolute -bottom-10 -right-4 hidden w-2/5 border-8 border-paper object-cover shadow-xl md:block"
            />
            <div className="absolute -left-4 top-10 hidden bg-caramel px-6 py-5 text-center text-white shadow-xl md:block">
              <div className="font-display text-4xl font-semibold">13</div>
              <div className="text-[0.65rem] font-bold uppercase tracking-[0.25em]">Years of passion</div>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <span className="font-script text-4xl text-caramel">Our story</span>
            <h2 className="mt-1 font-display text-4xl font-medium leading-tight text-espresso md:text-5xl">
              A little corner of the city, brewed with soul
            </h2>
            <div className="my-6 w-28">
              <Ornament />
            </div>
            <p className="leading-loose text-bark">
              Corretto began in 2012 with one second-hand espresso machine and a belief that a good cup of coffee
              can slow a busy day down. Today we roast our own beans, bake our own pastry and welcome hundreds of
              neighbours through the door every week.
            </p>
            <p className="mt-4 leading-loose text-bark">
              We work directly with farmers, pay fairly and roast in small batches, so that every bag tells you
              where it came from — and every cup tastes like it was made just for you.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm font-semibold text-espresso">
              {['Fair-trade beans', 'Roasted twice a week', 'Baked fresh daily', 'Plant-based milks'].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="h-2 w-2 rotate-45 bg-caramel" /> {t}
                </div>
              ))}
            </div>
            <a href="#/contact" className="btn btn-dark mt-10">
              Visit our shop <ArrowRight size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* Blog */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="Stories & tips"
          title="The Coffee Herald"
          text="Brewing guides, behind-the-scenes and everything we learn on the road to a better cup."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {posts.slice(0, 3).map((p, idx) => (
            <Reveal key={p.slug} delay={idx * 130}>
              <a href={`#/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={px(p.img, 800, 600)}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-0 top-6 bg-caramel px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white">
                    {p.category}
                  </span>
                </div>
                <div className="border border-t-0 border-sand bg-white/60 p-8 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-caramel">
                    {p.date} · {p.author}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-espresso transition group-hover:text-caramel">
                    {p.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bark">{p.excerpt}</p>
                  <span className="mt-5 inline-block border-b border-caramel pb-1 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-caramel">
                    Read more
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stats parallax */}
      <section
        className="relative bg-espresso bg-cover bg-center py-28 md:bg-fixed"
        style={{ backgroundImage: `url(${px(IMG.cafe3, 1920, 1080)})` }}
      >
        <div className="absolute inset-0 bg-espresso/85" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: 250, t: 'Varieties of Coffee', i: Coffee },
            { n: 123, t: 'Hours of Testing', i: Eye },
            { n: 321, t: 'Coffee Markets', i: Bean },
            { n: 220, t: 'Coffee Brands', i: CakeSlice },
          ].map((s, idx) => (
            <Reveal key={s.t} delay={idx * 120} className="text-center text-white">
              <s.i className="mx-auto mb-4 text-gold" size={34} strokeWidth={1.3} />
              <div className="font-display text-6xl font-medium">
                <Counter to={s.n} />
              </div>
              <div className="mx-auto my-4 h-px w-12 bg-caramel" />
              <div className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">{s.t}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="Take it home"
          title="Online Coffee Shop"
          text="Freshly roasted, shipped within 48 hours. Choose your favourite bean and brew the Corretto experience at home."
        />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p, idx) => (
            <Reveal key={p.id} delay={idx * 100}>
              <ProductCard p={p} onAdd={onAdd} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 text-center">
          <a href="#/menu" className="btn btn-dark">
            View all products <ArrowRight size={15} />
          </a>
        </Reveal>
      </section>

      {/* Testimonial */}
      <section className="bg-roast py-24 text-center text-white">
        <Reveal className="mx-auto max-w-3xl px-6">
          <Quote className="mx-auto mb-6 text-caramel" size={44} strokeWidth={1.2} />
          <p className="font-display text-2xl italic leading-relaxed md:text-3xl">
            "The best flat white I've had outside of Melbourne, and the almond cake is dangerous. Corretto has
            become my second living room."
          </p>
          <div className="mt-8 font-script text-3xl text-gold">Amelia Hartman</div>
          <div className="text-[0.7rem] uppercase tracking-[0.3em] text-white/50">Regular since 2016</div>
        </Reveal>
      </section>

      {/* Gallery */}
      <section className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle
            kicker="Moments"
            title="Our Sweet Gallery"
            text="A peek into daily life at Corretto — the steam, the crumbs and the beautiful mess in between."
          />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4">
          {gallery.map((g, idx) => (
            <Reveal key={g} delay={(idx % 4) * 90}>
              <a href="#/menu" className="group relative block aspect-square overflow-hidden">
                <img
                  src={px(g, 700, 700)}
                  alt="Gallery"
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-espresso/0 opacity-0 transition duration-500 group-hover:bg-espresso/60 group-hover:opacity-100">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold text-gold">
                    <Eye size={22} />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section
        className="relative bg-cover bg-center py-28 text-center"
        style={{ backgroundImage: `url(${px(IMG.cafeWoman, 1920, 900)})` }}
      >
        <div className="absolute inset-0 bg-caramel/85 mix-blend-multiply" />
        <div className="absolute inset-0 bg-espresso/50" />
        <Reveal className="relative mx-auto max-w-2xl px-6 text-white">
          <span className="font-script text-4xl text-gold">Come say hello</span>
          <h2 className="font-display text-4xl font-medium md:text-5xl">Your table is waiting</h2>
          <p className="mx-auto mt-5 max-w-lg text-white/80">
            Pop in for a quick espresso or settle in for the afternoon — we'll keep the coffee coming.
          </p>
          <a href="#/contact" className="btn btn-ghost mt-9">
            Get directions <ArrowRight size={15} />
          </a>
        </Reveal>
      </section>
    </>
  );
}
