"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Linkedin, Twitter, ArrowUpRight } from "lucide-react";
import { Suspense, lazy } from "react";
import GlareHover from "@/components/ui/glare-hover";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialization: string;
  country: string;
  countryCode: string;
  experience: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

const teamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    role: "Managing Partner",
    specialization: "Real Estate Investments",
    country: "United States",
    countryCode: "US",
    experience: "18+ yrs experience",
    image:
      "https://images.pexels.com/photos/30468651/pexels-photo-30468651.jpeg",
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:sarah@company.com",
    },
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Investment Director",
    specialization: "Precious Metals Strategy",
    country: "Singapore",
    countryCode: "SG",
    experience: "15+ yrs experience",
    image:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg",
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:michael@company.com",
    },
  },
  {
    id: "3",
    name: "Emma Rodriguez",
    role: "Senior Wealth Advisor",
    specialization: "Fractional Ownership",
    country: "Spain",
    countryCode: "ES",
    experience: "12+ yrs experience",
    image:
      "https://images.pexels.com/photos/10041243/pexels-photo-10041243.jpeg",
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:emma@company.com",
    },
  },
  {
    id: "4",
    name: "Indra Mittal",
    role: "Risk Management Lead",
    specialization: "Alternative Strategies",
    country: "India",
    countryCode: "IN",
    experience: "14+ yrs experience",
    image:
      "https://images.pexels.com/photos/4687537/pexels-photo-4687537.jpeg",
    social: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "mailto:Indra@company.com",
    },
  },
];

export default function Team() {
  return (
    <section className="relative py-24 bg-[#faf9f6]">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full border text-xs font-semibold tracking-widest uppercase text-[#0a3d2e] border-gray-200">
            Investment Team
          </span>

          <h2
            className="text-3xl md:text-4xl mt-4 font-semibold text-[#0a3d2e]"
            style={{ fontFamily: "var(--font-cormorant), serif" }}
          >
            Experts Behind Our{" "}
            <span className="text-lime-500">Investment Strategies</span>
          </h2>

          <p className="text-gray-600 mt-4 leading-relaxed">
            Our global team combines deep expertise in real estate,
            precious metals, and alternative asset management — helping
            investors access institutional-grade opportunities with
            disciplined risk management.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {teamMembers.map((member, i) => (
            <GlareHover key={member.id} glareColor="rgba(180,255,80,0.35)">

              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100"
              >

                {/* Image */}
                <div className="aspect-[3/4] overflow-hidden rounded-t-2xl">
                  <Suspense fallback={
                    <div className="w-full h-full bg-gray-200 animate-pulse"></div>
                  }>
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                  </Suspense>
                </div>

                {/* Info */}
                <div className="p-5 rounded-b-2xl">

                  <h3
                    className="text-lg font-semibold text-[#0a3d2e]"
                    style={{ fontFamily: "var(--font-cormorant), serif" }}
                  >
                    {member.name}
                  </h3>

                  <p className="text-sm text-lime-600 font-medium">
                    {member.role}
                  </p>

                  <p className="text-sm text-gray-500">
                    {member.specialization}
                  </p>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                    <img 
                      src={`https://flagcdn.com/24x18/${member.countryCode.toLowerCase()}.png`}
                      alt={`${member.country} flag`}
                      className="w-4 h-3 rounded-sm"
                    />
                    <span>{member.country}</span>
                    <span>•</span>
                    <span>{member.experience}</span>
                  </div>

                  {/* Social and CTA */}
                  <div className="flex items-center justify-between mt-4">

                    {/* Social Icons */}
                    <div className="flex gap-3">
                      {member.social.linkedin && (
                        <a
                          href={member.social.linkedin}
                          target="_blank"
                          className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-50 transition"
                        >
                          <Linkedin size={16} />
                        </a>
                      )}

                      {member.social.twitter && (
                        <a
                          href={member.social.twitter}
                          target="_blank"
                          className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-50 transition"
                        >
                          <Twitter size={16} />
                        </a>
                      )}

                      {member.social.email && (
                        <a
                          href={member.social.email}
                          className="w-9 h-9 rounded-full border flex items-center justify-center hover:bg-gray-50 transition"
                        >
                          <Mail size={16} />
                        </a>
                      )}
                    </div>

                    {/* CTA Button */}
                    <button className="w-9 h-9 rounded-full bg-lime-500 text-white flex items-center justify-center hover:bg-lime-600 transition-colors">
                      <ArrowUpRight size={14} />
                    </button>

                  </div>
                </div>
              </motion.div>

            </GlareHover>
          ))}
        </div>
      </div>
    </section>
  );
}