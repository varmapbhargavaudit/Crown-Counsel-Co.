"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowUpRight } from "lucide-react";
import { useState, useRef, useEffect, Suspense, lazy } from "react";
import LogoLoop from "@/components/ui/logo-loop";
import "@/styles/banner.css";

const carouselSlides = [
  {
    id: 1,
    number: "01",
    title: "Alternative Investment Excellence",
    description:
      "Specializing in real estate private equity, precious metals, and fractional ownership perpetual funds for wealth preservation and growth.",
    videoUrl:
      "/public/who-we-are/young-couple-using-digital-tablet-with-their-insurance-agent-consultations-office.jpg",
  },
  {
    id: 2,
    number: "02",
    title: "Democratized Access",
    description:
      "Break down barriers to premium investments. Start with $10,000 and access institutional-grade alternative assets.",
    videoUrl:
      "/public/who-we-are/group-three-modern-architects.jpg",
  },
  {
    id: 3,
    number: "03",
    title: "Perpetual Wealth Strategy",
    description:
      "Building lasting value through diversified alternative portfolios with 15%+ target returns and inflation protection.",
    videoUrl:
      "/public/who-we-are/businesspeople-working-as-team-with-laptop.jpg",
  },
];

const countryFlags = [
  { id: "1", name: "United States", logo: "/public/flags/usa.png" },
  { id: "2", name: "United Kingdom", logo: "/public/flags/uk.png" },
  { id: "3", name: "European Union", logo: "/public/flags/eunations.png" },
  { id: "4", name: "Switzerland", logo: "/public/flags/swiss.jpg" },
  { id: "5", name: "UAE", logo: "/public/flags/uae.png" },
  { id: "6", name: "India", logo: "/public/flags/india.png" },
  { id: "7", name: "Singapore", logo: "/public/flags/singapore.png" },
];

const partnerLogos = [
  {
    id: "1",
    name: "Berkeley Group",
    logo: "/public/logos/berkeley.png",
  },
  {
    id: "2",
    name: "Ellington Properties",
    logo: "/public/logos/ellington.png",
  },
  {
    id: "3",
    name: "Sobha Realty",
    logo: "/public/logos/sobhar.webp",
  },
  {
    id: "4",
    name: "DIFC",
    logo: "/public/logos/difc.png",
  },
  {
    id: "5",
    name: "ADGM",
    logo: "/public/logos/hadlowedwards.png",
  },
  {
    id: "6",
    name: "brookfield",
    logo: "/public/logos/brookfielda.png",
  },
];

export default function WhoWeAre() {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleSwipeLeft = () => {
    setActiveSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  const handleSwipeRight = () => {
    setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let touchStartX = 0;
    let touchEndX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      touchStartX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      touchEndX = e.changedTouches[0].clientX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          handleSwipeLeft(); // Swipe left (previous)
        } else {
          handleSwipeRight(); // Swipe right (next)
        }
      }
    };

    const carousel = document.querySelector('.aspect-\\[4\\/3\\]');
    if (carousel) {
      carousel.addEventListener('touchstart', handleTouchStart as EventListener);
      carousel.addEventListener('touchend', handleTouchEnd as EventListener);

      return () => {
        carousel.removeEventListener('touchstart', handleTouchStart as EventListener);
        carousel.removeEventListener('touchend', handleTouchEnd as EventListener);
      };
    }
  }, [activeSlide]);

  return (
    <section className="relative py-50 bg-[#faf9f6] overflow-hidden">

      {/* Flags Section (moved closer to hero) */}
      <div className="relative -mt-10 mb-10 py-30">

        <motion.div
          className="gray-banner gray-banner-shadow"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1.2, 
            ease: "easeOut",
            delay: 0.1
          }}
          viewport={{ once: true }}
          whileHover={{ 
            scale: 1.01,
            transition: { duration: 0.3 }
          }}
        >
          
          {/* Animated shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "linear",
              repeatDelay: 1
            }}
            style={{ width: '200%' }}
          />
          
          {/* Logo loop container */}
          <div className="logo-container">
            <LogoLoop
              logos={countryFlags}
              duration={28}
              direction="left"
              pauseOnHover={true}
              className="py-4"
              logoClassName="flag-item flex items-center justify-center px-6"
              gap={40}
              compactGap={28}
              height="44px"
              compactHeight="36px"
            />
          </div>
          
        </motion.div>

      </div>

      <div className="max-w-7xl mx-auto py-10 px-6 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-24 items-start">

          {/* LEFT */}
          <div className="lg:col-span-2 pr-4 lg:pr-8">

            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#0a3d2e] text-xs font-semibold tracking-wider uppercase border border-gray-200 shadow-sm">
              Trusted Wealth Advisors
            </span>

            <h2
              className="text-4xl lg:text-[44px] font-bold text-[#0a3d2e] mt-6 mb-6 leading-tight"
              style={{ fontFamily: "var(--font-cormorant), serif" }}
            >
              Leading the Edge of <br />
              <span>Private Investments.</span>
              <br />
              <span className="text-3xl">Community of <span className="text-lime-500">500+ Investors.</span></span>
              <br />
              Proven by <span className="text-lime-500">Results.</span>
            </h2>
            
            <p className="text-lg text-gray-600/80 font-medium leading-relaxed max-w-lg italic mb-8" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Unlock exclusive opportunities and cultivate enduring prosperity with our bespoke alternative investment strategies designed to preserve and grow your wealth across generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-center lg:justify-start">

              <Button
                size="lg"
                className="group relative overflow-hidden rounded-full px-7 py-4 text-base bg-[#0a3d2e]/90 backdrop-blur-md hover:bg-[#0a3d2e] text-white border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 min-h-[48px]"
              >
                <span className="relative z-10 flex items-center gap-2.5 font-semibold">
                  <BookOpen className="h-4 w-4" />
                  Investment Philosophy
                </span>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="group relative overflow-hidden rounded-full px-7 py-4 text-base border border-gray-300 hover:border-[#0a3d2e] text-gray-700 hover:text-[#0a3d2e] bg-white/80 backdrop-blur-md shadow-md hover:shadow-lg transition-all duration-300 min-h-[48px]"
              >
                <span className="flex items-center gap-2.5 font-semibold">
                  View Opportunities

                  <motion.span
                    initial={{ x: 0 }}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.span>

                </span>
              </Button>

            </div>

          </div>

          {/* RIGHT */}
          <div className="lg:col-span-3 pl-24 lg:pl-30">

            <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl min-h-[400px] lg:min-h-[500px]">

              <AnimatePresence mode="sync">

                <motion.div
                  key={activeSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0"
                >

                  <Suspense fallback={
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0a3d2e] to-[#0f4d3a]">
                      <div className="text-center">
                        <div className="w-12 h-12 border-4 border-lime-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-white text-lg">Loading...</p>
                      </div>
                    </div>
                  }>
                    <motion.img
                      key={activeSlide}
                      src={carouselSlides[activeSlide].videoUrl}
                      alt={carouselSlides[activeSlide].title}
                      className="absolute inset-0 w-full h-full object-cover"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.5 }}
                      loading="lazy"
                    />
                  </Suspense>

                  <div className="absolute bottom-0 p-6 text-white bg-gradient-to-t from-[#0a3d2e]/90 via-[#0a3d2e]/40 to-transparent">

                    <h3 className="text-xl font-semibold mb-2">
                      {carouselSlides[activeSlide].title}
                    </h3>

                    <p className="text-sm text-white/90">
                      {carouselSlides[activeSlide].description}
                    </p>

                  </div>

                </motion.div>

              </AnimatePresence>

            </div>

          </div>
        </div>
      </div>

      {/* PARTNERS */}

      <motion.div 
        className="relative mt-20 py-10"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        
        <div className="text-center mb-10 max-w-2xl mx-auto">

          <h3
            className="text-[22px] sm:text-[24px] lg:text-[26px] font-bold text-[#0a3d2e] leading-snug tracking-tight"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Trusted Partners Across Global Real Estate & Private Markets
          </h3>

          <p className="mt-3 text-[15px] sm:text-base text-gray-600 leading-relaxed italic">
            Collaborating with leading developers, financial centres, and private capital institutions.
          </p>

        </div>

        {/* Premium Gold Banner with Framer Motion */}
        <motion.div 
          className="gold-banner gold-banner-shadow"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 1.2, 
            ease: "easeOut",
            delay: 0.2
          }}
          viewport={{ once: true }}
          whileHover={{ 
            scale: 1.02,
            transition: { duration: 0.3 }
          }}
        >
          
          {/* Animated shimmer effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ 
              duration: 3, 
              repeat: Infinity, 
              ease: "linear",
              repeatDelay: 1
            }}
            style={{ width: '200%' }}
          />
          
          {/* Logo loop container */}
          <div className="logo-container">
            <LogoLoop
              logos={partnerLogos}
              duration={25}
              direction="left"
              pauseOnHover={true}
              className="py-4"
              logoClassName="px-6"
              gap={64}
              compactGap={32}
              height="56px"
              compactHeight="44px"
            />
          </div>
          
        </motion.div>

      </motion.div>
    </section>
  );
}