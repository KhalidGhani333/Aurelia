import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { therapists } from "@/lib/data";
import about from "@/assets/about-interior.jpg";
import flatlay from "@/assets/flatlay.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aurelia — Our London Spa Story" },
      { name: "description", content: "Meet the therapists, philosophy and craft behind Aurelia — London's modern spa sanctuary in Marylebone & Manchester." },
      { property: "og:title", content: "About Aurelia — Our London Spa Story" },
      { property: "og:description", content: "Meet the therapists, philosophy and craft behind Aurelia." },
      { property: "og:image", content: about },
      { name: "twitter:image", content: about },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="container-page pt-16 pb-20">
        <Reveal><p className="eyebrow">About us</p></Reveal>
        <Reveal delay={120}>
          <h1 className="display-lg mt-6 text-bronze-deep max-w-4xl">
            A quiet sanctuary, <span className="display-italic">carefully built</span> over a decade.
          </h1>
        </Reveal>
      </section>

      <section className="container-page grid lg:grid-cols-12 gap-12 items-start">
        <Reveal className="lg:col-span-7">
          <img src={about} alt="Interior of Aurelia's Marylebone spa" width={1280} height={1280} className="rounded-[2rem] w-full object-cover shadow-soft aspect-[3/2]" />
        </Reveal>
        <div className="lg:col-span-5 lg:pt-8">
          <Reveal>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Aurelia opened on a quiet Marylebone street in 2015. Our founder, a former Harley Street facialist, had grown tired of spas that felt like factories — same script, same products, same speed.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              We believe the body knows what it needs. Our role is to listen, then meet it with skill and stillness. Every therapist on our team trained for at least five years before joining us, and continues professional development through partnerships with the British Spa Association.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                { n: "2015", l: "Founded in Marylebone" },
                { n: "2022", l: "Opened in Manchester" },
                { n: "14k+", l: "Guests welcomed" },
                { n: "98%", l: "Would return" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-display text-3xl text-bronze-deep">{s.n}</p>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground mt-2">{s.l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Values */}
      <section className="container-page py-24 lg:py-32">
        <Reveal><p className="eyebrow">Our principles</p></Reveal>
        <Reveal delay={120}>
          <h2 className="display-lg mt-5 text-bronze-deep max-w-3xl">
            Four quiet commitments behind every <span className="display-italic">Aurelia visit.</span>
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {[
            { t: "Bespoke, never scripted", d: "Every treatment is shaped to you in the moment — never a one-size routine." },
            { t: "British botanical first", d: "We champion small UK apothecary houses. Cruelty-free, synthetic-fragrance-free." },
            { t: "Master therapists", d: "Five-plus years of training is our minimum. Continued education is built in." },
            { t: "Considered hospitality", d: "Linen, lighting, ceramics, scent — every detail chosen by hand, for you." },
          ].map((v, i) => (
            <Reveal key={v.t} delay={i * 100}>
              <div className="card-soft p-7 h-full">
                <h3 className="font-display text-xl text-bronze-deep">{v.t}</h3>
                <p className="text-muted-foreground mt-3 text-sm leading-relaxed">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary/50 py-24 lg:py-32">
        <div className="container-page">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-14">
            <div>
              <Reveal><p className="eyebrow">Our therapists</p></Reveal>
              <Reveal delay={120}>
                <h2 className="display-lg mt-5 text-bronze-deep max-w-2xl">
                  Meet our expert <span className="display-italic">wellness team.</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={240}>
              <Link to="/contact" className="btn-primary">Book with a therapist →</Link>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {therapists.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <article className="group">
                  <div className="aspect-[1/1] overflow-hidden rounded-2xl">
                    <img src={t.image} alt={t.name} width={400} height={400} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <div className="mt-5">
                    <h3 className="font-display text-2xl text-bronze-deep">{t.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{t.role}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-24 lg:py-32 grid lg:grid-cols-12 gap-12 items-center">
        <Reveal className="lg:col-span-6">
          <p className="eyebrow">Our apothecary</p>
          <h2 className="display-lg mt-5 text-bronze-deep">
            Botanicals, <span className="display-italic">considered.</span>
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            We blend our own treatment oils in small London batches — bergamot from Calabria, rose otto from Bulgaria, sandalwood ethically sourced from Western Australia. Everything we use on your skin we would happily use on our own.
          </p>
          <Link to="/services" className="btn-ghost mt-8">See what's in our oils</Link>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6">
          <img src={flatlay} alt="Botanical apothecary ingredients" width={1280} height={896} loading="lazy" className="rounded-[2rem] w-full object-cover" />
        </Reveal>
      </section>
    </div>
  );
}
