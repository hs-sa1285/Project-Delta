"use client";

import { motion } from "framer-motion";
import { SESSIONS, WEEKS, type Session } from "@/lib/sessions";

type Props = {
  activeId: number;
  onSelect: (id: number) => void;
};

function SessionCard({
  session,
  active,
  onSelect,
}: {
  session: Session;
  active: boolean;
  onSelect: (id: number) => void;
}) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(session.id)}
      aria-pressed={active}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.18 }}
      className={[
        "relative w-full rounded-xl2 border p-4 text-left transition-colors duration-200",
        active
          ? "border-gold/40 bg-surface-2 shadow-card"
          : "border-line bg-surface hover:border-fg-faint/30 hover:bg-surface-2",
      ].join(" ")}
    >
      {active && (
        <motion.span
          layoutId="active-rail"
          aria-hidden="true"
          className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-gradient-to-b from-gold to-azure"
          transition={{ type: "spring", stiffness: 400, damping: 34 }}
        />
      )}
      <div className="flex items-baseline justify-between gap-3 pl-2">
        <span
          className={[
            "font-mono text-[11px] tracking-widest",
            active ? "text-gold" : "text-fg-faint",
          ].join(" ")}
        >
          {session.code}
        </span>
      </div>
      <p className="mt-1 pl-2 text-[15px] font-medium leading-snug">
        {session.title}
      </p>
      <p className="mt-1 pl-2 text-xs text-fg-muted leading-relaxed">
        {session.focus}
      </p>
    </motion.button>
  );
}

export default function Timetable({ activeId, onSelect }: Props) {
  return (
    <nav aria-label="Program timetable" className="space-y-8">
      {WEEKS.map((w) => (
        <section key={w.week} aria-label={`Week ${w.week}: ${w.theme}`}>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-[11px] tracking-[0.25em] text-fg-faint uppercase">
              Week {w.week}
            </span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
            <span className="font-mono text-[11px] tracking-[0.25em] text-gold/80 uppercase">
              {w.theme}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {SESSIONS.filter((s) => s.week === w.week).map((s) => (
              <SessionCard
                key={s.id}
                session={s}
                active={s.id === activeId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </section>
      ))}
    </nav>
  );
}
