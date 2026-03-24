import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  CreditCard,
  Globe,
  Landmark,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";

export const metadata: Metadata = {
  title: "ZenvixPay | Payment Gateway for Bangladesh",
  description:
    "Accept cards, mobile wallets, EMI, and bank transfers with instant checkout, fraud protection, and next-day settlements."
};

const navItems = ["Features", "Pricing", "Integrations", "FAQ"];

const stats = [
  { value: "1500+", label: "Businesses onboarded" },
  { value: "BDT 30B+", label: "Processed annually" },
  { value: "< 300ms", label: "Avg. auth time" }
];

const paymentLogos = ["bKash", "Nagad", "Rocket", "Upay", "Binance"];

const featureCards = [
  {
    icon: CreditCard,
    title: "Cards & 3DS",
    description:
      "Visa, MasterCard, and AmEx with automatic 3D Secure and intelligent retries for higher auth rates."
  },
  {
    icon: Smartphone,
    title: "Mobile Wallets",
    description:
      "bKash, Nagad, Rocket, and more with deep links, one-click checkout, and quick confirmation."
  },
  {
    icon: Landmark,
    title: "EMI & Bank Transfer",
    description:
      "Offer flexible EMI plans and instant bank transfers with real-time status updates."
  },
  {
    icon: ShieldCheck,
    title: "Fraud & Risk",
    description:
      "Machine-learning risk scoring, device fingerprinting, velocity controls, and custom rules."
  },
  {
    icon: Wallet,
    title: "Payouts & Settlement",
    description:
      "Next-day settlements with automated reconciliation, statements, and payout visibility."
  },
  {
    icon: Globe,
    title: "Global Ready",
    description:
      "Multi-currency support, localized checkout, and resilient webhooks for any modern stack."
  }
];

const steps = [
  {
    number: "1",
    title: "Create account",
    description: "Submit KYC and get sandbox access instantly from your dashboard."
  },
  {
    number: "2",
    title: "Connect methods",
    description: "Enable cards, wallets, EMI, and bank transfer with toggles, not fresh contracts."
  },
  {
    number: "3",
    title: "Start accepting",
    description:
      "Launch with hosted checkout or SDKs and track performance with real-time analytics."
  }
];

const integrations = [
  "Shopify",
  "WooCommerce",
  "Magento",
  "Next.js",
  "Node.js",
  "Laravel",
  "REST & Webhooks",
  "OAuth & API Keys",
  "Realtime Analytics"
];

const pricingPlans = [
  {
    name: "Startup",
    description: "Perfect for new SaaS products and fast-moving stores.",
    price: "2.7% + BDT 5",
    cta: "Start now",
    features: ["Cards & wallets", "Hosted checkout", "Email support"]
  },
  {
    name: "Growth",
    description: "For teams that need more methods and more control.",
    price: "Custom volume pricing",
    cta: "Upgrade",
    highlighted: true,
    features: ["All methods incl. EMI", "Advanced risk + webhooks", "Priority support"]
  },
  {
    name: "Enterprise",
    description: "Designed for high-growth platforms and complex operations.",
    price: "Talk to sales",
    cta: "Contact sales",
    features: ["Dedicated manager", "T+1 settlement", "SLA & SSO"]
  }
];

const complianceItems = [
  "PCI DSS Level 1 with quarterly ASV scans",
  "Tokenization and vaulting so PAN never touches your servers",
  "3D Secure with smart step-up authentication",
  "Encrypted at rest (AES-256) and in transit (TLS 1.3)"
];

const testimonials = [
  {
    quote:
      "We switched in a week. Auth rates improved by 4% and settlements are finally predictable.",
    author: "Tanjil",
    role: "CTO @ ShopNex"
  },
  {
    quote: "The drop-in checkout and webhooks saved weeks. The dashboard is clean and fast.",
    author: "Nafisa",
    role: "PM @ Taskly"
  },
  {
    quote: "Their support is exceptional. EMI and wallets boosted our conversions.",
    author: "Rahim",
    role: "Founder @ WearBD"
  }
];

const faqs = [
  {
    question: "How fast can we go live?",
    answer:
      "Most merchants complete onboarding and launch a sandbox flow the same day. Production approval typically follows KYC review and payment method enablement."
  },
  {
    question: "Do you support EMI and wallets?",
    answer:
      "Yes. ZenvixPay supports major Bangladeshi mobile wallets, card payments, EMI plans, and bank transfers through one integration."
  },
  {
    question: "When do settlements happen?",
    answer:
      "Standard settlement is next business day (T+1), with transparent payout reports and reconciliation inside the dashboard."
  },
  {
    question: "Is there a sandbox?",
    answer:
      "Yes. Every account gets sandbox credentials, test payment methods, webhook tooling, and API docs to validate your integration before go-live."
  }
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top,_rgba(14,165,233,0.16),_transparent_26%),linear-gradient(180deg,_#f7fbff_0%,_#eef6ff_38%,_#ffffff_100%)] text-slate-950">
      <div className="absolute inset-x-0 top-0 -z-10 h-[40rem] bg-[linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(15,23,42,0.04)_1px,transparent_1px)] [mask-image:linear-gradient(180deg,black,transparent)] bg-[size:72px_72px]" />

      <section className="mx-auto max-w-7xl px-6 pt-6 pb-24 lg:px-8">
        <header className="rounded-full border border-sky-100/80 bg-white/75 px-5 py-3 shadow-[0_20px_80px_-45px_rgba(14,165,233,0.8)] backdrop-blur">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <Link
              href="/"
              className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-slate-900 uppercase"
            >
              <Image src="/logo.png" alt="ZenvixPay logo" width={100} height={100} className="rounded-full size-9" />
              ZenvixPay
            </Link>

            <nav className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-slate-950"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                asChild
                variant="ghost"
                className="rounded-full text-slate-700 hover:bg-slate-950/5"
              >
                <a href="#demo">Book a demo</a>
              </Button>
              <Button
                asChild
                className="rounded-full bg-slate-950 px-5 text-white shadow-[0_18px_45px_-22px_rgba(15,23,42,1)] hover:bg-sky-600"
              >
                <a href="#get-started">Get started</a>
              </Button>
            </div>
          </div>
        </header>

        <div className="grid items-center gap-14 pt-12 lg:grid-cols-[1.1fr_0.9fr] lg:pt-20">
          <div>
            <Badge className="rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-sky-900">
              <BadgeCheck className="size-3.5" />
              PCI DSS Level 1 · 99.99% uptime
            </Badge>

            <div className="mt-6 max-w-3xl">
              <p className="font-display text-sm font-semibold tracking-[0.34em] text-sky-700 uppercase">
                One Payment Gateway for Bangladesh
              </p>
              <h1 className="mt-4 max-w-4xl text-2xl leading-none font-black tracking-tight text-slate-950 sm:text-5xl">
                Built for fast checkouts, safer payments, and real scale.
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                Accept cards, mobile wallets, EMI, and bank transfers with instant checkout,
                intelligent fraud protection, and next-day settlements. Built for SaaS, ecommerce,
                and high-growth startups in Bangladesh.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-slate-950 px-7 text-white shadow-[0_20px_50px_-22px_rgba(2,132,199,0.75)] hover:bg-sky-600"
              >
                <a href="#get-started">
                  Start for free
                  <ArrowRight className="size-4" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-slate-200 bg-white/80 px-7 text-slate-900"
              >
                <a href="#integrations">
                  <Play className="size-4 fill-current" />
                  View docs
                </a>
              </Button>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_22px_60px_-32px_rgba(15,23,42,0.5)] backdrop-blur"
                >
                  <div className="text-3xl font-black tracking-tight text-slate-950">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 text-sm text-slate-500">
              {paymentLogos.map((logo) => (
                <span
                  key={logo}
                  className="rounded-full border border-slate-200 bg-white/80 px-4 py-2 font-medium text-slate-700"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>

          <div>
            <Image
              src="/Home_page_illustration.webp"
              alt="Illustration of ZenvixPay dashboard and checkout"
              width={800}
              height={600}
              className="w-full rounded-2xl border border-slate-200 bg-white shadow-[0_25px_90px_-48px_rgba(15,23,42,0.45)]"
            />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
            Why ZenvixPay
          </p>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Everything you need to accept payments in Bangladesh
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            From card tokens to mobile wallets and EMI, ZenvixPay brings a unified,
            developer-friendly API and dashboard with bank-grade security.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featureCards.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="group rounded-[2rem] border border-slate-200/80 bg-white p-7 shadow-[0_18px_70px_-42px_rgba(15,23,42,0.45)] transition hover:-translate-y-1 hover:shadow-[0_28px_80px_-38px_rgba(2,132,199,0.4)]"
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 transition group-hover:bg-slate-950 group-hover:text-white">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-slate-950">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 rounded-[2.25rem] border border-slate-200 bg-slate-950 px-8 py-10 text-white lg:grid-cols-[0.9fr_1.1fr] lg:px-12 lg:py-14">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-300 uppercase">
              How it works
            </p>
            <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
              Go live in days, not months
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
              Simple onboarding, drop-in checkout, and clear pricing keep your team focused on
              growth.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <article
                key={step.number}
                className="rounded-[1.8rem] border border-white/10 bg-white/5 p-4 space-y-1"
              >
                <div className="flex size-11 items-center justify-center rounded-full bg-sky-400 text-lg font-black text-slate-950">
                  {step.number}
                </div>
                <h3 className="text-base font-bold">{step.title}</h3>
                <p className="text-xs text-slate-300">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="integrations" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
              Integrations
            </p>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Works with your stack
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Pre-built plugins and SDKs for popular platforms, plus a clean REST API that grows
              with you.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {integrations.map((item) => (
              <div
                key={item}
                className="rounded-[1.6rem] border border-slate-200 bg-white px-5 py-6 text-center text-sm font-semibold text-slate-700 shadow-[0_20px_60px_-42px_rgba(15,23,42,0.35)]"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
              Pricing
            </p>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Simple, transparent rates
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              No setup fees. No hidden charges. Volume discounts available as you scale.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Interchange, network, and tax/VAT may apply. Contact us for NGO and edu pricing.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "rounded-[2rem] border p-8 shadow-[0_20px_80px_-46px_rgba(15,23,42,0.45)]",
                plan.highlighted
                  ? "border-slate-950 bg-slate-950 text-white"
                  : "border-slate-200 bg-white text-slate-950"
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-black">{plan.name}</h3>
                {plan.highlighted ? (
                  <Badge className="bg-sky-400 text-slate-950">Popular</Badge>
                ) : null}
              </div>
              <p
                className={cn(
                  "mt-3 text-sm leading-7",
                  plan.highlighted ? "text-slate-300" : "text-slate-600"
                )}
              >
                {plan.description}
              </p>
              <div className="mt-8 text-3xl font-black tracking-tight">{plan.price}</div>
              <div className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2
                      className={cn("size-4", plan.highlighted ? "text-sky-300" : "text-sky-600")}
                    />
                    <span className={plan.highlighted ? "text-slate-200" : "text-slate-700"}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
              <Button
                asChild
                size="lg"
                className={cn(
                  "mt-8 w-full rounded-full",
                  plan.highlighted
                    ? "bg-white text-slate-950 hover:bg-sky-100"
                    : "bg-slate-950 text-white hover:bg-sky-600"
                )}
              >
                <a href="#get-started">{plan.cta}</a>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_25px_90px_-48px_rgba(15,23,42,0.45)]">
            <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
              Compliance
            </p>
            <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
              Bank-grade security by default
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              PCI DSS Level 1, tokenization, 3D Secure, and data residency controls to help meet
              Bangladesh compliance needs.
            </p>

            <div className="mt-8 space-y-4">
              {complianceItems.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-4"
                >
                  <ShieldCheck className="mt-0.5 size-5 text-sky-700" />
                  <span className="text-sm leading-7 text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,#0f172a_0%,#172554_100%)] p-8 text-white shadow-[0_25px_90px_-48px_rgba(15,23,42,0.65)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm tracking-[0.28em] text-sky-300 uppercase">
                  Secure transaction
                </p>
                <h3 className="mt-3 text-2xl font-black">Approval workflow</h3>
              </div>
              <div className="rounded-full bg-white/10 px-3 py-1 text-xs text-sky-100">
                Monitored
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3">
                  <CreditCard className="size-5 text-sky-300" />
                  <span className="font-semibold">Tokenized charge</span>
                </div>
                <p className="mt-2 text-slate-300">**** 4242</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">Status</p>
                  <p className="mt-3 font-bold text-emerald-300">Approved</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">3DS</p>
                  <p className="mt-3 font-bold text-sky-300">Challenge passed</p>
                </div>
                <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">Risk</p>
                  <p className="mt-3 font-bold text-cyan-300">Low · 0.07</p>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-emerald-400/20 bg-emerald-400/10 p-5">
                <div className="flex items-center gap-3">
                  <Banknote className="size-5 text-emerald-200" />
                  <span className="font-semibold">Settlement ready</span>
                </div>
                <p className="mt-2 text-sm text-slate-200">
                  Funds scheduled for next business day payout window.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
            Loved by builders
          </p>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            What our customers say
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            From D2C brands to subscription apps, teams switch to ZenvixPay for reliability and
            support.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.author}
              className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_20px_80px_-46px_rgba(15,23,42,0.45)]"
            >
              <p className="text-lg leading-8 text-slate-700">“{testimonial.quote}”</p>
              <div className="mt-8 border-t border-slate-200 pt-5">
                <div className="font-bold text-slate-950">{testimonial.author}</div>
                <div className="text-sm text-slate-500">{testimonial.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-6 py-24 lg:px-8">
        <div className="text-center">
          <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-700 uppercase">
            FAQ
          </p>
          <h2 className="mt-4 text-2xl font-black tracking-tight text-slate-950 sm:text-3xl">
            Answers, upfront
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Short, clear responses to the most common questions.
          </p>
        </div>

        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white px-8 py-4 shadow-[0_20px_80px_-46px_rgba(15,23,42,0.45)]">
          <Accordion type="single" collapsible>
            {faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="py-6 text-base font-semibold text-slate-950 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-slate-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section id="get-started" className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="rounded-[2.5rem] border border-slate-200 bg-[linear-gradient(135deg,#082f49_0%,#0f172a_55%,#164e63_100%)] px-8 py-12 text-white shadow-[0_35px_120px_-55px_rgba(15,23,42,1)] lg:px-12 lg:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-display text-sm font-semibold tracking-[0.32em] text-sky-300 uppercase">
                Ready to level up your checkout?
              </p>
              <h2 className="mt-4 text-2xl font-black tracking-tight sm:text-3xl">
                Create an account in minutes. No credit card required.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                Launch fast, keep your stack clean, and grow with a gateway built for Bangladesh.
              </p>
            </div>

            <div id="demo" className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full bg-white px-7 text-slate-950 hover:bg-sky-100"
              >
                <Link href="/login/partner">Get started</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-white/20 bg-white/10 px-7 text-white hover:bg-white/20"
              >
                <a href="tel:+15793008485">Book a demo</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-10 text-sm text-slate-600 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="flex items-center gap-3 text-slate-950">
              <Image src="/logo.png" alt="ZenvixPay logo" width={40} height={40} className="rounded-full" />
              <span className="text-lg font-black">ZenvixPay</span>
            </div>
            <p className="mt-3">+15793008485</p>
          </div>

          <div className="flex flex-wrap gap-5">
            <a href="#integrations" className="transition hover:text-slate-950">
              Docs
            </a>
            <a href="#features" className="transition hover:text-slate-950">
              Status
            </a>
            <a href="#pricing" className="transition hover:text-slate-950">
              Security
            </a>
            <a href="tel:+15793008485" className="transition hover:text-slate-950">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-2 text-slate-500">
            <Building2 className="size-4" />
            <span>© 2026 ZenvixPay. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
