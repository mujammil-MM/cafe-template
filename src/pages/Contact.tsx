import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import { IMG, px } from '../data';
import { PageBanner, Reveal, SectionTitle } from '../components/ui';

const field =
  'w-full border border-sand bg-white/70 px-5 py-4 text-sm text-espresso outline-none transition placeholder:text-bark/50 focus:border-caramel focus:bg-white';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const info = [
    { i: MapPin, t: 'Address', l: ['214 Roastery Lane', 'Brooklyn, NY 11201'] },
    { i: Phone, t: 'Phone', l: ['+1 (555) 234-5678', '+1 (555) 234-5679'] },
    { i: Mail, t: 'Email', l: ['hello@corretto.cafe', 'events@corretto.cafe'] },
    { i: Clock, t: 'Opening hours', l: ['Mon–Fri · 7:00–20:00', 'Sat–Sun · 8:00–22:00'] },
  ];

  return (
    <>
      <PageBanner title="Contact Us" kicker="Say hello" img={px(IMG.cafeWoman, 1920, 900)} />

      <section className="mx-auto max-w-7xl px-6 py-28">
        <SectionTitle
          kicker="We'd love to hear from you"
          title="Get In Touch"
          text="Questions, catering requests or just a good coffee recommendation — drop us a line and we'll reply within a day."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((c, idx) => (
            <Reveal key={c.t} delay={idx * 100}>
              <div className="h-full border border-sand bg-white/60 px-6 py-10 text-center transition duration-500 hover:-translate-y-2 hover:border-caramel hover:shadow-xl hover:shadow-caramel/15">
                <span className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-caramel text-white">
                  <c.i size={26} strokeWidth={1.5} />
                </span>
                <h3 className="font-display text-xl text-espresso">{c.t}</h3>
                {c.l.map((x) => (
                  <p key={x} className="mt-2 text-sm text-bark">{x}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-paper py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <Reveal>
            <h3 className="font-display text-3xl text-espresso">Send us a message</h3>
            <p className="mb-8 mt-2 text-bark">Fill in the form and a barista will get back to you shortly.</p>
            {sent ? (
              <div className="border border-caramel bg-white p-12 text-center">
                <CheckCircle2 className="mx-auto mb-4 text-caramel" size={52} strokeWidth={1.3} />
                <h4 className="font-display text-2xl text-espresso">Thank you!</h4>
                <p className="mt-2 text-bark">Your message is on its way. We'll write back very soon.</p>
                <button onClick={() => setSent(false)} className="btn btn-dark mt-8">
                  Send another
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <input required className={field} placeholder="Your name" />
                  <input required type="email" className={field} placeholder="Your email" />
                </div>
                <select className={field} defaultValue="">
                  <option value="" disabled>Subject</option>
                  <option>General question</option>
                  <option>Table reservation</option>
                  <option>Catering & events</option>
                  <option>Wholesale beans</option>
                </select>
                <textarea required rows={6} className={field} placeholder="Your message" />
                <button className="btn">
                  Send message <Send size={15} />
                </button>
              </form>
            )}
          </Reveal>
          <Reveal delay={150}>
            <div className="relative h-full min-h-[420px]">
              <iframe
                title="Map"
                className="map-filter absolute inset-0 h-full w-full border-0 shadow-xl"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=-74.02%2C40.68%2C-73.96%2C40.72&layer=mapnik"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
