"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

type FadeInProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /**
   * Render fully visible in the server HTML (no opacity:0 before hydration).
   * Use for above-the-fold content so it can become the LCP element immediately.
   */
  immediate?: boolean;
};

export function FadeIn({ children, className, delay = 0, immediate = false }: FadeInProps) {
  return (
    <motion.div
      initial={immediate ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
