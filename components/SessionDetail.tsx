"use client";

import { AnimatePresence, motion } from "framer-motion";
import { WEEKS, type Session } from "@/lib/sessions";

export default function SessionDetail({ session }: { session: Session }) {
  const theme = WEEKS.find((w) => w.week === session.week)?.theme ?? "";

  return (
    <div className="lg:sticky lg:top-8">
      <div className="rounded-xl2 border border-line bg-surface shadow-card overflow-hidden">
        {/* Panel header strip */}
        <div className="flex items-center justify-between border-b border-line px-6 py-3">
          <span className="font-mono text-[11px] tracking-[0.25em] text-fg-faint uppercase">
            Session Detail
          </span>
          <span className="font-mono text-[11px] tracking-widest text-gold">
            {session.code} — {theme}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={session.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.28, ease: [0.21, 0.65, 0.32, 1] }}
            className="p-6 sm:p-8"
          >
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              {session.title}
            </h3>
            <p className="mt-2 text-sm text-fg-muted">{session.focus}</p>

            <div className="mt-8">
              <p className="font-mono text-[11px] tracking-[0.25em] text-fg-faint uppercase">
                What we cover
              </p>
              <ul className="mt-4 space-y-3">
                {session.covers.map((point) => (
                  <li key={point} className="flex gap-3 text-[15px] leading-relaxed">
                    <span
                      className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-gold"
                      aria-hidden="true"
                    />
                    <span className="text-fg/90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 rounded-xl border border-gold/20 bg-gold-dim px-5 py-4">
              <p className="font-mono text-[11px] tracking-[0.25em] text-gold uppercase">
                Outcome
              </p>
              <p className="mt-2 font-semibold text-fg">{session.outcome}</p>
            </div>

            <div className="mt-6 border-l-2 border-azure/50 pl-4">
              <p className="text-sm italic leading-relaxed text-fg-muted">
                {session.insight}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
