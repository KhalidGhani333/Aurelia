import aromatherapy from "@/assets/service-aromatherapy.jpg";
import hotstone from "@/assets/service-hotstone.jpg";
import facial from "@/assets/service-facial.jpg";
import bodypolish from "@/assets/service-bodypolish.jpg";
import t1 from "@/assets/therapist-1.jpg";
import t2 from "@/assets/therapist-2.jpg";
import t3 from "@/assets/therapist-3.jpg";
import blog1 from "@/assets/blog-1.jpg";
import blog2 from "@/assets/blog-2.jpg";
import blog3 from "@/assets/blog-3.jpg";

export const services = [
  {
    slug: "aromatherapy-massage",
    title: "Aromatherapy Massage",
    duration: "60 / 90 min",
    price: "from £120",
    image: aromatherapy,
    summary: "Bespoke essential-oil massage that eases tension and re-tunes the nervous system.",
    description:
      "Begin with a private consultation to choose from our apothecary of British-blended oils — bergamot, rose otto, sandalwood. Slow, intuitive bodywork follows, designed to soften muscle tension and steady the breath.",
    benefits: ["Lowers cortisol & stress", "Improves sleep quality", "Eases muscular tension"],
  },
  {
    slug: "hot-stone-therapy",
    title: "Hot Stone Therapy",
    duration: "75 min",
    price: "from £145",
    image: hotstone,
    summary: "Volcanic basalt stones radiate warmth deep into tired muscles for total release.",
    description:
      "Heated basalt stones, glided in long flowing strokes, melt away holding patterns the body has carried for weeks. A grounding ritual ideal for the colder months.",
    benefits: ["Deep muscular release", "Improves circulation", "Calms the mind"],
  },
  {
    slug: "radiance-facial",
    title: "Radiance Facial",
    duration: "60 min",
    price: "from £110",
    image: facial,
    summary: "Hand-finished, results-led facial that restores clarity, brightness and an even glow.",
    description:
      "A meticulous cleanse, gentle enzymatic exfoliation and a custom serum infusion using British botanicals. Finished with sculpting facial massage and a cooling jade roller.",
    benefits: ["Restores radiance", "Refines pores", "Hydrates & plumps"],
  },
  {
    slug: "detox-body-polish",
    title: "Detox Body Polish",
    duration: "45 min",
    price: "from £95",
    image: bodypolish,
    summary: "A mineral-rich exfoliation ritual that leaves skin softened, renewed and luminous.",
    description:
      "Cornish sea salt and sweet almond oil are warmed and worked across the body in sweeping circular motions. Followed by a cocooning hydration mask and shower-rinse.",
    benefits: ["Smooths & softens", "Stimulates lymph flow", "Wakes dull skin"],
  },
] as const;

export const therapists = [
  { name: "Eleanor Whitfield", role: "Lead Facialist & Clinic Director", image: t3 },
  { name: "Marcus Bennett", role: "Body Alignment Therapist", image: t2 },
  { name: "Saoirse Hartley", role: "Aromatherapy Specialist", image: t1 },
];

export const testimonials = [
  {
    quote:
      "Everything felt curated and considered. The aromatherapy session was a dream — beautiful scents, perfect pressure and a serene environment.",
    name: "Olivia Parker",
    role: "Beauty Editor, London",
    rating: 5,
  },
  {
    quote:
      "Aurelia exceeded every expectation. The deep tissue work undid years of desk-bound tension. My new monthly ritual.",
    name: "Daniel Harris",
    role: "Travel Writer",
    rating: 5,
  },
  {
    quote:
      "The atmosphere instantly calms you. My skin looked transformed after a single radiance facial — quietly remarkable.",
    name: "Sophia Bennett",
    role: "Wellness Founder",
    rating: 5,
  },
  {
    quote:
      "My go-to for monthly resets. The hot stone therapy is unmatched anywhere I've travelled in the UK or abroad.",
    name: "Liam Crawford",
    role: "Architect, Manchester",
    rating: 5,
  },
  {
    quote:
      "Every detail feels luxurious — from the lighting to the linen. I leave feeling lighter, calmer, completely renewed.",
    name: "Isabella Gomez",
    role: "Creative Director",
    rating: 5,
  },
  {
    quote:
      "The wellness package was thoughtfully tailored. The team genuinely listened. Worth every minute and every penny.",
    name: "Emma Richardson",
    role: "Fashion Stylist",
    rating: 5,
  },
];

export const plans = [
  {
    name: "Haven",
    price: 269,
    tagline: "A monthly pause. Your gateway ritual.",
    receive: [
      "Tranquillity full-body massage (60 min)",
      "Botanical facial therapy",
      "Aromatic foot ritual",
    ],
    perks: [
      "10% off additional treatments",
      "Complimentary seasonal aroma infusion",
      "Priority weekend booking",
    ],
    featured: false,
  },
  {
    name: "Elysian",
    price: 449,
    tagline: "Our most-loved membership. A balanced wellness rhythm.",
    receive: [
      "2× Harmony signature massages",
      "1× Hot stone restoration",
      "1× Detoxifying body polish",
    ],
    perks: [
      "15% off all services",
      "20% off retail apothecary",
      "Monthly wellness consultation",
    ],
    featured: true,
  },
  {
    name: "Lumina",
    price: 629,
    tagline: "An immersive monthly programme for true devotees.",
    receive: [
      "3× Elite therapeutic massages",
      "2× Hot stone melt sessions",
      "1× Deep muscle renewal (90 min)",
    ],
    perks: [
      "25% off additional treatments",
      "30% off all retail products",
      "Access to our private healing suite",
    ],
    featured: false,
  },
];

export const faqs = [
  {
    q: "Do I need to book in advance?",
    a: "We recommend booking at least 48 hours ahead, particularly for weekends. Walk-ins are welcome subject to availability and we keep a small number of slots free each day for spontaneous visits.",
  },
  {
    q: "What products do you use? Are they UK-sourced?",
    a: "Wherever possible, yes. Our apothecary is built around British botanical houses such as Aromatherapy Associates, ila and Votary, alongside our own Aurelia-blended oils. Everything is cruelty-free and free from synthetic fragrance.",
  },
  {
    q: "Can I request a male or female therapist?",
    a: "Of course. Please note your preference at the time of booking and we will do everything we can to accommodate it.",
  },
  {
    q: "How long do the treatments take?",
    a: "Treatments range from 30 minutes (express rituals) up to 120 minutes (signature journeys). Each booking includes 15 minutes of consultation and quiet time before and after.",
  },
  {
    q: "What should I wear during a massage?",
    a: "You will be left in private to undress to your level of comfort. We provide warm robes, slippers and disposable underwear. Modesty is preserved at all times with sheets and towels.",
  },
  {
    q: "Do you offer gift vouchers?",
    a: "Yes — beautifully presented physical and digital vouchers are available for any value or specific treatment. They are valid for 12 months from purchase.",
  },
];

export const journal = [
  {
    slug: "wellness-at-home",
    image: blog1,
    title: "Wellness at Home: Simple Rituals for Daily Restoration",
    author: "Olivia Gray",
    role: "Wellness Coach",
    date: "12 March 2026",
    excerpt: "Five quiet practices to weave into your day — from morning breathwork to a candle-lit evening unwind.",
    minutes: 6,
  },
  {
    slug: "luxury-facials",
    image: blog2,
    title: "Five Facial Treatments That Genuinely Transform the Skin",
    author: "Sophia Bennett",
    role: "Skincare Specialist",
    date: "28 February 2026",
    excerpt: "An honest guide to the facials worth your time, from gentle enzyme peels to micro-current sculpting.",
    minutes: 8,
  },
  {
    slug: "aromatherapy-science",
    image: blog3,
    title: "Why Aromatherapy Works: The Science Behind the Scents",
    author: "Liam Parker",
    role: "Aromatherapist",
    date: "07 February 2026",
    excerpt: "How essential oils interact with the limbic system — and the three blends our therapists return to again and again.",
    minutes: 5,
  },
];
