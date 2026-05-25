import { motion } from "motion/react";
import type { ReactNode } from "react";

export function Section({
  id, eyebrow, title, kicker, children,
}: { id?: string; eyebrow: string; title: string; kicker?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <div className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
            // {eyebrow}
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
            {title}
          </h2>
          {kicker && (
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">{kicker}</p>
          )}
        </motion.div>
        {children}
      </div>
    </section>
  );
}
