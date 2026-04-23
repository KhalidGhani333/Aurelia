import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { journal } from "@/lib/data";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — Wellness Insights from Aurelia" },
      { name: "description", content: "Slow reading on facials, aromatherapy, breathwork and the modern art of feeling well — from the Aurelia London team." },
      { property: "og:title", content: "Journal — Wellness Insights from Aurelia" },
      { property: "og:description", content: "Slow reading on wellness, skincare and aromatherapy from the Aurelia team." },
      { property: "og:image", content: journal[0].image },
      { name: "twitter:image", content: journal[0].image },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  const [feature, ...rest] = journal;
  return (
    <div>
      <section className="container-page pt-16 pb-12">
        <Reveal><p className="eyebrow">The Aurelia journal</p></Reveal>
        <Reveal delay={120}>
          <h1 className="display-xl mt-6 text-bronze-deep max-w-4xl">
            Slow reading on the <span className="display-italic">modern art</span> of feeling well.
          </h1>
        </Reveal>
      </section>

      {/* Featured */}
      <section className="container-page pb-20">
        <Reveal>
          <Link to="/journal" className="grid lg:grid-cols-12 gap-10 items-center group">
            <div className="lg:col-span-7 aspect-[5/3] overflow-hidden rounded-[2rem]">
              <img src={feature.image} alt={feature.title} width={1024} height={768} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="lg:col-span-5">
              <p className="eyebrow">Featured · {feature.date}</p>
              <h2 className="display-lg mt-5 text-bronze-deep group-hover:text-bronze transition-colors">{feature.title}</h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">{feature.excerpt}</p>
              <div className="mt-7 flex items-center gap-3 text-sm text-muted-foreground">
                <span className="w-9 h-9 rounded-full bg-blush" />
                <div>
                  <p className="text-foreground font-medium">{feature.author}</p>
                  <p>{feature.role} · {feature.minutes} min read</p>
                </div>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Rest */}
      <section className="container-page pb-24 lg:pb-32">
        <div className="grid md:grid-cols-2 gap-10">
          {rest.map((j, i) => (
            <Reveal key={j.slug} delay={i * 100} as="article">
              <Link to="/journal" className="block group">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img src={j.image} alt={j.title} width={1024} height={768} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-bronze mt-5">{j.date} · {j.minutes} min read</p>
                <h3 className="font-display text-2xl text-bronze-deep mt-2 group-hover:text-bronze transition-colors">{j.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{j.excerpt}</p>
                <p className="mt-5 text-sm text-bronze-deep font-medium link-underline">Read article →</p>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <div className="text-center mt-20 p-10 rounded-3xl bg-secondary/60">
            <h3 className="display-lg text-bronze-deep">More stories soon.</h3>
            <p className="mt-4 text-muted-foreground">Subscribe below for monthly journal entries delivered to your inbox.</p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
