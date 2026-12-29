"use client";

import { useEffect, useState, type FormEvent, type KeyboardEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { Header } from "@/components/header";
import { ImageSlider } from "@/components/image-slider";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import CodeSlots, { type CodeSlotsStatus } from "@/components/ui/code-slots";
import { authRequest, refreshSession } from "@/lib/auth";
import { getKycStatus, safeReturnUrl } from "@/lib/kyc";
type LoginStep = "phone" | "phone-otp" | "email" | "email-otp" | "name" | "complete";

const loginSlides = [
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1642790106117-e829e14a795f?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=85",
];

export default function LoginPage() {
  const [step, setStep] = useState<LoginStep>("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");
  const [otpStatus, setOtpStatus] = useState<CodeSlotsStatus>("idle");
  const [notice, setNotice] = useState("");

  const [busy, setBusy] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  useEffect(() => {
    let active = true;
    void authRequest("signup/status").then((pending) => {
      if (!active) return;
      if (pending.phone) setPhone(pending.phone);
      if (pending.email) setEmail(pending.email);
      if (pending.step === "name" || pending.step === "email") setStep(pending.step);
    }).catch(() => {});
    return () => { active = false; };
  }, []);
  useEffect(() => {
    if (!cooldown) return;
    const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  async function run(action: () => Promise<void>) {
    if (busy) return;
    setBusy(true); setNotice("");
    try { await action(); }
    catch (error) { setNotice(error instanceof Error ? error.message : "Please try again."); }
    finally { setBusy(false); }
  }
  async function finishLogin() {
    if (!await refreshSession()) throw new Error("Unable to confirm your session. Please sign in again.");
    const returnUrl = safeReturnUrl(new URLSearchParams(window.location.search).get("returnUrl"), '/');
    const kyc = await getKycStatus();
    window.location.assign(kyc.kycStatus === 'VERIFIED' || returnUrl.startsWith('/kyc')
      ? returnUrl : `/kyc?returnUrl=${encodeURIComponent(returnUrl)}`);
  }
  function submitPhone(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(async () => {
      if (!/^(?:[6-9]\d{9}|0123456789)$/.test(phone) || /^(\d)\1{9}$/.test(phone)) throw new Error("Enter a valid 10-digit Indian mobile number.");
      const result = await authRequest("phone/otp/request", { phone });
      setOtp(""); setOtpStatus("idle"); setStep("phone-otp");
      setCooldown(result.cooldownRemainingSeconds ?? 0);
      if (result.smsSent === false) setNotice(result.message || "SMS delivery is unavailable. Please try again.");
    });
  }
  function verifyOtp(code: string) {
    if (!/^\d{6}$/.test(code)) {
      setNotice("Enter the 6-digit code.");
      return;
    }
    void run(async () => {
      try {
        const result = step === "phone-otp"
          ? await authRequest("phone/otp/verify", { phone, otp: code })
          : await authRequest("email/otp/verify", { email, phone, otp: code });
        setOtpStatus("success");
        await new Promise((resolve) => setTimeout(resolve, 600));
        if (step === "phone-otp" && result.needsEmail) {
          setOtp(""); setOtpStatus("idle"); setStep("email");
        } else if (step === "email-otp" && result.needsName) {
          setOtp(""); setOtpStatus("idle"); setStep("name");
        } else {
          await finishLogin();
        }
      } catch (error) {
        setOtpStatus("error");
        throw error;
      }
    });
  }
  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(async () => {
      const result = await authRequest("email/otp/request", { email: email.trim(), phone });
      setEmail(email.trim()); setOtp(""); setOtpStatus("idle"); setStep("email-otp"); setCooldown(result.cooldownRemainingSeconds ?? 0);
    });
  }
  function completeRegistration(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void run(async () => {
      if (!/^[a-zA-Z][a-zA-Z\s]{2,99}$/.test(name.trim())) throw new Error("Enter your full name using 3-100 letters and spaces.");
      await authRequest("signup/complete", { fullName: name.trim() });
      await finishLogin();
    });
  }
  function resendOtp() {
    void run(async () => {
      const result = await authRequest(step === "phone-otp" ? "phone/otp/request" : "email/otp/request", step === "phone-otp" ? { phone } : { email, phone });
      setCooldown(result.cooldownRemainingSeconds ?? 0); setOtp(""); setOtpStatus("idle");
      setNotice(result.message || "A new code has been requested.");
    });
  }

  // Reliably submit on Enter instead of relying on browser implicit submission,
  // which does not fire reliably in every browser (e.g. Helium on macOS).
  function handleFormKeyDown(event: KeyboardEvent<HTMLFormElement>) {
    if (event.key !== "Enter" || !(event.target instanceof HTMLInputElement)) return;
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
    const submitter = event.currentTarget.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (submitter?.disabled) return;
    event.preventDefault();
    event.currentTarget.requestSubmit();
  }

  function goBack() {
    setNotice("");
    setOtp(""); setOtpStatus("idle");
    if (step === "phone-otp") setStep("phone");
    if (step === "email") setStep("phone-otp");
    if (step === "email-otp") setStep("email");
    if (step === "name") setStep("email-otp");
  }

  const isOtpStep = step === "phone-otp" || step === "email-otp";
  const isNewAccount = step === "email" || step === "email-otp" || step === "name";
  const stepTitle =
    step === "phone" ? "Welcome Back" :
    step === "phone-otp" ? "Verify Phone" :
    step === "email" ? "Enter Email" :
    step === "email-otp" ? "Verify Email" :
    step === "name" ? "Complete Profile" :
    "You're signed in";

  const stepDescription =
    step === "phone" ? "Sign in or create an account with your mobile number." :
    step === "phone-otp" ? `We've sent a 6-digit code to +91 ${phone}` :
    step === "email" ? "Link your email to complete sign-up" :
    step === "email-otp" ? `We've sent a 6-digit code to ${email}` :
    step === "name" ? "Please enter your full name to finish registration" :
    "Your account is ready.";

  const primaryButtonClass =
    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2F6BFF] text-base font-medium text-white shadow-none transition-colors hover:bg-[#255CE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2F6BFF] disabled:cursor-wait disabled:opacity-60";

  return (
    <div className="flex min-h-svh flex-col bg-slate-100 font-sans text-zinc-900">
      <Header />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col p-0 md:px-6 md:py-5 lg:px-10 lg:py-8">
        <ScrollReveal variant="fade-up" className="flex flex-1 flex-col">
        <div className="flex w-full flex-1 overflow-hidden bg-white md:rounded-3xl md:border md:border-slate-200 md:shadow-sm">
        <div className="relative hidden w-[46%] shrink-0 md:block">
          <ImageSlider
            images={loginSlides}
            interval={6000}
            className="absolute inset-0"
          />
        </div>

        <main className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10 lg:px-16">
          <div className="w-full max-w-[400px]">
            {step !== "phone" && step !== "complete" && (
              <button type="button" onClick={goBack} className="mb-6 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900">
                <ArrowLeft className="size-4" />Back
              </button>
            )}

            {isNewAccount && (
              <div className="mb-6 flex items-center gap-2">
                {["Phone", "Email", "Name"].map((label, index) => {
                  const current = step === "email" || step === "email-otp" ? 1 : step === "name" ? 2 : 0;
                  const complete = index < current;
                  const active = index === current;
                  return (
                    <div key={label} className="flex-1">
                      <div className={`h-1.5 rounded-full ${active ? "bg-zinc-900" : complete ? "bg-zinc-400" : "bg-zinc-100"}`} />
                      <p className={`mt-2 text-xs font-medium ${active ? "text-zinc-900" : complete ? "text-zinc-600" : "text-zinc-400"}`}>{label}</p>
                    </div>
                  );
                })}
              </div>
            )}

            {step === "complete" ? (
              <div className="text-center sm:text-left">
                <span className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50 text-zinc-900 sm:mx-0">
                  <Check className="size-6" />
                </span>
                <p className="mt-5 text-sm font-semibold text-zinc-900">You&apos;re signed in</p>
                <h1 className="mt-2 text-[30px] font-semibold tracking-tight text-zinc-950 sm:text-[34px]">Welcome{name ? `, ${name}` : " back"}</h1>
                <p className="mt-2 text-sm leading-relaxed text-zinc-500">Your account is ready. Continue to your portfolio and orders.</p>
                <Link href="/dashboard" className={`${primaryButtonClass} mt-8`}>
                  Continue to dashboard <ArrowRight className="size-[18px]" />
                </Link>
              </div>
            ) : (
              <>
                {step !== "phone-otp" && step !== "email-otp" && (
                  <div className="mb-8 space-y-3 text-left">
                    {step === "phone" && (
                      <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">Your investment journey</p>
                    )}
                    <h1 className="text-[30px] font-semibold tracking-tight text-zinc-950 sm:text-[34px]">{stepTitle}</h1>
                    <p className="text-sm leading-relaxed text-zinc-500">{stepDescription}</p>
                  </div>
                )}

                {step === "phone" && (
                  <form onSubmit={submitPhone} onKeyDown={handleFormKeyDown} className="space-y-5">
                    <div className="space-y-2">
                      <label htmlFor="phone" className="ml-1 text-sm font-medium text-zinc-800">Phone Number</label>
                      <div className="relative flex items-center">
                        <span className="pointer-events-none absolute left-4 flex items-center text-[15px] font-semibold text-zinc-700">+91 <span className="mx-2 h-5 w-px bg-zinc-200" /></span>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          maxLength={10}
                          required
                          autoFocus
                          value={phone}
                          onChange={(event) => {
                            setPhone(event.target.value.replace(/\D/g, "").slice(0, 10));
                            setNotice("");
                          }}
                          placeholder="98765 43210"
                          className="h-12 w-full rounded-lg border border-zinc-200 bg-white pl-24 pr-4 text-base text-zinc-900 shadow-none outline-none transition-all placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10"
                        />
                      </div>
                    </div>
                    <button aria-busy={busy} disabled={busy} type="submit" className={primaryButtonClass}>
                      {busy ? "Sending code..." : "Continue"} <ArrowRight className="size-[18px]" />
                    </button>
                  </form>
                )}

                {isOtpStep && (
                  <div className="space-y-6">
                    <div className="space-y-3 text-center">
                      <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl border border-zinc-200 bg-zinc-50">
                        <ShieldCheck aria-hidden="true" className="size-6 text-zinc-900" />
                      </span>
                      <h1 className="text-xl font-semibold text-zinc-950">{step === "phone-otp" ? "Enter OTP" : "Verify Email"}</h1>
                      <p className="text-sm leading-6 text-zinc-500">
                        <span className="block">We&apos;ve sent a 6-digit code to</span>
                        <span className="inline-flex max-w-full items-baseline justify-center gap-2">
                          <span className="min-w-0 break-all font-semibold text-zinc-900">{step === "phone-otp" ? `+91 ${phone}` : email}</span>
                          <button type="button" onClick={goBack} className="shrink-0 rounded text-sm font-medium text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900">Edit</button>
                        </span>
                      </p>
                    </div>

                    <div className="flex justify-center">
                      <CodeSlots
                        key={step}
                        length={6}
                        value={otp}
                        status={otpStatus}
                        onChange={(code) => {
                          setOtp(code);
                          if (code) {
                            setOtpStatus("idle");
                            setNotice("");
                          }
                        }}
                        onComplete={(code) => verifyOtp(code)}
                        accentColor="#2F6BFF"
                        inkColor="#18181B"
                        slotColor="#FFFFFF"
                        digitColor="#18181B"
                        dangerColor="#DC2626"
                        slotSize={48}
                        gap={6}
                        radius={12}
                        bounce={0.2}
                        settle={0.3}
                        rise={8}
                        cascade={20}
                        mask={false}
                        caret
                        autoFocus
                        disabled={busy && otpStatus !== "success"}
                      />
                    </div>
                    <button type="button" disabled={busy || cooldown > 0} onClick={resendOtp} className="min-h-11 w-full rounded-lg text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 disabled:text-zinc-400 disabled:hover:bg-transparent">
                      {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
                    </button>
                  </div>
                )}

                {step === "email" && (
                  <form onSubmit={submitEmail} onKeyDown={handleFormKeyDown} className="space-y-5">
                    <div className="space-y-2">
                      <label htmlFor="email" className="ml-1 text-sm font-medium text-zinc-800">Email Address</label>
                      <div className="relative">
                        <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
                        <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => { setEmail(event.target.value); setNotice(""); }} placeholder="you@example.com" className="h-12 w-full rounded-lg border border-zinc-200 pl-10 pr-4 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10" />
                      </div>
                    </div>
                    <button aria-busy={busy} disabled={busy} type="submit" className={primaryButtonClass}>
                      {busy ? "Sending code..." : "Continue"} <ArrowRight className="size-[18px]" />
                    </button>
                  </form>
                )}

                {step === "name" && (
                  <form onSubmit={completeRegistration} onKeyDown={handleFormKeyDown} className="space-y-5">
                    <div className="space-y-2">
                      <label htmlFor="name" className="ml-1 text-sm font-medium text-zinc-800">Your Name</label>
                      <input id="name" name="name" type="text" autoComplete="name" required value={name} onChange={(event) => { setName(event.target.value); setNotice(""); }} placeholder="Enter your full name" className="h-12 w-full rounded-lg border border-zinc-200 px-4 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10" />
                    </div>
                    <button aria-busy={busy} disabled={busy} type="submit" className={primaryButtonClass}>
                      Complete and sign in <ArrowRight className="size-[18px]" />
                    </button>
                  </form>
                )}

                {notice && (
                  <p role="alert" className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-800">{notice}</p>
                )}

                {step === "phone" && (
                  <p className="mt-6 text-center text-xs leading-5 text-zinc-500">
                    By continuing, you agree to our <Link href="/support" className="font-medium text-zinc-900 underline underline-offset-2 hover:text-zinc-600">Terms and Privacy Policy</Link>.
                  </p>
                )}
              </>
            )}
          </div>
        </main>
        </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
