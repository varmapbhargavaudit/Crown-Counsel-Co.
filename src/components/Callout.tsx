"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Callout = () => {
  return (
    <section className="relative py-24 md:py-32 bg-[#0a3d2e] overflow-hidden">

      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a3d2e] via-[#0c4b39] to-[#07291f]" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)",
          backgroundSize: "42px 42px",
        }}
      />

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        {/* Tag */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-4 py-1.5 text-xs tracking-wider font-semibold uppercase border border-white/20 rounded-full text-white/70"
        >
          Strategic Allocation
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight"
          style={{ fontFamily: "var(--font-cormorant), serif" }}
        >
          Build Generational Wealth
          <br />
          <span className="text-lime-400">
            Through Alternative Investments
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 text-lg text-white/80 max-w-2xl mx-auto leading-relaxed"
          style={{ fontFamily: "Montserrat, sans-serif" }}
        >
          Invest in curated real estate, private equity, and precious metals
          through professionally managed perpetual funds.
          
          Minimum $250,000 for accredited investors. Build an alternative
          portfolio designed for long-term growth and wealth preservation.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex justify-center"
        >
          <Button
            size="lg"
            className="group rounded-full bg-lime-400 hover:bg-lime-300 text-[#0a3d2e] px-12 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            <span className="flex items-center gap-3">
              Begin Strategic Allocation
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </Button>
        </motion.div>

        {/* Trust Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/10 pt-10"
        >
          <div>
            <div className="text-3xl font-semibold text-white">$500M+</div>
            <p className="text-white/60 text-sm mt-1">
              Assets Under Management
            </p>
          </div>

          <div>
            <div className="text-3xl font-semibold text-white">15%+</div>
            <p className="text-white/60 text-sm mt-1">
              Average Annual Returns
            </p>
          </div>

          <div>
            <div className="text-3xl font-semibold text-white">300+</div>
            <p className="text-white/60 text-sm mt-1">
              Global Investors
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Callout;