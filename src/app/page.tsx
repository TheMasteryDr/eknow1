import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  LineChart,
  MessageCircle,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  getPublishedFaqs,
  getPublishedProgrammes,
  getPublishedStrategies,
  getPublishedTeam,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/site-data";
import { buildWhatsAppUrl } from "@/lib/utils";
import { StrategyDiagram } from "@/components/charts/StrategyDiagram";
import { PositionSizeCalculator } from "@/components/tools/PositionSizeCalculator";
import { FaqAccordion } from "@/components/faq/FaqAccordion";
import { Reveal } from "@/components/motion/Reveal";

export const dynamic = "force-dynamic";

const CREDIBILITY_PILLARS = [
  { icon: GraduationCap, title: "Structured Education", sub: "Clear step-by-step curriculum" },
  { icon: ShieldCheck, title: "Practical Mentorship", sub: "Real-chart feedback & risk control" },
  { icon: LineChart, title: "Live Market Sessions", sub: "Major FX & Gold (XAUUSD)" },
  { icon: Users, title: "Trader Community", sub: "Disciplined peer learning" },
];

const LEARNING_JOURNEY = [
  { step: "01", title: "Understand the Market", desc: "Sessions, structure & clean charting." },
  { step: "02", title: "Learn Frameworks", desc: "Zoning, SMC, Trend & Price Action." },
  { step: "03", title: "Practise Live", desc: "Demo execution with mentor reviews." },
  { step: "04", title: "Control Risk", desc: "Strict lot sizing & drawdown caps." },
  { step: "05", title: "Trade Independently", desc: "Your own repeatable trading plan." },
];

export default async function HomePage() {
  const [settings, programmes, strategies, team, testimonials, faqs] = await Promise.all([
    getSiteSettings(),
    getPublishedProgrammes(),
    getPublishedStrategies(),
    getPublishedTeam(),
    getPublishedTestimonials(),
    getPublishedFaqs(),
  ]);

  const whatsappHref = buildWhatsAppUrl(settings.whatsappNumber, settings.whatsappDefaultMessage);
  const verifiedStats = Array.isArray(settings.verifiedStatsJson)
    ? (settings.verifiedStatsJson as { label: string; value: string; note?: string }[])
    : [];

  return (
    <>
      {/* 1. HERO — DEEP MATTE BLACK + E-KNOW FX BLUE */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#080B14] bg-dark-grid text-white">
        <div className="hero-ambient-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-[#8E98FF]/30 bg-[#3A4392]/25 px-3 py-1.5 text-xs font-semibold text-[#C7D2FE]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8E98FF]" />
                Forex Education &amp; Mentorship
              </div>

              <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.07]">
                Master the Markets.
                <br />
                <span className="text-[#9AA5FF]">Trade with Professionals.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
                Structured forex training, practical mentorship, and disciplined risk management for Major FX &amp; Gold
                (XAUUSD).
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/academy"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#3A4392] px-6 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#4E59BE]"
                >
                  Explore Programmes
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#05101A] shadow-[0_24px_64px_rgba(0,0,0,0.55)]">
                <img
                  src="/images/uploads/hero-fx.jpg"
                  alt="Forex candlestick price action chart"
                  className="aspect-[3/2] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY STRIP + ABOUT EKNOWFX — CRISP WHITE */}
      <section className="border-b border-slate-200 bg-[#F6F8FC] py-9">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {settings.showVerifiedStats && verifiedStats.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {verifiedStats.map((stat, idx) => (
                <div key={idx} className="ek-card p-5">
                  <p className="font-display text-2xl font-bold text-[#0F172A] tabular-nums">{stat.value}</p>
                  <p className="mt-1 text-xs font-semibold text-[#3A4392]">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {CREDIBILITY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#3A4392]/20 bg-[#EEF1FB] text-[#3A4392]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h2 className="font-display text-sm font-semibold text-[#0F172A]">{pillar.title}</h2>
                      <p className="text-xs text-slate-500">{pillar.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">
                About EKnowFX
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                More Than a Forex Training Academy.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We train traders to read markets with clarity, manage risk strictly, and trade independently—through
                structured classes, live chart walkthroughs, and real mentorship.
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                {[
                  "Online cohorts & physical training environment",
                  "Dedicated focus on Major FX & Spot Gold (XAUUSD)",
                  "Risk-first training—zero get-rich-quick promises",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#3A4392]/25 bg-[#EEF1FB] px-5 py-3 text-sm font-semibold text-[#3A4392] transition-colors hover:bg-[#3A4392] hover:text-white"
                >
                  About EKnowFX
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
              <div className="space-y-3.5">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                  <img
                    src="/images/uploads/cohort-group.jpg"
                    alt="EKnowFX Founder Tomi Odunlami with students at an EKnowFX forex training cohort"
                    className="aspect-[16/9] w-full object-cover object-[50%_20%]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <img
                      src="/images/uploads/full-team.jpg"
                      alt="EKnowFX team at Benin Finance Summit"
                      className="aspect-[3/2] w-full object-cover object-[50%_15%]"
                    />
                  </div>
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    <img
                      src="/images/uploads/leadership-trio.jpg"
                      alt="EKnowFX leadership and trading mentors"
                      className="aspect-[3/2] w-full object-cover object-[50%_15%]"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LIVE FOREX & GOLD PRICES TICKER (FX Pricing Widget) */}
      <section aria-label="Live Forex Prices" className="border-b border-white/10 bg-[#151922] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-200">
                Live Forex &amp; Market Rates
              </p>
            </div>
            <span className="font-mono text-[11px] text-slate-400">
              Real-time indicative quotes
            </span>
          </div>

          <div className="overflow-hidden rounded-lg border border-white/10 bg-[#212529]">
            <iframe
              title="Live Forex Prices Ticker"
              src="https://fxpricing.com/fx-widget/ticker-tape-widget.php?id=1,2,3,5,14,20,39,1984&border=show&speed=50&click_target=blank&theme=dark&tm-cr=212529&hr-cr=FFFFFF13&by-cr=28A745&sl-cr=DC3545&flags=circle&d_mode=compact-name&column=ask,bid,spread&lang=en&font=Arial, sans-serif"
              width="100%"
              height={85}
              style={{ border: "unset", display: "block" }}
            />
          </div>
        </div>
      </section>

      {/* 3. TRAINING PROGRAMMES — DEEP BLACK BAND WITH CRISP WHITE CARDS */}
      <section className="border-b border-white/10 bg-[#0A0D16] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA5FF]">
                Trading Academy
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Structured Training Programmes
              </h2>
            </div>
            <Link
              href="/academy"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C7D2FE] hover:text-white"
            >
              View full syllabus
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {programmes.map((prog, idx) => (
              <Reveal key={prog.id} delay={idx * 0.06}>
                <article className="flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-white shadow-[0_18px_40px_rgba(0,0,0,0.35)] transition-transform duration-200 hover:-translate-y-0.5">
                  {prog.imageUrl && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <img
                        src={prog.imageUrl}
                        alt={prog.title}
                        className="h-full w-full object-cover object-[50%_16%] transition-transform duration-300 hover:scale-[1.03]"
                      />
                      <span className="absolute top-3 left-3 rounded-md border border-white/80 bg-white/95 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#3A4392] shadow-xs">
                        {prog.experienceLevel}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0F172A]">{prog.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{prog.shortDescription}</p>

                      {prog.learningOutcomes.length > 0 && (
                        <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                          {prog.learningOutcomes.slice(0, 3).map((outcome, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex items-center gap-2.5">
                      <Link
                        href={`/academy/${prog.slug}`}
                        className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#3A4392] hover:text-[#3A4392]"
                      >
                        View Details
                      </Link>
                      <Link
                        href={`/enroll?programme=${prog.slug}`}
                        className="flex-1 rounded-lg bg-[#3A4392] px-3.5 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#2B3375]"
                      >
                        Enroll Now
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR TRADING FRAMEWORKS — CRISP WHITE */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">
                Methodology
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
                Our Trading Frameworks.
              </h2>
            </div>
            <Link
              href="/strategies"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A4392] hover:text-[#2B3375]"
            >
              All frameworks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-6 md:grid-cols-2">
            {strategies.map((strat, idx) => (
              <Reveal key={strat.id} delay={idx * 0.05}>
                <Link href={`/strategies/${strat.slug}`} className="ek-card group flex h-full flex-col p-5">
                  <StrategyDiagram diagramKey={strat.diagramKey} compact />
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#0F172A] group-hover:text-[#3A4392] transition-colors">
                      {strat.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-slate-400 group-hover:text-[#3A4392]" />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{strat.shortDescription}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 5-STEP LEARNING EXPERIENCE — DEEP BLACK ARCHITECTURAL TIMELINE */}
      <section className="border-b border-white/10 bg-[#0A0D16] py-16 sm:py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA5FF]">
              The EKnowFX Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
              From Beginner to Independent Trader.
            </h2>
          </div>

          <div className="relative mt-10">
            <div className="pointer-events-none absolute top-6 right-8 left-8 hidden h-px bg-gradient-to-r from-white/10 via-[#5E6AE8]/60 to-white/10 lg:block" />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {LEARNING_JOURNEY.map((item) => (
                <div key={item.step} className="relative rounded-xl border border-white/12 bg-[#111626] p-5">
                  <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#3A4392] font-mono text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-3.5 font-display text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. MEET THE TEAM & GRADUATES — CRISP WHITE */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">
                Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
                Meet the EKnowFX Team
              </h2>
            </div>
            <Link
              href="/team"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3A4392] hover:text-[#2B3375]"
            >
              View team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member) => {
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();
              return (
                <Link key={member.id} href={`/team/${member.slug}`} className="ek-card group flex flex-col p-5">
                  <div className="flex items-center gap-3.5">
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        className="h-14 w-14 shrink-0 rounded-lg border border-[#3A4392]/25 object-cover object-[50%_15%]"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[#3A4392]/20 bg-[#EEF1FB] font-display text-lg font-bold text-[#3A4392]">
                        {initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-base font-semibold text-[#0F172A] group-hover:text-[#3A4392]">
                        {member.name}
                      </h3>
                      <p className="truncate text-xs font-medium text-[#3A4392]">{member.role}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {member.expertise.slice(0, 2).map((tag) => (
                      <span key={tag} className="rounded bg-[#F4F7FC] px-2 py-0.5 text-[10px] font-medium text-slate-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Native 3:4 Portrait Gallery — Graduates & Community */}
          <div className="mt-12 border-t border-slate-200 pt-10">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">
                  Graduates &amp; Certification
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#0F172A]">
                  Inside the EKnowFX Community
                </h3>
              </div>
              <Link href="/about" className="hidden text-xs font-semibold text-[#3A4392] hover:text-[#2B3375] sm:inline-flex items-center gap-1">
                View full gallery
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  src: "/images/uploads/cert-graduate-1.jpg",
                  alt: "EKnowFX Founder presenting Certificate of Completion to graduate",
                  caption: "Certificate of Completion",
                },
                {
                  src: "/images/uploads/cert-mentor-student.jpg",
                  alt: "EKnowFX mentor awarding graduate certificate",
                  caption: "Practical Training Graduates",
                },
                {
                  src: "/images/uploads/cert-graduate-2.jpg",
                  alt: "Graduate holding EKnowFX Certificate of Completion",
                  caption: "Verified Academy Alumni",
                },
              ].map((item) => (
                <figure key={item.src} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs">
                  <div className="aspect-[3/4] w-full overflow-hidden bg-slate-100">
                    <img
                      src={item.src}
                      alt={item.alt}
                      className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 hover:scale-[1.02]"
                    />
                  </div>
                  <figcaption className="px-4 py-3 font-mono text-[11px] font-medium text-slate-600">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* APPROVED TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="border-b border-white/10 bg-[#0A0D16] py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-3xl font-bold text-white">Student Experiences</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <article key={t.id} className="rounded-xl border border-white/12 bg-white p-6">
                  <p className="text-sm leading-relaxed text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <p className="font-display text-sm font-semibold text-[#0F172A]">{t.studentName}</p>
                    <p className="text-xs text-slate-500">{t.programmeName}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. POSITION SIZE CALCULATOR — DEEP BLACK BAND FRAMING WHITE TOOL */}
      <section className="border-b border-white/10 bg-[#0A0D16] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA5FF]">
                Risk Tool
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white">
                Position Size Calculator
              </h2>
            </div>
            <Link
              href="/tools/position-size-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C7D2FE] hover:text-white"
            >
              Open full calculator
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <PositionSizeCalculator compact />
        </div>
      </section>

      {/* 8. FAQS — CRISP WHITE */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#3A4392]">FAQs</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
              Common Questions
            </h2>
          </div>

          <div className="mt-8">
            <FaqAccordion items={faqs.slice(0, 6)} />
          </div>

          <div className="mt-5 text-center">
            <Link href="/faqs" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3A4392] hover:text-[#2B3375]">
              View all FAQs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA — SIGNATURE E-KNOW FX ROYAL BLUE BANNER */}
      <section className="relative overflow-hidden bg-[#3A4392] py-18 sm:py-22 text-white">
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your Trading Journey Starts Here.
          </h2>
          <p className="mt-3 text-base text-indigo-100">
            Connect with EKnowFX admissions to pick the right training track.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/enroll"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-semibold text-[#3A4392] shadow-sm transition-colors hover:bg-indigo-50"
            >
              Start Enrollment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-[#0B0F1D]/70 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#0B0F1D]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
