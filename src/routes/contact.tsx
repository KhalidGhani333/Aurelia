import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Treatment — Aurelia London Spa" },
      { name: "description", content: "Book your Aurelia spa treatment in Marylebone or Manchester. Or simply get in touch — our concierge team responds within one working day." },
      { property: "og:title", content: "Book a Treatment — Aurelia London Spa" },
      { property: "og:description", content: "Book your Aurelia spa treatment in Marylebone or Manchester." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", treatment: services[0].title, location: "Marylebone", date: "", message: "",
  });

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <section className="container-page pt-16 pb-12">
        <Reveal><p className="eyebrow">Book & contact</p></Reveal>
        <Reveal delay={120}>
          <h1 className="display-xl mt-6 text-bronze-deep max-w-4xl">
            Begin your <span className="display-italic">Aurelia journey.</span>
          </h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">
            Submit a booking request below — our concierge will confirm availability within one working day. Prefer a chat? Call us on <a className="link-underline text-bronze-deep" href="tel:+442071234567">+44 (0)20 7123 4567</a>.
          </p>
        </Reveal>
      </section>

      <section className="container-page pb-24 lg:pb-32 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="bg-card border border-border rounded-3xl p-8 lg:p-10 space-y-6"
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto rounded-full bg-sage/30 grid place-items-center text-bronze-deep text-2xl">✓</div>
                  <h2 className="display-lg mt-6 text-bronze-deep">Thank you, {form.name.split(" ")[0] || "friend"}.</h2>
                  <p className="mt-4 text-muted-foreground">We've received your request and will confirm your slot shortly. Keep an eye on your inbox.</p>
                  <button type="button" onClick={() => { setSubmitted(false); setForm({ ...form, name: "", email: "", phone: "", message: "" }); }} className="btn-ghost mt-8">Send another</button>
                </div>
              ) : (
                <>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Full name" required>
                      <input required value={form.name} onChange={update("name")} className="input-base" placeholder="Charlotte Hughes" />
                    </Field>
                    <Field label="Email" required>
                      <input type="email" required value={form.email} onChange={update("email")} className="input-base" placeholder="you@email.co.uk" />
                    </Field>
                    <Field label="Phone">
                      <input type="tel" value={form.phone} onChange={update("phone")} className="input-base" placeholder="+44 7700 900000" />
                    </Field>
                    <Field label="Preferred date">
                      <input type="date" value={form.date} onChange={update("date")} className="input-base" />
                    </Field>
                    <Field label="Treatment">
                      <select value={form.treatment} onChange={update("treatment")} className="input-base">
                        {services.map((s) => <option key={s.slug}>{s.title}</option>)}
                        <option>Bespoke programme</option>
                      </select>
                    </Field>
                    <Field label="Location">
                      <select value={form.location} onChange={update("location")} className="input-base">
                        <option>Marylebone</option>
                        <option>Manchester</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Anything else we should know?">
                    <textarea rows={5} value={form.message} onChange={update("message")} className="input-base resize-none" placeholder="Allergies, preferences, occasions…" />
                  </Field>
                  <button type="submit" className="btn-primary w-full sm:w-auto">Request booking →</button>
                  <p className="text-xs text-muted-foreground">By submitting you agree to our privacy policy. We'll never share your details.</p>
                </>
              )}
            </form>
          </Reveal>
        </div>

        <div className="lg:col-span-5 space-y-8">
          <Reveal>
            <div className="card-soft p-7">
              <p className="eyebrow">Marylebone</p>
              <h3 className="font-display text-2xl text-bronze-deep mt-4">42 Chiltern Street, London W1U 7QJ</h3>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>Mon–Fri · 09:00 – 20:00</li>
                <li>Sat–Sun · 10:00 – 18:00</li>
                <li><a href="tel:+442071234567" className="link-underline text-bronze-deep">+44 (0)20 7123 4567</a></li>
                <li><a href="mailto:london@aureliaspa.co.uk" className="link-underline text-bronze-deep">london@aureliaspa.co.uk</a></li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="card-soft p-7">
              <p className="eyebrow">Manchester</p>
              <h3 className="font-display text-2xl text-bronze-deep mt-4">18 Hardman Street, Manchester M3 3HF</h3>
              <ul className="mt-5 space-y-2 text-sm text-muted-foreground">
                <li>Mon–Fri · 10:00 – 20:00</li>
                <li>Sat–Sun · 10:00 – 18:00</li>
                <li><a href="tel:+441612345678" className="link-underline text-bronze-deep">+44 (0)161 234 5678</a></li>
                <li><a href="mailto:manchester@aureliaspa.co.uk" className="link-underline text-bronze-deep">manchester@aureliaspa.co.uk</a></li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <div className="rounded-3xl overflow-hidden h-64 bg-secondary border border-border">
              <iframe
                title="Aurelia Marylebone Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.0123533810143!2d-0.15392688422960627!3d51.52097337963953!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761ac68a98c8f5%3A0xcf8e02d4b9a0c0a8!2s42%20Chiltern%20St%2C%20London%20W1U%207QJ%2C%20UK!5e0!3m2!1sen!2s!4v1678901234567!5m2!1sen!2s"
                className="w-full h-full"
                loading="lazy"
                allowFullScreen={true}
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <style>{`
        .input-base {
          width: 100%;
          background: var(--background);
          border: 1px solid var(--border);
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          font-size: 0.9rem;
          color: var(--foreground);
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input-base:focus {
          outline: none;
          border-color: var(--bronze);
          box-shadow: 0 0 0 3px color-mix(in oklab, var(--bronze) 18%, transparent);
        }
      `}</style>
    </div>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-[0.16em] text-bronze block mb-2">
        {label}{required && <span className="text-bronze-deep"> *</span>}
      </span>
      {children}
    </label>
  );
}
