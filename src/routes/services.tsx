import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Spa Treatments & Services — Aurelia London" },
      { name: "description", content: "Browse Aurelia's signature massage, facial and body treatments. Bespoke wellness in Marylebone & Manchester." },
      { property: "og:title", content: "Spa Treatments & Services — Aurelia London" },
      { property: "og:description", content: "Bespoke massage, facials and body treatments at Aurelia London." },
      { property: "og:image", content: services[0].image },
      { name: "twitter:image", content: services[0].image },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <div>
      <section className="container-page pt-16 pb-12">
        <Reveal><p className="eyebrow">Treatments & rituals</p></Reveal>
        <Reveal delay={120}>
          <h1 className="display-xl mt-6 text-bronze-deep max-w-4xl">
            Treatments shaped <span className="display-italic">around you.</span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Whether you have an hour to soften the week, or an entire afternoon to truly reset, our treatments are unhurried and unmistakably tailored.
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-24 lg:pb-32 space-y-16 lg:space-y-24">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 80} as="article">
            <div className={`grid lg:grid-cols-12 gap-10 items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}>
              <div className="lg:col-span-6">
                <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft">
                  <img src={s.image} alt={s.title} width={1024} height={1280} loading="lazy" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="lg:col-span-6">
                <p className="eyebrow">{s.duration} · {s.price}</p>
                <h2 className="display-lg mt-5 text-bronze-deep">{s.title}</h2>
                <p className="mt-5 text-muted-foreground leading-relaxed">{s.summary}</p>
                <p className="mt-4 text-muted-foreground leading-relaxed">{s.description}</p>
                <ul className="mt-7 space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex gap-3 text-sm">
                      <span className="text-bronze">◆</span> <span className="text-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-primary">Book this treatment →</Link>
                  <Link to="/pricing" className="btn-ghost">View memberships</Link>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="bg-secondary/60 py-20">
        <div className="container-page text-center max-w-2xl mx-auto">
          <Reveal>
            <h2 className="display-lg text-bronze-deep">Looking for something <span className="display-italic">specific?</span></h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              From bridal preparation to maternity rituals, prenatal massage to corporate wellness days — we craft bespoke programmes on request. Speak with our concierge team.
            </p>
            <Link to="/contact" className="btn-primary mt-8">Speak with our concierge →</Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
