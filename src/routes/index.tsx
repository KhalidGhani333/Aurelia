import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { services, testimonials, journal } from "@/lib/data";
import heroImg from "@/assets/hero-spa.jpg";
import flatlay from "@/assets/flatlay.jpg";
import ctaSpa from "@/assets/cta-spa.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aurelia — Award-Winning London Spa & Wellness Sanctuary" },
      { name: "description", content: "Bespoke massage, results-led facials and considered wellness rituals in Marylebone & Manchester. Discover Aurelia, London's modern spa sanctuary." },
      { property: "og:title", content: "Aurelia — Award-Winning London Spa & Wellness" },
      { property: "og:description", content: "Bespoke massage, facials and wellness rituals in Marylebone & Manchester." },
      { property: "og:image", content: heroImg },
      { name: "twitter:image", content: heroImg },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="container-page pt-12 lg:pt-16 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 relative z-10">
            <Reveal>
              <p className="eyebrow">Award-winning spa experience</p>
            </Reveal>
            <Reveal delay={120}>
              <h1 className="display-xl mt-6 text-bronze-deep">
                Elevate your <span className="display-italic text-bronze">well-being</span> with quiet luxury.
              </h1>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-7 text-lg text-muted-foreground max-w-lg leading-relaxed">
                A modern London sanctuary where ancient ritual meets refined modern technique. Discover treatments designed around you — not the other way around.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary">Book a Treatment <span aria-hidden>→</span></Link>
                <Link to="/services" className="btn-ghost">Explore Services</Link>
              </div>
            </Reveal>
            <Reveal delay={480}>
              <div className="mt-12 flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex -space-x-3">
                  {[1,2,3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-blush border-2 border-cream" />
                  ))}
                </div>
                <div>
                  <p className="text-bronze-deep font-medium">★★★★★ 4.9 / 5</p>
                  <p>from 2,400+ verified guests</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 relative">
            <Reveal delay={200} className="relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 rounded-full bg-blush/60 blur-2xl" />
              <div className="absolute -bottom-8 -right-4 w-40 h-40 rounded-full bg-sage/40 blur-3xl" />
              <img
                src={heroImg}
                alt="A woman receiving a facial treatment in a candle-lit Aurelia spa room"
                width={1536}
                height={1280}
                className="relative rounded-[2rem] shadow-elevated object-cover w-full aspect-[4/5]"
              />
              <div className="absolute -bottom-6 -left-6 bg-cream rounded-2xl shadow-soft p-5 w-56 hidden md:block">
                <p className="text-xs uppercase tracking-[0.18em] text-bronze">Today's ritual</p>
                <p className="font-display text-xl text-bronze-deep mt-1">Aromatherapy Reset</p>
                <p className="text-xs text-muted-foreground mt-2">60 min · from £120</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="border-y border-border bg-secondary/40">
        <div className="container-page py-10">
          <p className="text-center text-xs uppercase tracking-[0.22em] text-muted-foreground mb-6">
            Featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 opacity-70 font-display text-xl text-bronze-deep">
            <span>Vogue UK</span>
            <span className="opacity-30">·</span>
            <span>Condé Nast Traveller</span>
            <span className="opacity-30">·</span>
            <span>The Times</span>
            <span className="opacity-30">·</span>
            <span>Tatler</span>
            <span className="opacity-30">·</span>
            <span>Harper's Bazaar</span>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="container-page py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-16">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow">Signature treatments</p></Reveal>
            <Reveal delay={120}>
              <h2 className="display-lg mt-5 text-bronze-deep">
                Crafted rituals for a <span className="display-italic">slower</span>, softer pace.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:pt-12">
            <Reveal delay={240}>
              <p className="text-muted-foreground leading-relaxed">
                Each treatment begins with a private consultation and is shaped to your skin, body and mood that day. No conveyor-belt bookings — only thoughtful, results-led care.
              </p>
              <Link to="/services" className="btn-ghost mt-6">View all services</Link>
            </Reveal>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 100} as="article">
              <Link to="/services" className="card-soft block overflow-hidden h-full">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={s.image}
                    alt={s.title}
                    width={1024} height={1280}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.18em] text-bronze">{s.duration}</p>
                  <h3 className="font-display text-2xl text-bronze-deep mt-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.summary}</p>
                  <p className="text-sm text-bronze-deep font-medium mt-4">{s.price} →</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT TEASE */}
      <section className="bg-secondary/50">
        <div className="container-page py-24 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <img src={flatlay} alt="Aurelia botanical apothecary flat-lay" width={1280} height={896} loading="lazy" className="rounded-[2rem] shadow-soft w-full object-cover" />
          </Reveal>
          <div className="lg:col-span-6">
            <Reveal><p className="eyebrow">About Aurelia</p></Reveal>
            <Reveal delay={120}>
              <h2 className="display-lg mt-5 text-bronze-deep">
                Wellness is more than a treatment — it is a <span className="display-italic">ritual</span>.
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Founded in 2015 in Marylebone, Aurelia was born from a quiet frustration with rushed, formulaic spa visits. Our therapists trained in Bali, Kyoto and London — bringing a depth of skill that meets every guest exactly where they are.
              </p>
            </Reveal>
            <Reveal delay={360}>
              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { n: "14k+", l: "Happy guests" },
                  { n: "11", l: "Years in London" },
                  { n: "98%", l: "Return rate" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-display text-4xl text-bronze-deep">{s.n}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-2">{s.l}</p>
                  </div>
                ))}
              </div>
              <Link to="/about" className="btn-ghost mt-10">Our story</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="container-page py-24 lg:py-32">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal><p className="eyebrow justify-center">The Aurelia process</p></Reveal>
          <Reveal delay={120}>
            <h2 className="display-lg mt-5 text-bronze-deep">
              Transforming your visit into <span className="display-italic">pure restoration.</span>
            </h2>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { n: "01", t: "Book your appointment", d: "Choose your treatment, date and therapist through our seamless booking. We confirm instantly and send gentle reminders." },
            { n: "02", t: "Personalised consultation", d: "On arrival, our experts assess your skin, body and wellness goals — then tailor every element of your session around you." },
            { n: "03", t: "Restore & glow", d: "Settle into calming ambiance, premium products, soothing aromatherapy and the unhurried care of a master therapist." },
          ].map((step, i) => (
            <Reveal key={step.n} delay={i * 120} as="article">
              <div className="card-soft p-8 h-full">
                <p className="font-display italic text-5xl text-bronze/40">{step.n}</p>
                <h3 className="font-display text-2xl text-bronze-deep mt-4">{step.t}</h3>
                <p className="text-muted-foreground mt-3 leading-relaxed">{step.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-bronze-deep text-cream py-24 lg:py-32 overflow-hidden">
        <div className="container-page">
          <Reveal><p className="eyebrow text-blush" style={{}}>Testimonials</p></Reveal>
          <Reveal delay={120}>
            <h2 className="display-lg mt-5 max-w-2xl">
              Where our guests share their <span className="display-italic">wellness journey.</span>
            </h2>
          </Reveal>
        </div>
        <div className="mt-14 flex gap-6 overflow-hidden mask-fade">
          <div className="flex gap-6 shrink-0 animate-[marquee_45s_linear_infinite]">
            {[...testimonials, ...testimonials].map((t, i) => (
              <article key={i} className="w-[340px] md:w-[420px] shrink-0 bg-cream/5 backdrop-blur-sm border border-cream/10 rounded-2xl p-7">
                <p className="text-blush">{"★".repeat(t.rating)}</p>
                <p className="mt-4 leading-relaxed text-cream/90">"{t.quote}"</p>
                <div className="mt-6 pt-5 border-t border-cream/10">
                  <p className="font-medium">{t.name}</p>
                  <p className="text-sm text-cream/60">{t.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL */}
      <section className="container-page py-24 lg:py-32">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
          <div>
            <Reveal><p className="eyebrow">Journal</p></Reveal>
            <Reveal delay={120}>
              <h2 className="display-lg mt-5 text-bronze-deep">
                Wellness insights & <span className="display-italic">beauty tips.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={240}>
            <Link to="/journal" className="btn-ghost">Explore the journal</Link>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {journal.map((j, i) => (
            <Reveal key={j.slug} delay={i * 120} as="article">
              <Link to="/journal" className="block group">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img src={j.image} alt={j.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-bronze mt-5">{j.date} · {j.minutes} min read</p>
                <h3 className="font-display text-2xl text-bronze-deep mt-2 group-hover:text-bronze transition-colors">{j.title}</h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{j.excerpt}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-24 lg:pb-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] min-h-[420px] flex items-end p-10 md:p-16 text-cream">
            <img src={ctaSpa} alt="Aurelia treatment room at dusk" width={1536} height={1024} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-bronze-deep via-bronze-deep/70 to-transparent" />
            <div className="relative max-w-xl">
              <p className="eyebrow text-blush">Get started</p>
              <h2 className="display-lg mt-5">Ready to begin your spa journey?</h2>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-primary bg-cream !text-bronze-deep hover:bg-blush">Book a Treatment →</Link>
                <Link to="/services" className="btn-ghost border-cream/40 text-cream hover:bg-cream hover:!text-bronze-deep">Explore Services</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
