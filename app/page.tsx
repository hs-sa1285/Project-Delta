"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Hero from "@/components/Hero";
import Timetable from "@/components/Timetable";
import SessionDetail from "@/components/SessionDetail";
import Cta from "@/components/Cta";
import { SESSIONS } from "@/lib/sessions";

export default function Page() {
  const [activeId, setActiveId] = useState<number>(1);
  const active = SESSIONS.find((s) => s.id === activeId) ?? SESSIONS[0];

  return (
    <main>
      <Hero />

      <motion.section
        id="program"
        aria-label="Program structure"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: [0.21, 0.65, 0.32, 1] }}
        className="mx-auto max-w-6xl px-6 py-16 sm:py-20"
      >
        <div className="mb-10 flex flex-col gap-2">
          <p className="font-mono text-[11px] tracking-[0.3em] text-gold uppercase">
            The Program
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            Four weeks. Eight sessions. One system.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <Timetable activeId={activeId} onSelect={setActiveId} />
          <SessionDetail session={active} />
        </div>
      </motion.section>

      <Cta />
    </main>
  );
}
