"use client";

import { useState, useEffect, useId, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { addToCart } from "@/lib/cart";
import { setAuth } from "@/lib/auth";

type Ease = [number, number, number, number];
const EASE: Ease = [0.22, 1, 0.36, 1];

const PERKS = [
  "Free domain for your first year",
  "Professional email included",
  "24/7 expert support",
];

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const fadeUp  = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true" focusable="false">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5" aria-hidden="true" focusable="false">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}

function getStrength(pw: string): 0 | 1 | 2 | 3 {
  if (!pw) return 0;
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(3, s) as 0 | 1 | 2 | 3;
}

const STRENGTH_LABEL = ["", "Weak", "Fair", "Strong"];
const STRENGTH_COLOR = ["", "bg-red-400", "bg-yellow-400", "bg-green-500"];
const STRENGTH_TEXT  = ["", "text-red-700", "text-yellow-800", "text-green-700"];

function StrengthBar({ password, id }: { password: string; id: string }) {
  const s = getStrength(password);
  if (!password) return null;
  return (
    <div className="mt-2" id={id}>
      <div className="flex gap-1.5 h-1.5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className={`flex-1 rounded-full transition-all duration-400 ${
              s >= i ? STRENGTH_COLOR[s] : "bg-gray-200"
            }`}
          />
        ))}
      </div>
      <p role="status" aria-live="polite" className={`text-xs mt-1 font-semibold ${STRENGTH_TEXT[s]}`}>
        <span className="sr-only">Password strength: </span>
        {STRENGTH_LABEL[s]}
      </p>
    </div>
  );
}

function Field({
  label,
  error,
  id,
  children,
}: {
  label: string;
  error?: string;
  id: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div variants={fadeUp}>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 mb-2">{label}</label>
      {children}
      {error && (
        <motion.p
          id={`${id}-error`}
          role="alert"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-1 text-xs text-red-700 font-medium"
        >
          <span aria-hidden="true">✕ </span>{error}
        </motion.p>
      )}
    </motion.div>
  );
}

const INPUT =
  "w-full px-4 py-3.5 rounded-xl border-2 border-gray-200 bg-gray-50 text-base text-black placeholder-gray-500 outline-none transition-all duration-300 hover:border-gray-300 focus:border-[#6B21A8] focus:bg-white focus:shadow-[0_0_0_4px_rgba(107,33,168,0.1)]";

function LeftPanel() {
  return (
    <motion.div
      className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#3b0764] via-[#6B21A8] to-[#4c1d95] relative flex-col p-14 overflow-hidden"
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(216,180,254,0.5) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10">
        <Image
          src="/The-Bshop-logo-REVAMPED-2025_white-logo-landscape-scaled.png"
          alt="The B.Shop"
          width={180}
          height={54}
          className="h-11 w-auto object-contain"
        />
      </div>

      <div className="relative z-10 mt-auto mb-auto pt-16">
        <motion.p
          className="text-5xl font-black text-white mb-4 leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.75, ease: EASE }}
        >
          Start Your<br />Digital Journey
        </motion.p>
        <motion.p
          className="text-purple-200 text-lg mb-10 max-w-xs leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.65 }}
        >
          Join hundreds of African businesses already growing with The B.Shop
        </motion.p>
        <ul className="space-y-4">
          {PERKS.map((perk, i) => (
            <motion.li
              key={perk}
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55 + i * 0.1, duration: 0.5 }}
            >
              <span className="flex-shrink-0 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-sm font-bold">
                <span aria-hidden="true">✓</span>
              </span>
              <span className="text-white/90 font-medium">{perk}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

const HOSTING_PLANS: Record<string, { id: string; name: string; monthly: number; yearly: number }> = {
  hosting_starter: { id: "hosting_starter", name: "Business Starter Kit", monthly: 8,  yearly: 96  },
  hosting_grower:  { id: "hosting_grower",  name: "Business Grower Kit",  monthly: 12, yearly: 144 },
  hosting_plus:    { id: "hosting_plus",    name: "Business Plus Kit",    monthly: 16, yearly: 192 },
};

function SignupPageInner() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const redirectTo   = searchParams.get("redirect") ?? "/dashboard";
  const planParam    = searchParams.get("plan") ?? "";

  const [firstName,       setFirstName]       = useState("");
  const [lastName,        setLastName]        = useState("");
  const [email,           setEmail]           = useState("");
  const [phone,           setPhone]           = useState("");
  const [password,        setPassword]        = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPw,          setShowPw]          = useState(false);
  const [showCpw,         setShowCpw]         = useState(false);
  const [agreed,          setAgreed]          = useState(false);
  const [loading,         setLoading]         = useState(false);
  const [errors,          setErrors]          = useState<Record<string, string>>({});
  const uid = useId();
  const ids = {
    firstName: `${uid}-firstName`,
    lastName: `${uid}-lastName`,
    email: `${uid}-email`,
    phone: `${uid}-phone`,
    password: `${uid}-password`,
    confirmPassword: `${uid}-confirmPassword`,
    agreed: `${uid}-agreed`,
    strength: `${uid}-strength`,
  };
  const apiRef = useRef<HTMLDivElement>(null);
  const [focusKey, setFocusKey] = useState(0);

  useEffect(() => {
    if (focusKey === 0) return;
    const order = ["firstName", "lastName", "email", "phone", "password", "confirmPassword", "agreed"] as const;
    const first = order.find((k) => errors[k]);
    if (first) {
      document.getElementById(ids[first])?.focus();
    } else if (errors.emailExists || errors.api) {
      apiRef.current?.focus();
    }
  }, [focusKey]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!firstName.trim())  e.firstName       = "First name is required";
    if (!lastName.trim())   e.lastName        = "Last name is required";
    if (!email.trim())      e.email           = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = "Enter a valid email address";
    if (!phone.trim())      e.phone           = "Phone number is required";
    if (!password)          e.password        = "Password is required";
    else if (password.length < 8) e.password  = "Password must be at least 8 characters";
    if (!confirmPassword)   e.confirmPassword = "Please confirm your password";
    else if (password !== confirmPassword) e.confirmPassword = "Passwords do not match";
    if (!agreed)            e.agreed          = "You must agree to continue";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      setFocusKey((k) => k + 1);
      return;
    }
    setLoading(true);
    setErrors({});

    const controller = new AbortController();
    const timeout    = setTimeout(() => controller.abort(), 15000);

    try {
      const checkRes  = await fetch("/api/whmcs", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ action: "checkEmailExists", params: { email } }),
        signal:  controller.signal,
      });
      const checkJson = (await checkRes.json()) as { success: boolean; data?: { exists: boolean } };
      if (checkJson.data?.exists) {
        setErrors({ emailExists: email });
        setFocusKey((k) => k + 1);
        setLoading(false);
        clearTimeout(timeout);
        return;
      }

      const res = await fetch("/api/whmcs", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({
          action: "registerClient",
          params: {
            firstname:   firstName,
            lastname:    lastName,
            email,
            phonenumber: phone,
            password2:   password,
            address1:    "Not provided",
            city:        "Not provided",
            state:       "N/A",
            postcode:    "00000",
            country:     "RW",
          },
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);

      const json = (await res.json()) as { success: boolean; data?: { clientId: number; sessionToken?: string }; error?: string };
      if (!json.success || !json.data?.clientId) {
        const raw = json.error ?? "";
        const msg = raw.includes("403") || raw.includes("whitelist")
          ? "Registration failed. Please contact support if this persists."
          : raw || "Registration failed. Please try again.";
        setErrors({ api: msg });
        setFocusKey((k) => k + 1);
        return;
      }

      setAuth(json.data.clientId, firstName, lastName, email, json.data.sessionToken);

      if (planParam && HOSTING_PLANS[planParam]) {
        const p = HOSTING_PLANS[planParam];
        addToCart({ id: p.id, type: "hosting", name: p.name, monthly: p.monthly, yearly: p.yearly, cycle: "yearly" });
      }

      window.dispatchEvent(new Event("bshop_cart_update"));
      router.push(redirectTo);
    } catch (err) {
      clearTimeout(timeout);
      if (err instanceof Error && err.name === "AbortError") {
        setErrors({ api: "Request timed out. Please try again." });
        setFocusKey((k) => k + 1);
      } else {
        setErrors({ api: "Something went wrong. Please try again." });
        setFocusKey((k) => k + 1);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <LeftPanel />

      <div className="w-full lg:w-1/2 flex items-start justify-center overflow-y-auto bg-white">
        <motion.div
          className="w-full max-w-md px-8 sm:px-12 py-12"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={fadeUp} className="lg:hidden mb-10 flex justify-center">
            <Image
              src="/logo.png"
              alt="The B.Shop"
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="mb-8">
            <h1 className="text-3xl font-black text-black mb-1">Create Your Account</h1>
            <p className="text-gray-600 text-sm">Get started in under 2 minutes.</p>
          </motion.div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor={ids.firstName} className="block text-sm font-semibold text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  autoComplete="given-name"
                  id={ids.firstName}
                  aria-required="true"
                  aria-invalid={errors.firstName ? true : undefined}
                  aria-describedby={errors.firstName ? `${ids.firstName}-error` : undefined}
                  
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Jane"
                  className={INPUT}
                />
                {errors.firstName && (
                  <p id={`${ids.firstName}-error`} role="alert" className="mt-1 text-xs text-red-700 font-medium"><span aria-hidden="true">✕ </span>{errors.firstName}</p>
                )}
              </div>
              <div>
                <label htmlFor={ids.lastName} className="block text-sm font-semibold text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  autoComplete="family-name"
                  id={ids.lastName}
                  aria-required="true"
                  aria-invalid={errors.lastName ? true : undefined}
                  aria-describedby={errors.lastName ? `${ids.lastName}-error` : undefined}
                  
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Doe"
                  className={INPUT}
                />
                {errors.lastName && (
                  <p id={`${ids.lastName}-error`} role="alert" className="mt-1 text-xs text-red-700 font-medium"><span aria-hidden="true">✕ </span>{errors.lastName}</p>
                )}
              </div>
            </motion.div>

            <Field label="Email Address" error={errors.email} id={ids.email}>
              <input
                type="email"
                name="email"
                autoComplete="email"
                id={ids.email}
                  aria-required="true"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={errors.email ? `${ids.email}-error` : undefined}
                  
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={INPUT}
              />
            </Field>

            <Field label="Phone Number" error={errors.phone} id={ids.phone}>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                inputMode="tel"
                id={ids.phone}
                  aria-required="true"
                  aria-invalid={errors.phone ? true : undefined}
                  aria-describedby={errors.phone ? `${ids.phone}-error` : undefined}
                  
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+250 700 000 000"
                className={INPUT}
              />
            </Field>

            <Field label="Password" error={errors.password} id={ids.password}>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  name="password"
                  autoComplete="new-password"
                  id={ids.password}
                  aria-required="true"
                  aria-invalid={errors.password ? true : undefined}
                  aria-describedby={errors.password ? `${ids.password}-error ${ids.strength}` : ids.strength}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className={`${INPUT} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-gray-600 hover:text-[#6B21A8] transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                  aria-pressed={showPw}
                >
                  <EyeIcon open={showPw} />
                </button>
              </div>
              <StrengthBar password={password} id={ids.strength} />
            </Field>

            <Field label="Confirm Password" error={errors.confirmPassword} id={ids.confirmPassword}>
              <div className="relative">
                <input
                  type={showCpw ? "text" : "password"}
                  name="confirmPassword"
                  autoComplete="new-password"
                  id={ids.confirmPassword}
                  aria-required="true"
                  aria-invalid={errors.confirmPassword ? true : undefined}
                  aria-describedby={errors.confirmPassword ? `${ids.confirmPassword}-error` : undefined}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className={`${INPUT} pr-12`}
                />
                <button
                  type="button"
                  onClick={() => setShowCpw((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-gray-600 hover:text-[#6B21A8] transition-colors"
                  aria-label={showCpw ? "Hide confirm password" : "Show confirm password"}
                  aria-pressed={showCpw}
                >
                  <EyeIcon open={showCpw} />
                </button>
              </div>
            </Field>

            <motion.div variants={fadeUp}>
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative mt-0.5 flex-shrink-0">
                  <input
                    type="checkbox"
                    id={ids.agreed}
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    aria-required="true"
                    aria-invalid={errors.agreed ? true : undefined}
                    aria-describedby={errors.agreed ? `${ids.agreed}-error` : undefined}
                    className="peer sr-only"
                  />
                  <div
                    className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200 cursor-pointer peer-focus-visible:ring-2 peer-focus-visible:ring-[#6B21A8] peer-focus-visible:ring-offset-2 ${
                      agreed
                        ? "bg-[#6B21A8] border-[#6B21A8]"
                        : "bg-white border-gray-500 group-hover:border-[#6B21A8]"
                    }`}
                  >
                    {agreed && (
                      <svg viewBox="0 0 12 10" fill="none" className="w-3 h-3" aria-hidden="true" focusable="false">
                        <path d="M1 5l3.5 3.5L11 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 leading-snug">
                  I agree to the{" "}
                  <Link href="/terms" target="_blank" rel="noopener noreferrer" className="text-[#6B21A8] font-semibold hover:underline">
                    Terms of Service<span className="sr-only"> (opens in new tab)</span>
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="text-[#6B21A8] font-semibold hover:underline">
                    Privacy Policy<span className="sr-only"> (opens in new tab)</span>
                  </Link>
                </span>
              </label>
              {errors.agreed && (
                <p id={`${ids.agreed}-error`} role="alert" className="mt-1 text-xs text-red-700 font-medium"><span aria-hidden="true">✕ </span>{errors.agreed}</p>
              )}
            </motion.div>

            {errors.emailExists && (
              <motion.div variants={fadeUp} ref={apiRef} tabIndex={-1} role="alert" className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 space-y-1 outline-none">
                <p className="text-sm text-amber-800 font-semibold">
                  An account with this email already exists.
                </p>
                <p className="text-xs text-amber-700">
                  Please{" "}
                  <Link href="/login" className="font-bold underline">
                    log in
                  </Link>
                  {" "}or use a different email address.
                </p>
              </motion.div>
            )}

            {errors.api && (
              <motion.div variants={fadeUp} ref={apiRef} tabIndex={-1} role="alert" className="outline-none">
                <p className="text-sm text-red-700 font-medium bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  {errors.api}
                </p>
              </motion.div>
            )}

            <motion.div variants={fadeUp}>
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={!loading ? { scale: 1.01 } : {}}
                whileTap={!loading ? { scale: 0.98 } : {}}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#6B21A8] text-white font-bold rounded-xl text-base transition-all duration-300 hover:bg-[#581c87] hover:shadow-[0_0_28px_rgba(107,33,168,0.45)] disabled:opacity-70"
              >
                {loading ? <><Spinner /><span>Creating account…</span></> : "Create Account"}
              </motion.button>
              <p role="status" aria-live="polite" className="sr-only">{loading ? "Creating account…" : ""}</p>
            </motion.div>
          </form>

          <motion.p variants={fadeUp} className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-[#6B21A8] font-bold hover:underline">
              Log in
            </Link>
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#6B21A8] border-t-transparent rounded-full animate-spin" /></div>}>
      <SignupPageInner />
    </Suspense>
  );
}
