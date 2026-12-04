import { useEffect, useRef, useState, type ReactNode } from 'react';

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      className={`reveal ${seen ? 'in' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function Ornament({ light = false }: { light?: boolean }) {
  const c = light ? '#d6aa6c' : '#c0925a';
  return (
    <svg width="120" height="22" viewBox="0 0 120 22" fill="none" aria-hidden className="mx-auto">
      <line x1="0" y1="11" x2="46" y2="11" stroke={c} strokeWidth="1" />
      <line x1="74" y1="11" x2="120" y2="11" stroke={c} strokeWidth="1" />
      <g transform="translate(60 11) rotate(-30)">
        <ellipse cx="0" cy="0" rx="8" ry="5.5" fill={c} />
        <path d="M-8 0 Q-3 -2 0 0 T8 0" stroke={light ? '#24170f' : '#faf5ee'} strokeWidth="1.2" fill="none" />
      </g>
    </svg>
  );
}

export function SectionTitle({
  kicker,
  title,
  text,
  light = false,
}: {
  kicker?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="mx-auto mb-14 max-w-2xl text-center">
      {kicker && (
        <span className={`font-script text-3xl ${light ? 'text-gold' : 'text-caramel'}`}>{kicker}</span>
      )}
      <h2 className={`font-display text-4xl font-medium md:text-5xl ${light ? 'text-white' : 'text-espresso'}`}>
        {title}
      </h2>
      <div className="my-5">
        <Ornament light={light} />
      </div>
      {text && <p className={`leading-relaxed ${light ? 'text-white/70' : 'text-bark'}`}>{text}</p>}
    </Reveal>
  );
}

export function PageBanner({
  title,
  kicker,
  img,
}: {
  title: string;
  kicker: string;
  img: string;
}) {
  return (
    <section className="relative flex h-[56vh] min-h-[380px] items-center justify-center overflow-hidden bg-espresso text-center">
      <img src={img} alt="" className="kenburns absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/55 to-espresso/80" />
      <div className="fade-up relative z-10 px-6 pt-16">
        <span className="font-script text-4xl text-gold">{kicker}</span>
        <h1 className="font-display text-5xl font-medium text-white md:text-7xl">{title}</h1>
        <div className="mt-5">
          <Ornament light />
        </div>
      </div>
    </section>
  );
}

export function Counter({ to, duration = 1800 }: { to: number; duration?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return <span ref={ref}>{n}</span>;
}
