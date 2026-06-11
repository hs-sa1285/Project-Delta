"use client";

import { motion } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/sessions";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.21, 0.65, 0.32, 1] as const },
  },
};

export default function Hero() {
  return (
    <header className="relative overflow-hidden">
      <div className="backdrop-fields absolute inset-0" aria-hidden="true" />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto max-w-6xl px-6 pt-24 pb-20 sm:pt-32 sm:pb-24"
      >
        <motion.p
          variants={item}
          className="font-mono text-xs tracking-[0.3em] text-gold uppercase"
        >
          Admissions · Structured System
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 text-5xl sm:text-7xl font-semibold tracking-tight"
        >
          PROJECT{" "}
          <span className="bg-gradient-to-r from-gold via-[#F0D284] to-azure bg-clip-text text-transparent">
            DELTA
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-fg-muted"
        >
          Most students don&rsquo;t fail because they&rsquo;re incapable.
          <br className="hidden sm:block" /> They fail because nobody tells
          them what actually matters.
        </motion.p>

        <motion.p
          variants={item}
          className="mt-8 font-mono text-sm text-fg-faint tracking-wide"
        >
          16 A*s&ensp;•&ensp;7 A Levels&ensp;•&ensp;1560 SAT&ensp;•&ensp;Dartmouth &rsquo;30
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
          <a
            href={WHATSAPP_URL}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] hover:shadow-glow"
          >
            Join WhatsApp Community
            <span aria-hidden="true">→</span>
          </a>
          <p className="text-sm text-fg-faint">
            Click on any session below to explore the full structure.
          </p>
        </motion.div>
      </motion.div>
      <div className="rule-faded mx-auto max-w-6xl" />
    </header>
  );
}
