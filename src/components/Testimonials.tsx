"use client"

import { motion } from "framer-motion";
import { Star, MapPin, Quote, BadgeCheck } from "lucide-react";
import { useState, Suspense, lazy } from "react";
import GlareHover from "@/components/ui/glare-hover";

interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  country: string
  flag: string
  content: string
  highlight: string
  rating: number
  image: string
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Jennifer Adams",
    role: "Chief Investment Officer",
    company: "TechVentures Capital",
    country: "United States",
    flag: "/public/flags/usa.png",
    highlight: "18% Annual Returns",
    content:
      "Our allocation into their real estate private equity funds delivered consistent performance while giving us institutional-grade property exposure.",
    rating: 5,
    image:
      "https://images.pexels.com/photos/8353832/pexels-photo-8353832.jpeg",
  },
  {
    id: "2",
    name: "Robert Chang",
    role: "Managing Partner",
    company: "Chang Family Office",
    country: "Singapore",
    flag: "/public/flags/singapore.png",
    highlight: "12% Gold Fund Yield",
    content:
      "Their precious metals strategy became a key hedge for our portfolio during inflation cycles while maintaining strong yield stability.",
    rating: 5,
    image:
      "https://images.pexels.com/photos/8428093/pexels-photo-8428093.jpeg",
  },
  {
    id: "3",
    name: "Maria Rodriguez",
    role: "CEO",
    company: "Global Innovations",
    country: "Spain",
    flag: "/public/flags/eunations.png",
    highlight: "$25K → Diversified Portfolio",
    content:
      "Tokenized assets allowed us to diversify into real estate and private equity without locking up large capital commitments.",
    rating: 5,
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
]

export default function Testimonials() {

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400 fill-yellow-400" : "text-gray-400"
        }`}
      />
    ))

  return (
    <section className="relative py-24 bg-[#0a3d2e] rounded-4xl overflow-hidden">

      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.2) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">

          <span className="inline-block px-4 py-1.5 rounded-full border border-white/20 text-xs uppercase tracking-widest text-white/80" style={{ fontFamily: "var(--font-cormorant), serif" }}>
            Investor Testimonials
          </span>

          <h2
            className="text-3xl md:text-4xl font-semibold text-white mt-4"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Trusted by <span className="text-lime-400">Global Investors</span>
          </h2>

          <p className="text-white/70 mt-4 leading-relaxed" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Family offices, institutional investors, and founders rely on our
            alternative investment strategies to generate stable long-term
            returns.
          </p>

        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((t, i) => (
            <GlareHover key={t.id} glareColor="rgba(180,255,80,0.25)">

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition"
              >

                {/* Quote */}
                <Quote className="text-lime-400 mb-4" size={26} />

                {/* Highlight */}
                <div className="text-lime-400 text-sm font-semibold mb-3">
                  {t.highlight}
                </div>

                {/* Content */}
                <p className="text-white/90 text-sm leading-relaxed mb-6">
                  "{t.content}"
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-5">
                  {renderStars(t.rating)}
                </div>

                {/* Client */}
                <div className="flex items-center gap-3">

                  <Suspense fallback={
                    <div className="w-12 h-12 rounded-full bg-white/20 animate-pulse"></div>
                  }>
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-12 h-12 rounded-full object-cover border border-white/20"
                      loading="lazy"
                    />
                  </Suspense>

                  <div>

                    <div className="flex items-center gap-1 text-white font-medium text-sm">
                      {t.name}
                      <BadgeCheck size={14} className="text-lime-400" />
                    </div>

                    <div className="text-white/60 text-xs">
                      {t.role}
                    </div>

                    <div className="text-lime-400 text-xs flex items-center gap-1">
                      <img
                        src={t.flag}
                        alt={`${t.country} flag`}
                        className="w-4 h-3 object-contain"
                      />
                      {t.company}
                    </div>

                  </div>
                </div>

              </motion.div>

            </GlareHover>
          ))}

        </div>
      </div>
    </section>
  )
}