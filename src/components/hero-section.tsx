"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import NavPill from "@/components/nav-pill";
import TextType from "@/components/TextType";
import GradualBlur from "@/components/ui/gradual-blur";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      <NavPill />

      <div className="pt-16 relative">
        {/* Background gradient overlay for glassmorphism */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-lime-400/10 pointer-events-none" />
        
        {/* Top content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 relative z-10 max-w-7xl">
          <div>
             {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-bold leading-[1.05] tracking-tight text-[#0a3d2e]
            text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Build Wealth Beyond <br />
            <span className="text-lime-500">
              <TextType
                text={["Markets", "Generations"]}
                typingSpeed={90}
                deletingSpeed={50}
                pauseDuration={2500}
                loop
                showCursor
              />
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="mt-6 text-lg md:text-xl text-gray-700 max-w-xl italic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Access institutional-grade alternative investment strategies — from
            real estate private equity to precious metals — designed to
            preserve and grow generational wealth for sophisticated investors.
          </motion.p>

          
          </div>
          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              size="lg"
              className="rounded-full px-8 py-6 text-lg bg-[#0a3d2e] hover:bg-[#0d503a] text-white shadow-xl flex items-center gap-2"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Explore Wealth Strategies
              <ArrowUpRight className="h-4 w-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-8 py-6 text-lg border-2 border-[#0a3d2e] hover:bg-[#0a3d2e]/10 flex items-center gap-2"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              <Calendar className="h-5 w-5" />
              Schedule Wealth Consultation
            </Button>
          </motion.div>
        </div>

        {/* Hero video */}
        <motion.div
          className="w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] relative overflow-hidden rounded-2xl lg:rounded-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            preload="metadata"
          >
            <source src="https://www.pexels.com/download/video/3752537/" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/10" />
        </motion.div>

        {/* Gradual Blur Overlay */}
        <GradualBlur
          className="absolute inset-0 pointer-events-none z-10"
          direction="down"
          blurIntensity={15}
          blurStart={70}
          blurEnd={100}
          duration={2}
          easing="easeInOut"
          opacity={0.8}
          background="linear-gradient(to bottom, transparent 0%, rgba(10, 61, 46, 0.3) 100%)"
        />
      </div>
    </section>
  );
};

export default HeroSection;
