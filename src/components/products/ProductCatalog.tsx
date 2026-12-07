"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, Calculator, FileText, type LucideIcon } from "lucide-react";
import { SimulynWindow, MailShieldWindow } from "@/components/products/ProductWindows";
import AuroraGrain from "@/components/AuroraGrain";
import KineticText from "@/components/animations/KineticText";
import HeadlineVariant from "@/components/HeadlineVariant";
import CtaLink from "@/components/CtaLink";
import FaqSection, { type FaqItem } from "@/components/FaqSection";
import type { HeadlineGroupKey } from "@/lib/headlineVariants";
import { useEntryRevealed } from "@/components/EntryLoaderProvider";
import { inter } from "@/lib/fonts";
import { productList, routes } from "@/lib/site";

const KRIPAX = productList[0];

// Every answer here is a restatement of a claim already made elsewhere on
// this page (description/features/status) - nothing new is asserted.
const productsFaq: FaqItem[] = [
  {
    question: "What does KripaX do?",
    answer:
      "KripaX tailors your résumé to a specific job posting and shows you every change. It finds the tools, methods and phrases an ATS is likely to screen for and which ones your résumé is missing, suggests rewrites you switch on one at a time, and writes interview questions grounded in the posting and your résumé.",
  },
  {
    question: "Is KripaX available now?",
    answer:
      "Yes. KripaX is in public beta at kripax.inframiq.com and is free to start, with no card needed. It's the first Inframiq product available to the public.",
  },
  {
    question: "What does Mail Shield do?",
    answer:
      "Mail Shield integrates directly into Gmail and analyzes each email's links, attachments, and content the moment it's opened - flagging phishing, domain spoofing, and lookalike-domain attacks. It also enforces DMARC, DKIM, and SPF, and keeps an immutable audit log for compliance.",
  },
  {
    question: "Is Mail Shield available now?",
    answer:
      "Mail Shield is in development and not released yet. You can request a demo to be notified as soon as it's available, or talk to our team about your email security needs today.",
  },
  {
    question: "What does Simulyn do?",
    answer:
      "Simulyn is a pricing simulation tool for founders, finance teams, and sales leaders. It models margin, break-even, and growth scenarios in real time - for subscription, seat-based, or usage pricing - so you can see the outcome of a pricing decision before committing to it.",
  },
  {
    question: "Is Simulyn available now?",
    answer:
      "Simulyn is in development and not released yet. The pricing simulator on this page is an interactive illustration - try dragging the seat count to see how the model responds.",
  },
  {
    question: "Which platforms does Mail Shield integrate with?",
    answer: "Mail Shield integrates natively with Gmail and Google Workspace, plus Microsoft 365.",
  },
];

// ─── Product data ────────────────────────────────────────────────────────────

interface Product {
  slug: string;
  name: string;
  category: string;
  categoryIcon: LucideIcon;
  tagline: string;
  /** Headline-testing group key (see src/lib/headlineVariants.ts) - omit for
   *  products that don't have variants set up yet. */
  headlineGroup?: HeadlineGroupKey;
  description: string;
  features: string[];
  status: "Available" | "Beta" | "In development";
  hasPage: boolean;
  /** Set for products that live on their own domain: the "Visit Product"
   *  button becomes an external link instead of a route to /products/<slug>. */
  externalUrl?: string;
  window: React.ReactNode;
}

const products: Product[] = [
  {
    slug: KRIPAX.key,
    name: KRIPAX.name,
    category: "Career Tools",
    categoryIcon: FileText,
    tagline: KRIPAX.tagline,
    description:
      "KripaX tailors your résumé to one job posting at a time and shows you every change it suggests. Nothing goes in until you switch it on, and it holds back anything you didn't write yourself.",
    // Capabilities as the live KripaX page states them (same as the homepage).
    features: [
      "Shows which terms an ATS is likely to screen for, and which your résumé is missing",
      "Every rewrite has its own switch and shows the points it adds",
      "Holds back numbers, reasons and skills you didn't write until you switch them on",
      "Interview questions grounded in the posting and your résumé",
      "Free to start - no card needed",
    ],
    status: "Beta",
    hasPage: false,
    externalUrl: routes.kripax,
    window: (
      <figure>
        <Image
          src="/products/kripax/review.webp"
          alt="KripaX review screen for a Senior Backend Engineer posting: an ATS score of 69, up from 58, a list of job terms, and three suggested rewrites, each with its own switch and the points it adds."
          width={1088}
          height={1231}
          sizes="(min-width: 1024px) 480px, 86vw"
          className="mx-auto h-auto w-full max-w-[480px] drop-shadow-[0_24px_40px_rgba(14,20,36,0.16)]"
        />
        <figcaption className="mt-3 text-center font-mono text-[11px] text-[var(--text-3)]">Example review, from the KripaX landing page</figcaption>
      </figure>
    ),
  },
  {
    slug: "mail-shield",
    name: "Mail Shield",
    category: "Email Security",
    categoryIcon: Mail,
    tagline: "Scans links, attachments, and content the instant you open an email - inside Gmail.",
    headlineGroup: "mail-shield",
    description:
      "Mail Shield integrates directly into Gmail and analyzes each email the moment it's opened - because opening an email doesn't put an organization at risk, but the links, attachments, and content inside it can. Every message is scanned for malicious links, dangerous attachments, and phishing or impersonation patterns right as it's opened, without the noise of traditional rule-based filters.",
    features: [
      "ML-powered phishing and spoofing detection",
      "Real-time analysis of links, attachments, and content the moment an email is opened",
      "DMARC, DKIM, and SPF enforcement",
      "Immutable audit log for compliance",
      "Native integration with Gmail and Google Workspace, plus Microsoft 365",
    ],
    status: "In development",
    hasPage: false,
    window: <MailShieldWindow chrome="app" />,
  },
  {
    slug: "simulyn",
    name: "Simulyn",
    category: "Pricing & Business Tools",
    categoryIcon: Calculator,
    tagline: "Know your numbers before you set your price.",
    headlineGroup: "simulyn",
    description:
      "Simulyn is a pricing simulation tool built for founders, finance teams, and sales leaders who need to understand margin, break-even, and growth scenarios before committing to a price. Model plans, seats, and discounts - see the outcome instantly, no spreadsheet required.",
    features: [
      "Real-time pricing and revenue scenario modeling",
      "Break-even and margin analysis built in",
      "Side-by-side scenario comparison for sales and finance",
      "Shareable, exportable reports for stakeholders",
      "Works for subscription, seat-based, and usage pricing",
    ],
    status: "In development",
    hasPage: false,
    window: <SimulynWindow chrome="app" />,
  },
  // Future products can be added here.
];

// ─── Header visual - a portfolio diagram, not a screenshot. Every product's
// actual, fully interactive window already appears once in its own row below;
// reusing that same window (or a stack of them) up here just shows it twice.
// This shows the *shape of the catalog* instead - how each product relates
// to Inframiq as a core - which is information the rows themselves don't
// carry. ──────────────────────────────────────────────────────────────────

const DIAGRAM_CORE = { x: 200, y: 150 };
// One position per product, in the same order as the `products` array.
const DIAGRAM_NODES = [
  { x: 70, y: 150 },
  { x: 330, y: 78 },
  { x: 330, y: 222 },
];

function ProductsConstellation() {
  return (
    <>
      {/* Phones: the absolute-positioned node cards below overlap and clip
          the screen edges under ~430px, so swap the wired diagram for a
          plain labelled stack of the same nodes. */}
      <div className="sm:hidden">
        <div className="mx-auto w-fit rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 mb-3">
          <span className="font-mono text-[9px] uppercase tracking-[0.06em] text-[var(--text-3)]">inframiq</span>
        </div>
        <div className="grid grid-cols-1 gap-2.5">
          {products.map((p) => {
            const Icon = p.categoryIcon;
            return (
              <div
                key={p.slug}
                className="flex items-center gap-3 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-3"
              >
                <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-md bg-[var(--accent-dim)]">
                  <Icon size={16} className="text-[var(--accent)]" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[12px] text-[var(--text-1)] truncate">{p.name}</p>
                  <p className="text-[10px] text-[var(--text-3)] truncate">{p.category}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="relative hidden sm:block w-full max-w-[420px] mx-auto aspect-[4/3]">
      <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full" fill="none">
        {products.map((p, i) => (
          <path
            key={p.slug}
            d={`M ${DIAGRAM_CORE.x} ${DIAGRAM_CORE.y} L ${DIAGRAM_NODES[i].x} ${DIAGRAM_NODES[i].y}`}
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            className="trace-path"
            style={{ "--trace-length": 170, animationDelay: `${i * 0.15}s` } as React.CSSProperties}
          />
        ))}
        {products.map((p, i) => {
          const length = Math.hypot(DIAGRAM_NODES[i].x - DIAGRAM_CORE.x, DIAGRAM_NODES[i].y - DIAGRAM_CORE.y);
          const dot = 10;
          return (
            <motion.path
              key={`flow-${p.slug}`}
              d={`M ${DIAGRAM_CORE.x} ${DIAGRAM_CORE.y} L ${DIAGRAM_NODES[i].x} ${DIAGRAM_NODES[i].y}`}
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={`${dot} ${length - dot}`}
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -length }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
            />
          );
        })}
        <motion.circle
          cx={DIAGRAM_CORE.x}
          cy={DIAGRAM_CORE.y}
          r={32}
          fill="var(--surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
          initial={{ r: 32 }}
          animate={{ r: [32, 34, 32] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>

      <div
        className="absolute flex flex-col items-center justify-center text-center"
        style={{ left: `${(DIAGRAM_CORE.x / 400) * 100}%`, top: `${(DIAGRAM_CORE.y / 300) * 100}%`, transform: "translate(-50%, -50%)" }}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.04em] text-[var(--text-3)]">inframiq</span>
      </div>

      {products.map((p, i) => {
        const Icon = p.categoryIcon;
        return (
          <motion.div
            key={p.slug}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            className="absolute w-[160px] -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${(DIAGRAM_NODES[i].x / 400) * 100}%`, top: `${(DIAGRAM_NODES[i].y / 300) * 100}%` }}
          >
            <div className="rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-3 text-center">
              <Icon size={16} className="text-[var(--accent)] mx-auto mb-1.5" />
              <p className="font-mono text-[11px] text-[var(--text-1)]">{p.name}</p>
              <p className="text-[9.5px] text-[var(--text-3)] mt-0.5">{p.category}</p>
            </div>
          </motion.div>
        );
      })}
      </div>
    </>
  );
}

// ─── Product row ─────────────────────────────────────────────────────────────

const statusPillStyle: Record<string, { bg: string; fg: string }> = {
  Available: { bg: "var(--bg-raised)", fg: "var(--success)" },
  Beta: { bg: "var(--bg-raised)", fg: "var(--warning)" },
  "In development": { bg: "var(--bg-raised)", fg: "var(--text-3)" },
};

function ProductRow({ product, index }: { product: Product; index: number }) {
  const visualLeft = index % 2 === 0;
  // Tilt only from `sm` up - at full mobile width the window already fills
  // its column, so any rotation pushes its corners past the card's
  // overflow-hidden edge and clips content (the "LIVE" badge, in practice).
  const tilt = visualLeft ? "sm:rotate-2" : "sm:-rotate-2";

  const content = (
    <div className="flex flex-col justify-center min-w-0">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-1.5">
          <product.categoryIcon size={12} className="text-[var(--accent)]" />
          <span className="font-mono text-[11px] text-[var(--accent-strong)] uppercase tracking-[0.06em]">
            {product.category}
          </span>
        </div>
        <span
          className="flex-shrink-0 font-mono text-[10.5px] px-2.5 py-1 rounded-full"
          style={{ backgroundColor: statusPillStyle[product.status].bg, color: statusPillStyle[product.status].fg }}
        >
          {product.status}
        </span>
      </div>

      <h2 className="font-brand text-[24px] sm:text-[30px] lg:text-[34px] font-semibold text-[var(--text-1)] tracking-[-0.02em] leading-tight mb-3">
        {product.name}
      </h2>
      {product.headlineGroup ? (
        <HeadlineVariant
          group={product.headlineGroup}
          as="h3"
          className="text-[14.5px] font-medium text-[var(--accent-strong)] mb-4"
        />
      ) : (
        <p className="text-[14.5px] font-medium text-[var(--accent-strong)] mb-4">{product.tagline}</p>
      )}
      <p className="text-[13.5px] text-[var(--text-2)] leading-[1.75] mb-7 max-w-md">{product.description}</p>

      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mb-7 sm:mb-8">
        {product.features.slice(0, 6).map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-[6px] flex-shrink-0" />
            <span className="text-[13px] text-[var(--text-2)] leading-snug">{f}</span>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center gap-3">
        {product.externalUrl ? (
          // A live, self-serve product: trying it is the next step, so it is
          // the primary action and there is no demo request beside it.
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[var(--accent)] text-white text-[13.5px] font-medium hover:bg-[var(--accent-strong)] active:scale-[0.98] transition-all duration-150 group"
          >
            Try {product.name}
            <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform duration-150" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : product.hasPage ? (
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-[var(--border-strong)] text-[13.5px] font-medium text-[var(--text-2)] hover:border-[var(--accent)]/40 hover:text-[var(--text-1)] active:scale-[0.98] transition-all duration-150 group"
          >
            Visit Product
            <ArrowRight size={14} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-150" />
          </Link>
        ) : null}
        {product.externalUrl ? null : product.headlineGroup ? (
          <CtaLink
            group={product.headlineGroup}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[var(--accent)] text-white text-[13.5px] font-medium hover:bg-[var(--accent-strong)] active:scale-[0.98] transition-all duration-150"
          />
        ) : (
          <Link
            href={`/?product=${encodeURIComponent(product.name)}#demo`}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-md bg-[var(--accent)] text-white text-[13.5px] font-medium hover:bg-[var(--accent-strong)] active:scale-[0.98] transition-all duration-150"
          >
            Request a Demo
          </Link>
        )}
      </div>
    </div>
  );

  const visual = (
    <div className={`relative min-w-0 transition-transform duration-300 hover:rotate-0 ${tilt}`}>
      {product.window}
    </div>
  );

  return (
    <div id={product.slug} className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-6 sm:py-8 scroll-mt-[var(--nav-h)]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55 }}
        className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-12 overflow-hidden"
      >
        <div className={`relative grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center ${!visualLeft ? "lg:[&>*:first-child]:order-last" : ""}`}>
          {visualLeft ? (
            <>
              {visual}
              {content}
            </>
          ) : (
            <>
              {content}
              {visual}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Page component ───────────────────────────────────────────────────────────

export default function ProductCatalog() {
  const revealed = useEntryRevealed();
  return (
    <>
      {/* Page header */}
      <section className="relative bg-[var(--bg)] pt-[100px] pb-12 sm:pt-[110px] sm:pb-16 overflow-hidden">
        <AuroraGrain />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-6 sm:mb-8 text-[12px] text-[var(--text-3)]">
                <Link href="/" className="hover:text-[var(--text-2)] transition-colors">
                  Inframiq
                </Link>
                <span>/</span>
                <span className="text-[var(--text-2)]">Products</span>
              </div>

              <p className="font-brand text-[12px] sm:text-[14px] font-bold tracking-[0.04em] text-[var(--accent-strong)] mb-4 sm:mb-5">product suite</p>

              <h1 className={`${inter.className} font-semibold text-[28px] sm:text-[38px] lg:text-[48px] leading-[1.12] sm:leading-[1.1] tracking-[-0.02em] text-[var(--text-1)] mb-4`}>
                <KineticText as="span" text="Every problem," play={revealed} />
                <br />
                <KineticText as="span" text="engineered to an exacting standard." className="text-[var(--text-1)]" play={revealed} />
              </h1>
              <p className="text-[16px] text-[var(--text-2)] max-w-xl leading-[1.75]">
                Inframiq is building a portfolio of purpose-built products - enterprise
                security infrastructure, precision pricing intelligence, and career
                tools built to get people hired. Distinct in purpose, uncompromising
                in craft.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <ProductsConstellation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Product catalog - each row manages its own full-bleed background */}
      {products.map((product, index) => (
        <ProductRow key={product.slug} product={product} index={index} />
      ))}

      <FaqSection items={productsFaq} eyebrow="Questions" heading="Frequently asked questions" />
    </>
  );
}
