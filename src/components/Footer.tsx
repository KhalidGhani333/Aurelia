import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="bg-bronze-deep text-cream mt-24">
      <div className="container-page py-20">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-full bg-cream text-bronze-deep grid place-items-center font-display text-xl italic">A</span>
              <span className="font-display text-3xl">Aurelia</span>
            </Link>
            <p className="mt-6 max-w-md text-cream/75 leading-relaxed">
              A modern London sanctuary for ritual, restoration and considered wellness. Born from a love of botanical apothecary and quiet luxury.
            </p>
            <form
              onSubmit={(e) => { e.preventDefault(); if (email) { setDone(true); setEmail(""); } }}
              className="mt-8 flex max-w-md rounded-full bg-cream/10 border border-cream/20 overflow-hidden"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.co.uk"
                className="flex-1 bg-transparent px-5 py-3 text-sm placeholder:text-cream/50 focus:outline-none"
              />
              <button type="submit" className="px-5 text-sm font-medium bg-cream text-bronze-deep hover:bg-blush transition-colors">
                {done ? "Thank you ✓" : "Subscribe"}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs tracking-[0.22em] uppercase text-cream/50 mb-5">Visit</p>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="link-underline">Home</Link></li>
              <li><Link to="/about" className="link-underline">About</Link></li>
              <li><Link to="/services" className="link-underline">Services</Link></li>
              <li><Link to="/pricing" className="link-underline">Pricing</Link></li>
              <li><Link to="/journal" className="link-underline">Journal</Link></li>
              <li><Link to="/contact" className="link-underline">Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="text-xs tracking-[0.22em] uppercase text-cream/50 mb-5">Studios</p>
            <address className="not-italic text-sm space-y-4 text-cream/85">
              <div>
                <p className="font-medium text-cream">Marylebone</p>
                <p>42 Chiltern Street<br/>London W1U 7QJ</p>
              </div>
              <div>
                <p className="font-medium text-cream">Manchester</p>
                <p>18 Hardman Street<br/>Manchester M3 3HF</p>
              </div>
            </address>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs tracking-[0.22em] uppercase text-cream/50 mb-5">Contact</p>
            <ul className="space-y-3 text-sm text-cream/85">
              <li><a href="tel:+442071234567" className="link-underline">+44 (0)20 7123 4567</a></li>
              <li><a href="mailto:hello@aureliaspa.co.uk" className="link-underline">hello@aureliaspa.co.uk</a></li>
              <li className="pt-3">Mon–Fri · 09:00–20:00<br/>Sat–Sun · 10:00–18:00</li>
            </ul>
            <div className="mt-6 flex gap-3">
              {["Instagram", "Facebook", "LinkedIn"].map((s) => (
                <a key={s} href="#" aria-label={s} className="w-9 h-9 rounded-full border border-cream/25 grid place-items-center text-xs hover:bg-cream hover:text-bronze-deep transition-colors">
                  {s[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/15 flex flex-col md:flex-row justify-between gap-4 text-xs text-cream/55">
          <p>© {new Date().getFullYear()} Aurelia Spa & Wellness Ltd. Registered in England & Wales · 12345678</p>
          <div className="flex gap-6">
            <a href="#" className="link-underline">Privacy</a>
            <a href="#" className="link-underline">Terms</a>
            <a href="#" className="link-underline">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
