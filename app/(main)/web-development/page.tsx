"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

type Ease = [number, number, number, number];
const EASE: Ease = [0.22, 1, 0.36, 1];
const PORTAL_URL = "https://pay.bshopafrica.com";

function openChat() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("bshop_open_chat"));
}

/* ─── Data ───────────────────────────────────────────────────────────────── */

interface Package {
  id: string;
  name: string;
  price: number;
  badge?: string;
  best?: boolean;
  features: string[];
  checkoutPath: string;
}

const PACKAGES: Package[] = [
  {
    id: "basic",
    name: "Basic Website",
    price: 1010,
    features: [
      "Basic Website (Landing Page, Product Page, About Us, Contact Us)",
      "Web Hosting included",
      "Domain Registration included",
      "Emails: up to 5 accounts (free year 1)",
    ],
    checkoutPath: "/checkout/basic",
  },
  {
    id: "standard",
    name: "Standard Website",
    price: 2190,
    badge: "Most Popular",
    best: true,
    features: [
      "Website (Landing Page, Product Page, About Us, Contact Us + 2 extra pages)",
      "Web Hosting included",
      "Domain Registration included",
      "Emails: up to 20 accounts (free year 1)",
    ],
    checkoutPath: "/checkout/standard",
  },
  {
    id: "premium",
    name: "Premium Website",
    price: 12360,
    features: [
      "Custom Website (up to 6 pages or more based on needs)",
      "Web Hosting included",
      "Domain Registration included",
      "Emails: up to 50 accounts (free year 1)",
    ],
    checkoutPath: "/checkout/premium",
  },
];

const WHY_CARDS = [
  {
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>,
    title: "Fixed Pricing",
    desc: "No surprises. What you see is what you pay.",
  },
  {
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    title: "African Market Focus",
    desc: "We understand your market and your clients.",
  },
  {
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    title: "All Inclusive",
    desc: "Hosting, domain and emails included in every package.",
  },
  {
    icon: <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>,
    title: "Ongoing Support",
    desc: "We don't just build and leave. We stay with you.",
  },
];

const PROCESS_STEPS = [
  { n: "01", title: "Choose Your Package", desc: "Pick the plan that fits your needs" },
  { n: "02", title: "Fill in Your Details", desc: "Tell us about your business and requirements" },
  { n: "03", title: "Make Payment", desc: "Secure payment via PayPal" },
  { n: "04", title: "We Build Your Site", desc: "Sit back while our team gets to work" },
];

const FAQ_ITEMS = [
  {
    q: "What is included in the hosting?",
    a: "Every package includes web hosting for 1 year, a free domain name for the first year, and email accounts for your team.",
  },
  {
    q: "How long does it take to build my website?",
    a: "Basic websites take 7 to 14 days. Standard websites take 14 to 21 days. Premium websites take 21 to 45 days depending on complexity.",
  },
  {
    q: "Can I request changes after the site is delivered?",
    a: "Yes. Every package includes a revision round before final delivery.",
  },
  {
    q: "What happens after year 1?",
    a: "Hosting and domain renewal fees apply from year 2 onwards at our standard rates available on bshopafrica.com/hosting",
  },
  {
    q: "Do you work with clients outside Rwanda?",
    a: "Yes. I work with clients across Africa and internationally.",
  },
];

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-[#3b0764] via-[#6B21A8] to-[#4c1d95] pt-36 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[460px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(216,180,254,0.4) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.span
          className="inline-block px-4 py-1.5 bg-white/15 text-white text-xs font-semibold tracking-widest rounded-full uppercase mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Web Development
        </motion.span>

        <motion.h1
          className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.08] tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.75, ease: EASE }}
        >
          We Build Websites That<br />
          <span className="text-purple-200">Work For Your Business</span>
        </motion.h1>

        <motion.p
          className="text-lg sm:text-xl text-purple-200 mb-10 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.65 }}
        >
          Professional web development services tailored for African businesses. Fixed prices, no hidden fees, delivered on time.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <a
            href="#packages"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm text-white border-2 border-white hover:bg-white hover:text-[#6B21A8] transition-all duration-300"
          >
            View Packages
          </a>
          <button
            onClick={openChat}
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-bold text-sm text-white border-2 border-white/40 hover:border-white hover:bg-white/10 transition-all duration-300"
          >
            Talk to Us
          </button>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Why Choose Us ──────────────────────────────────────────────────────── */
function WhySection() {
  return (
    <section className="bg-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-[#6B21A8] text-xs font-semibold tracking-widest rounded-full uppercase mb-4">
            Why Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-black">
            Why Choose Us
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.65, ease: EASE }}
              whileHover={{ y: -6, boxShadow: "0 20px 50px rgba(107,33,168,0.14)" }}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-md hover:border-purple-200 cursor-default transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#6B21A8] flex items-center justify-center mb-4">{card.icon}</div>
              <h3 className="text-base font-bold text-black mb-2">{card.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Count-up hook ──────────────────────────────────────────────────────── */
function useCountUp(target: number, duration = 1200) {
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = Date.now();
    const tick = () => {
      const progress = Math.min((Date.now() - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, target, duration]);
  return { ref, count };
}

/* ─── Package Card ───────────────────────────────────────────────────────── */
function PackageCard({ pkg, index }: { pkg: Package; index: number }) {
  const { ref: priceRef, count: priceCount } = useCountUp(pkg.price);

  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.13, duration: 0.65, ease: EASE }}
      className="h-full"
    >
      <div
        className={`relative h-full rounded-2xl p-6 flex flex-col transition-shadow duration-300 hover:shadow-2xl ${
          pkg.best
            ? "bg-[#6B21A8] text-white animate-border-pulse"
            : "bg-white text-black border border-gray-100 shadow-lg"
        }`}
      >
        {pkg.badge && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-[#6B21A8] text-xs font-black tracking-widest px-5 py-1.5 rounded-full shadow-lg border-2 border-[#6B21A8] uppercase whitespace-nowrap">
            <svg className="w-3.5 h-3.5 inline mr-1" viewBox="0 0 24 24" fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/></svg>{pkg.badge}
          </div>
        )}

        <h3 className={`text-xl font-bold mt-2 ${pkg.best ? "text-white" : "text-black"}`}>
          {pkg.name}
        </h3>

        <div className="mt-4 mb-6">
          <div className="flex items-end gap-1">
            <span ref={priceRef} className={`text-4xl sm:text-5xl font-black leading-none ${pkg.best ? "text-white" : "text-[#6B21A8]"}`}>
              ${priceCount.toLocaleString()}
            </span>
            <span className={`mb-1 text-sm font-medium ${pkg.best ? "text-purple-300" : "text-gray-600"}`}>
              USD
            </span>
          </div>
        </div>

        <div className={`h-px mb-6 ${pkg.best ? "bg-purple-500" : "bg-gray-100"}`} />

        <ul className="space-y-3 flex-1">
          {pkg.features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <svg
                className={`w-4 h-4 mt-0.5 flex-shrink-0 ${pkg.best ? "text-purple-200" : "text-[#6B21A8]"}`}
                viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className={pkg.best ? "text-purple-100" : "text-gray-600"}>{f}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a
            href={`${PORTAL_URL}${pkg.checkoutPath}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative overflow-hidden group flex items-center justify-center w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 ${
              pkg.best
                ? "bg-white text-[#6B21A8] hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]"
                : "bg-[#6B21A8] text-white hover:shadow-[0_0_20px_rgba(107,33,168,0.5)]"
            }`}
          >
            <span className="relative z-10">Get Started</span>
            <span
              className={`absolute inset-0 transition-transform duration-[400ms] ease-out translate-x-[-101%] group-hover:translate-x-0 ${
                pkg.best ? "bg-purple-100" : "bg-[#581c87]"
              }`}
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Packages Section ───────────────────────────────────────────────────── */
function PackagesSection() {
  return (
    <section id="packages" className="bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-[#6B21A8] text-xs font-semibold tracking-widest rounded-full uppercase mb-4">
            Packages
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-black">
            Choose Your Package
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Fixed pricing. Hosting, domain and email included.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {PACKAGES.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>

        <motion.p
          className="mt-10 text-center text-sm text-gray-600"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          All packages include hosting, domain registration, and email for the first year
        </motion.p>
      </div>
    </section>
  );
}

/* ─── Process Section ────────────────────────────────────────────────────── */
function ProcessSection() {
  return (
    <section className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-[#6B21A8] text-xs font-semibold tracking-widest rounded-full uppercase mb-4">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-black">
            From Idea to Live Website
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.65, ease: EASE }}
              className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-md"
            >
              <span className="text-4xl font-black text-purple-500">{step.n}</span>
              <h3 className="text-base font-bold text-black mt-2 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              {i < PROCESS_STEPS.length - 1 && (
                <svg
                  className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 w-8 h-8 text-purple-200"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ Accordion Item ─────────────────────────────────────────────────── */
function AccordionItem({
  item,
  index,
}: {
  item: { q: string; a: string };
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: "easeOut" }}
      className={`rounded-xl overflow-hidden border transition-all duration-300 ${
        open ? "border-white/30 bg-white" : "border-white/10 bg-white/5"
      }`}
    >
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span
          className={`font-semibold text-sm sm:text-base leading-snug transition-colors duration-200 ${
            open ? "text-[#6B21A8]" : "text-white"
          }`}
        >
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xl font-light leading-none transition-colors duration-200 ${
            open ? "bg-[#6B21A8] text-white" : "bg-white/10 text-white"
          }`}
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm sm:text-base text-gray-600 leading-relaxed">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── FAQ Section ────────────────────────────────────────────────────────── */
function FAQSection() {
  return (
    <section className="bg-[#6B21A8] py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 bg-white/15 text-white text-xs font-semibold tracking-widest rounded-full uppercase mb-4">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight">
            Questions Answered
          </h2>
          <p className="mt-4 text-purple-200 text-base">
            Can&apos;t find what you&apos;re looking for? Our support team is available 24/7.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <AccordionItem key={item.q} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Section ────────────────────────────────────────────────────────── */
function CTASection() {
  return (
    <section className="bg-[#3b0764] py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(216,180,254,0.5) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-5">
          Ready to get your business online?
        </h2>
        <p className="text-purple-200 text-lg mb-10 max-w-xl mx-auto">
          Start today with a fixed price and no hidden fees.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 px-9 py-4 bg-white text-[#6B21A8] font-black rounded-full text-base transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,255,255,0.25)]"
          >
            View All Packages
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
          <motion.button
            onClick={openChat}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 px-9 py-4 border-2 border-white/40 hover:border-white hover:bg-white/10 text-white font-black rounded-full text-base transition-all duration-300"
          >
            Chat With Us
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function WebDevelopmentPage() {
  return (
    <>
      <HeroSection />
      <WhySection />
      <PackagesSection />
      <ProcessSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
