"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Play, Pause, Building2, Shield, TrendingUp, ArrowUpRight } from "lucide-react";
import { useState, useEffect, useRef, Suspense, lazy } from "react";

const services = [
  {
    id: 1,
    title: "Real Estate",
    description:
      "Institutional-grade real estate opportunities across global markets designed to deliver stable income, capital appreciation, and long-term wealth preservation.",
    videoUrl: "https://www.pexels.com/download/video/29315477/",
    icon: Building2,
    features: [
      "Institutional Assets",
      "Capital Appreciation",
      "Global Markets",
      "Income Generation",
    ],
  },
  {
    id: 2,
    title: "Precious Metals",
    description:
      "Strategic allocation into precious metals to hedge inflation, preserve capital, and protect purchasing power during market volatility.",
    videoUrl: "https://www.pexels.com/download/video/8733007/",
    icon: Shield,
    features: [
      "Inflation Protection",
      "Tangible Assets",
      "Global Liquidity",
      "Safe Haven Allocation",
    ],
  },
  {
    id: 3,
    title: "Private Equity",
    description:
      "Direct access to high-growth private companies and institutional funds with strong long-term value creation potential.",
    videoUrl:
      "https://www.pexels.com/download/video/7844858/",
    icon: TrendingUp,
    features: [
      "High Growth Potential",
      "Equity Ownership",
      "Strategic Partnerships",
      "Long-Term Value Creation",
    ],
  },
  {
    id: 4,
    title: "Sovereign Bonds",
    description:
      "Government-backed securities offering stability, predictable income streams, and portfolio diversification.",
    videoUrl: "https://www.pexels.com/download/video/6700258/",
    icon: ArrowUpRight,
    features: [
      "Government Backed",
      "Steady Income",
      "Low Risk Exposure",
      "High Liquidity",
    ],
  },
  {
    id: 5,
    title: "Private Debt",
    description:
      "Direct lending opportunities with attractive yields and secured positions across diversified private credit portfolios.",
    videoUrl: "https://www.pexels.com/download/video/5849608/",
    icon: Shield,
    features: [
      "Senior Secured Positions",
      "Attractive Yield",
      "Diversified Credit",
      "Institutional Underwriting",
    ],
  },
  {
    id: 6,
    title: "Infrastructure",
    description:
      "Invest in essential global infrastructure projects delivering long-term stable returns and inflation-linked cash flows.",
    videoUrl:
      "https://www.pexels.com/download/video/1472014/",
    icon: Building2,
    features: [
      "Long-Term Contracts",
      "Stable Cashflows",
      "Essential Services",
      "Inflation Protection",
    ],
  },
];

const Services = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [videoErrors, setVideoErrors] = useState<Set<number>>(new Set());
  const [videoLoading, setVideoLoading] = useState<Set<number>>(new Set());
  const videoRef = useRef<HTMLVideoElement>(null);

  const totalSlides = services.length;

  const handlePrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const handleVideoError = (serviceId: number) => {
    setVideoErrors(prev => new Set(prev).add(serviceId));
    setVideoLoading(prev => {
      const newSet = new Set(prev);
      newSet.delete(serviceId);
      return newSet;
    });
  };

  const handleVideoLoad = (serviceId: number) => {
    setVideoLoading(prev => new Set(prev).add(serviceId));
  };

  const handleVideoCanPlay = (serviceId: number) => {
    setVideoLoading(prev => {
      const newSet = new Set(prev);
      newSet.delete(serviceId);
      return newSet;
    });
  };

  return (
    <section className="relative py-12 md:py-20 lg:py-32 bg-gradient-to-br from-[#0a3d2e] via-[#0f4d3a] to-[#0a3d2e] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">

        {/* Section Header */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-lime-400/30 bg-lime-400/10 text-lime-400 text-xs md:text-sm font-semibold tracking-wider uppercase" style={{ fontFamily: "var(--font-cormorant), serif" }}>
            Global Wealth & Investment Advisory
          </span>

          <h2
            className="text-2xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mt-4 md:mt-6 leading-tight px-4"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Strategic Investment Solutions for Long-Term Wealth Preservation
          </h2>

          <p className="text-gray-300 mt-4 md:mt-6 text-base md:text-lg max-w-3xl mx-auto px-4" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Access institutional-grade opportunities across real assets,
            private markets, and strategic capital structures — designed for
            global investors seeking growth, resilience, and generational
            wealth continuity.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto px-4">

          {/* Navigation */}
          <div className="flex justify-between items-center mb-6 md:mb-8">
            <button
              onClick={handlePrevious}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all duration-200 touch-manipulation"
              aria-label="Previous service"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>

            <div className="flex gap-1.5 md:gap-2">
              {services.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-all duration-200 ${
                    index === currentSlide ? "bg-lime-400 w-4 md:w-6" : "bg-white/30"
                  }`}
                  aria-label={`Go to service ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 border border-white/30 flex items-center justify-center hover:bg-white/30 transition-all duration-200 touch-manipulation"
              aria-label="Next service"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>
          </div>

          {/* Slide */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
            >
              {(() => {
                const service = services[currentSlide];
                return (
                  <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-hidden">
                    <div className="grid lg:grid-cols-2">

                      {/* Left Content */}
                      <div className="p-6 md:p-8 lg:p-10">
                        <h3 className="text-2xl md:text-3xl font-bold text-[#0a3d2e] mb-4 md:mb-6">
                          {service.title}
                        </h3>

                        <p className="text-gray-600 text-base md:text-lg mb-6 md:mb-8 leading-relaxed">
                          {service.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 md:gap-3">
                              <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-lime-500 flex-shrink-0" />
                              <span className="text-gray-700 text-xs md:text-sm">
                                {feature}
                              </span>
                            </div>
                          ))}
                        </div>

                        <Button className="bg-[#0a3d2e] text-white hover:bg-[#0f4d3a] flex items-center gap-2 w-full sm:w-auto touch-manipulation" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                          Learn More
                          <ArrowUpRight className="w-4 h-4" />
                        </Button>
                      </div>

                      {/* Video */}
                      <div className="relative min-h-[250px] md:min-h-[350px] bg-gradient-to-br from-[#0a3d2e] to-[#0f4d3a]">
                        {videoErrors.has(service.id) ? (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="text-center p-6 md:p-8">
                              <service.icon className="w-12 h-12 md:w-16 md:h-16 text-lime-400 mx-auto mb-3 md:mb-4" />
                              <p className="text-white text-base md:text-lg">Video unavailable</p>
                              <p className="text-gray-300 text-xs md:text-sm mt-2">Service information displayed above</p>
                            </div>
                          </div>
                        ) : (
                          <Suspense fallback={
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="text-center p-6 md:p-8">
                                <service.icon className="w-12 h-12 md:w-16 md:h-16 text-lime-400 mx-auto mb-3 md:mb-4 animate-pulse" />
                                <p className="text-white text-base md:text-lg">Loading video...</p>
                              </div>
                            </div>
                          }>
                            <video
                              className="w-full h-full object-cover"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              onError={() => handleVideoError(service.id)}
                              onLoadStart={() => handleVideoLoad(service.id)}
                              onCanPlay={() => handleVideoCanPlay(service.id)}
                              key={`${service.id}-${currentSlide}`}
                              ref={videoRef}
                            >
                              <source src={service.videoUrl} type="video/mp4" />
                              Your browser does not support the video tag.
                            </video>
                          </Suspense>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Services;