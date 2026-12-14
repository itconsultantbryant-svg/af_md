"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { launchedProducts } from "@/lib/data/products";
import { cn } from "@/lib/utils";

export function LaunchedProductsSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const product = launchedProducts[index];

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((current) => (current + 1) % launchedProducts.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [paused]);

  const goTo = (nextIndex: number) => {
    setDirection(nextIndex > index ? 1 : -1);
    setIndex(nextIndex);
  };

  const prev = () => {
    setDirection(-1);
    setIndex(
      (current) =>
        (current - 1 + launchedProducts.length) % launchedProducts.length
    );
  };

  const next = () => {
    setDirection(1);
    setIndex((current) => (current + 1) % launchedProducts.length);
  };

  return (
    <section className="py-24 bg-brand-darker border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-brand-gold mb-3">
              <Sparkles size={14} />
              <span className="font-mono text-[11px] tracking-[0.2em] uppercase">
                Launched Products
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
              Technology We&apos;ve Built and Launched
            </h2>
            <p className="text-brand-muted mt-4 leading-relaxed">
              Explore live platforms we have designed and shipped for education,
              business operations, and e-commerce.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center gap-1 px-4 py-2 rounded-lg border border-brand-gold/40 text-brand-gold text-sm hover:bg-brand-gold/10 transition-colors"
            >
              View All Products <ArrowUpRight size={15} />
            </Link>
            <button
              onClick={prev}
              aria-label="Previous product"
              className="p-2.5 rounded-lg border border-white/10 text-brand-muted hover:text-brand-gold hover:border-brand-gold/30 transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              aria-label="Next product"
              className="p-2.5 rounded-lg border border-white/10 text-brand-muted hover:text-brand-gold hover:border-brand-gold/30 transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={product.slug}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="glass-card overflow-hidden"
            >
              <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
                <div className="p-6 sm:p-8 bg-white/[0.03] border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col">
                  <div className="relative h-52 w-full rounded-2xl bg-white border border-white/10 p-5">
                    <Image
                      src={product.logo}
                      alt={`${product.name} logo`}
                      fill
                      className="object-contain p-6"
                      sizes="(max-width: 1024px) 100vw, 35vw"
                    />
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {product.status}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full border border-white/10 bg-white/5 text-brand-muted text-xs font-mono">
                      {product.category}
                    </span>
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
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
                    {product.name}
                  </h3>
                  <p className="text-brand-muted leading-relaxed">
                    {product.summary}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-2 mt-6">
                    {product.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-brand-muted leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={product.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-gold text-brand-dark text-sm font-medium hover:bg-brand-gold-light transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight size={16} />
                    </a>
                    <Link
                      href="/products"
                      className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/30 text-white text-sm font-medium hover:bg-white hover:text-brand-dark transition-colors"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap items-center justify-between gap-4 mt-6">
            <div className="flex gap-2">
              {launchedProducts.map((item, i) => (
                <button
                  key={item.slug}
                  onClick={() => goTo(i)}
                  aria-label={`Show ${item.name}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    i === index
                      ? "w-10 bg-brand-gold"
                      : "w-4 bg-white/20 hover:bg-white/40"
                  )}
                />
              ))}
            </div>
            <p className="text-brand-muted text-xs font-mono">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(launchedProducts.length).padStart(2, "0")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
