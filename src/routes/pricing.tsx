import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { plans, faqs } from "@/lib/data";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Memberships & Pricing — Aurelia London Spa" },
      { name: "description", content: "Monthly Aurelia memberships from £269. Tailored wellness rituals, exclusive perks and priority booking at our London & Manchester sanctuaries." },
      { property: "og:title", content: "Memberships & Pricing — Aurelia London" },
      { property: "og:description", content: "Monthly Aurelia memberships from £269 with priority booking and member perks." },
    ],
  }),
  component: PricingPage,
});

function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      <section className="container-page pt-16 pb-12 text-center max-w-3xl mx-auto">
        <Reveal><p className="eyebrow justify-center">Pricing & memberships</p></Reveal>
        <Reveal delay={120}>
          <h1 className="display-xl mt-6 text-bronze-deep">
            Considered pricing for <span className="display-italic">premium spa care.</span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Monthly memberships designed around how often you actually want to visit — with meaningful savings, priority access and quiet little extras.
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-24">
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 100}>
              <article
                className={`rounded-3xl p-8 h-full flex flex-col border transition-all ${
                  p.featured
                    ? "bg-bronze-deep text-cream border-bronze-deep shadow-elevated lg:scale-105"
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className={`font-display text-3xl ${p.featured ? "text-cream" : "text-bronze-deep"}`}>{p.name}</h3>
                  {p.featured && <span className="text-xs uppercase tracking-[0.18em] bg-cream/15 px-3 py-1 rounded-full">Most loved</span>}
                </div>
                <p className={`mt-3 text-sm ${p.featured ? "text-cream/75" : "text-muted-foreground"}`}>{p.tagline}</p>
                <p className={`font-display text-5xl mt-6 ${p.featured ? "text-cream" : "text-bronze-deep"}`}>
                  £{p.price}<span className={`text-base font-sans ${p.featured ? "text-cream/60" : "text-muted-foreground"}`}> / month</span>
                </p>

                <Link to="/contact" className={`mt-7 inline-flex items-center justify-center gap-2 py-3 rounded-full text-sm font-medium transition-colors ${p.featured ? "bg-cream text-bronze-deep hover:bg-blush" : "bg-bronze-deep text-cream hover:bg-bronze"}`}>
                  Become a member →
                </Link>

                <div className="mt-8 pt-7 border-t space-y-5 flex-1" style={{ borderColor: p.featured ? "rgba(255,255,255,0.15)" : "var(--border)" }}>
                  <div>
                    <p className={`text-xs uppercase tracking-[0.18em] mb-3 ${p.featured ? "text-blush" : "text-bronze"}`}>What you receive</p>
                    <ul className="space-y-2 text-sm">
                      {p.receive.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className={p.featured ? "text-blush" : "text-bronze"}>◆</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className={`text-xs uppercase tracking-[0.18em] mb-3 ${p.featured ? "text-blush" : "text-bronze"}`}>Member privileges</p>
                    <ul className="space-y-2 text-sm">
                      {p.perks.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className={p.featured ? "text-blush" : "text-bronze"}>○</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={400}>
          <p className="text-center text-sm text-muted-foreground mt-10">
            All memberships are 3-month minimum, then rolling. Cancel any time with 30 days' notice. VAT included.
          </p>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="bg-secondary/50 py-24 lg:py-32">
        <div className="container-page grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Reveal><p className="eyebrow">FAQ</p></Reveal>
            <Reveal delay={120}>
              <h2 className="display-lg mt-5 text-bronze-deep">
                Every essential question, <span className="display-italic">answered.</span>
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <Link to="/contact" className="btn-primary mt-8">Still curious? Contact us →</Link>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <ul className="space-y-3">
              {faqs.map((f, i) => {
                const open = openFaq === i;
                return (
                  <Reveal as="li" key={f.q} delay={i * 60}>
                    <div className="rounded-2xl bg-card border border-border overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(open ? null : i)}
                        className="w-full text-left flex items-center justify-between gap-4 p-6 hover:bg-secondary/40 transition-colors"
                        aria-expanded={open}
                      >
                        <span className="font-display text-xl text-bronze-deep">{f.q}</span>
                        <span className={`shrink-0 w-8 h-8 rounded-full grid place-items-center transition-all ${open ? "bg-bronze-deep text-cream rotate-45" : "bg-secondary text-bronze-deep"}`}>+</span>
                      </button>
                      <div
                        className="grid transition-all duration-500 ease-out"
                        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                      >
                        <div className="overflow-hidden">
                          <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{f.a}</p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
