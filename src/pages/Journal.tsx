import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react';
import { IMG, posts, px } from '../data';
import { PageBanner, Reveal } from '../components/ui';

function Article({ slug }: { slug: string }) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <List />;
  const idx = posts.indexOf(post);
  const next = posts[(idx + 1) % posts.length];
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <PageBanner title={post.title} kicker={post.category} img={px(post.img, 1920, 900)} />
      <article className="mx-auto max-w-3xl px-6 py-24">
        <div className="mb-10 flex flex-wrap items-center justify-center gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-caramel">
          <span className="flex items-center gap-2"><Calendar size={15} /> {post.date}</span>
          <span className="flex items-center gap-2"><User size={15} /> {post.author}</span>
        </div>
        <p className="font-display text-2xl italic leading-relaxed text-espresso">{post.excerpt}</p>
        {post.body.map((para, i) => (
          <div key={i}>
            <p className="mt-8 leading-[2] text-bark first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.9] first-letter:text-caramel [&:not(:first-child)]:first-letter:float-none [&:not(:first-child)]:first-letter:mr-0 [&:not(:first-child)]:first-letter:text-base">
              {para}
            </p>
            {i === 0 && (
              <img
                src={px(posts[(idx + 2) % posts.length].img, 1100, 600)}
                alt=""
                className="mt-10 aspect-[16/9] w-full object-cover shadow-xl"
              />
            )}
          </div>
        ))}
        <div className="mt-16 flex items-center justify-between border-t border-sand pt-8">
          <a href="#/journal" className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-bark transition hover:text-caramel">
            <ArrowLeft size={16} /> All stories
          </a>
          <a href={`#/journal/${next.slug}`} className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-bark transition hover:text-caramel">
            Next: {next.title} <ArrowRight size={16} />
          </a>
        </div>
      </article>

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h3 className="mb-12 text-center font-display text-3xl text-espresso">You may also like</h3>
          <div className="grid gap-8 md:grid-cols-3">
            {related.map((p) => (
              <a key={p.slug} href={`#/journal/${p.slug}`} className="group block">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={px(p.img, 700, 520)} alt={p.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                </div>
                <h4 className="mt-4 text-center font-display text-xl text-espresso transition group-hover:text-caramel">{p.title}</h4>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function List() {
  const [first, ...rest] = posts;
  const cats = Array.from(new Set(posts.map((p) => p.category)));
  return (
    <>
      <PageBanner title="The Coffee Herald" kicker="Journal" img={px(IMG.latteHeart, 1920, 900)} />
      <section className="mx-auto max-w-7xl px-6 py-24">
        {/* Featured */}
        <Reveal>
          <a href={`#/journal/${first.slug}`} className="group grid overflow-hidden border border-sand bg-white/60 lg:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden lg:aspect-auto">
              <img src={px(first.img, 1000, 800)} alt={first.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-center p-10 md:p-16">
              <span className="font-script text-3xl text-caramel">Featured · {first.category}</span>
              <h2 className="mt-1 font-display text-4xl text-espresso transition group-hover:text-caramel">{first.title}</h2>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-caramel">{first.date} · {first.author}</p>
              <p className="mt-6 leading-loose text-bark">{first.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.2em] text-espresso">
                Continue reading <ArrowRight size={15} className="transition group-hover:translate-x-1" />
              </span>
            </div>
          </a>
        </Reveal>

        <div className="mt-8 flex flex-wrap justify-center gap-3 py-10">
          {cats.map((c) => (
            <span key={c} className="border border-sand px-5 py-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-bark">
              {c}
            </span>
          ))}
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p, idx) => (
            <Reveal key={p.slug} delay={(idx % 3) * 120}>
              <a href={`#/journal/${p.slug}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={px(p.img, 800, 600)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <span className="absolute left-0 top-6 bg-caramel px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white">
                    {p.category}
                  </span>
                </div>
                <div className="pt-6 text-center">
                  <p className="text-xs uppercase tracking-[0.2em] text-caramel">{p.date} · {p.author}</p>
                  <h3 className="mt-3 font-display text-2xl text-espresso transition group-hover:text-caramel">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-bark">{p.excerpt}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export default function Journal({ slug }: { slug?: string }) {
  return slug ? <Article slug={slug} /> : <List />;
}
