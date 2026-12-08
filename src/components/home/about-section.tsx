"use client";

import { motion } from "motion/react";

export function AboutSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="border-line screen-line-bottom w-full px-4 py-14"
    >
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        {/* Bio paragraphs */}
        <div className="space-y-4 text-sm leading-[1.75] text-muted-foreground">
          <p>
            I&apos;m Suyog Markad, a Full Stack Developer pursuing a Bachelor of
            Engineering in Computer Engineering at JSPM’s Bhivarabai Sawant
            Institute of Technology and Research in Wagholi, Pune. I expect to
            graduate in 2027 and enjoy building useful web experiences.
          </p>
          <p>
            I&apos;m based in Pune, Maharashtra, India, and always learning through
            building and sharing work with the developer community.
          </p>
        </div>

        {/* Quick-info rows */}
        <div className="space-y-0 divide-y divide-border">
          {[
            { label: "Status", value: "Graduating 2027" },
            { label: "Degree", value: "B.E. Computer Engineering" },
            { label: "College", value: "JSPM’s BSIOTR, Wagholi" },
            { label: "Based in", value: "Pune, Maharashtra, India" },
            { label: "Currently", value: "Open to internships" },
            { label: "Focus", value: "Full Stack & Systems" },
          ].map(({ label, value }) => (
            <div key={label} className="flex items-center justify-between py-3">
              <span className="font-mono text-xs text-muted-foreground/70">
                {label}
              </span>
              <span className="text-sm font-medium text-foreground/90">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
