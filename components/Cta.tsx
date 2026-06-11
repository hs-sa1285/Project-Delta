"use client";

import { motion } from "framer-motion";
import { WHATSAPP_URL } from "@/lib/sessions";

export default function Cta() {
  return (
    <footer className="relative mt-8">
      <div className="rule-faded mx-auto max-w-6xl" />
      <div className="mx-auto max-w-6xl px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.21, 0.65, 0.32, 1] }}
        >
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            PROJECT{" "}
            <span className="bg-gradient-to-r from-gold via-[#F0D284] to-azure bg-clip-text text-transparent">
              DELTA
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-fg-muted leading-relaxed">
            A structured system for ambitious students preparing for top
            universities.
          </p>

          <div className="mt-10 flex flex-col items-center gap-8">
            <a
              href={WHATSAPP_URL}
              className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold text-ink transition-transform duration-200 hover:scale-[1.03] hover:shadow-glow"
            >
              Join WhatsApp Community
              <span aria-hidden="true">→</span>
            </a>

            {/* QR placeholder — drop the real QR image here once the invite link exists */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="flex h-32 w-32 items-center justify-center rounded-xl border border-dashed border-fg-faint/40 bg-surface"
                aria-label="QR code placeholder"
              >
                <span className="font-mono text-[10px] tracking-widest text-fg-faint">
                  QR CODE
                </span>
              </div>
              <p className="font-mono text-[11px] tracking-widest text-fg-faint uppercase">
                Scan to join
              </p>
            </div>
          </div>

          <p className="mt-16 font-mono text-[11px] tracking-widest text-fg-faint">
            16 A*s • 7 A Levels • 1560 SAT • Dartmouth &rsquo;30
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
