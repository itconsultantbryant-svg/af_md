"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { launchedProducts, productFaqs } from "@/lib/data/products";

export default function ProductsPage() {
  const productsRef = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <main>
      <section className="relative min-h-[55vh] flex flex-col justify-center overflow-hidden pt-20 pb-12">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] bg-brand-gold/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-brand-navy/40 rounded-full blur-3xl" />
        </div>

        <nav
          aria-label="Breadcrumb"
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8"
        >
          <ol className="flex items-center gap-2 text-[11px] font-mono tracking-wider uppercase text-brand-muted">
            <li>
              <Link
                href="/"
                className="hover:text-brand-gold transition-colors"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-white/30">
              /
            </li>
            <li aria-current="page" className="text-brand-gold">
              Products
            </li>
          </ol>
        </nav>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-gold/30 bg-brand-gold/5 mb-6"
          >
            <Sparkles size={14} className="text-brand-gold" />
            <span className="font-mono text-[11px] tracking-[0.15em] text-brand-gold uppercase">
              Launched Products
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            className="font-display text-4xl md:text-6xl font-bold text-white mb-6"
          >
            Technology We&apos;ve Built,
            <br />
            <span className="gold-gradient-text">Launched, and Scaled</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="text-brand-muted text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Three live products. Three industries. One standard: practical
            technology designed for African realities and built to world-class
            standards.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-3 justify-center mt-8"
          >
            <Button variant="primary" href="#products">
              Explore Our Products
            </Button>
            <Button variant="secondary" href="/contact">
              Discuss a Product Idea
            </Button>
          </motion.div>
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center gap-3 mt-10 text-xs text-brand-muted"
          >
            <span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
              3 live platforms
            </span>
            <span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
              Built in Liberia
            </span>
            <span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5">
              Serving Africa &amp; beyond
            </span>
          </motion.div>
        </motion.div>
      </section>

      <section id="products" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            label="Our Product Portfolio"
            title="Built to Solve Real Problems"
            subtitle="Each product is live, in production, and accessible online. Open any platform in a new tab to explore it for yourself."
          />

          <div ref={productsRef.ref} className="space-y-8">
            {launchedProducts.map((product, index) => (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 30 }}
                animate={productsRef.inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="glass-card overflow-hidden"
              >
                <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                  <div className="p-6 sm:p-8 bg-white/[0.03] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                    <div className="relative h-56 w-full rounded-2xl bg-white border border-white/10 p-5">
                      <Image
                        src={product.logo}
                        alt={`${product.name} logo`}
                        fill
                        className="object-contain p-6"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        priority={index === 0}
                      />
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-mono">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        {product.status}
                      </span>
                      <Badge variant="tech">{product.category}</Badge>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {product.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="px-2.5 py-1 rounded-lg bg-brand-gold/10 border border-brand-gold/20 text-brand-gold text-[11px]"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto pt-6">
                      <p className="text-brand-muted text-[11px] uppercase tracking-wider mb-1">
                        Live product
                      </p>
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-gold text-sm break-all hover:underline inline-flex items-center gap-1"
                      >
                        {product.url.replace(/^https?:\/\//, "")}
                        <ArrowUpRight size={14} className="shrink-0" />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 lg:p-10">
                    <p className="font-mono text-[11px] tracking-[0.2em] text-brand-gold uppercase mb-2">
                      {product.tagline}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                      {product.name}
                    </h2>
                    <p className="text-brand-muted leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-7">
                      <h3 className="font-display text-lg font-semibold text-white mb-3">
                        What it does
                      </h3>
                      <ul className="grid sm:grid-cols-2 gap-2.5">
                        {product.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm text-brand-muted leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7">
                      <h3 className="font-display text-lg font-semibold text-white mb-3">
                        Built for
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.audiences.map((audience) => (
                          <Badge key={audience} variant="tech">
                            {audience}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-gold text-brand-dark text-sm font-medium hover:bg-brand-gold-light transition-colors"
                      >
                        Visit Live Product
                        <ArrowUpRight size={16} />
                      </a>
                      <Link
                        href="/contact"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white hover:text-brand-dark transition-colors"
                      >
                        Discuss a Similar Build
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            label="FAQ"
            title="Questions About Our Products"
            subtitle="Quick answers about CareerScope, Novixa AI, Market Junction, and how to get started with each platform."
          />
          <div className="space-y-3">
            {productFaqs.map((faq, index) => (
              <details
                key={faq.question}
                open={index === 0}
                className="glass-card group px-5 py-4"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-white font-medium [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 text-brand-gold shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="text-brand-muted text-sm leading-relaxed mt-3 pr-6">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-darker">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Have a Product Idea?
          </h2>
          <p className="text-brand-muted mb-8 leading-relaxed">
            From concept to launch, we design, build, and deploy digital products
            for African markets. Tell us what you want to build and we&apos;ll
            help you take it live.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" href="/contact">
              Start a Conversation
            </Button>
            <Button variant="secondary" href="/services">
              Explore Our Services
            </Button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
