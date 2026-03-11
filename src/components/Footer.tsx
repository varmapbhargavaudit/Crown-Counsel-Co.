"use client"

import { motion } from "framer-motion"
import {
  Linkedin,
  Twitter,
  Mail,
  Phone,
  ArrowUpRight
} from "lucide-react"

const Footer = () => {

  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      "Real Estate",
      "Private Equity",
      "Precious Metals & Gold",
      "Fractional Ownership",
    ],
    company: [
      "Investment Philosophy",
      "Our Leadership",
      "Performance Track Record",
    ],
    legal: [
      "Privacy Policy",
      "Terms of Service",
      "Regulatory Compliance",
    ],
  }

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
  ]

  return (
    <footer className="relative bg-[#0a3d2e] text-white overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative">

        {/* MAIN SECTION */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

            {/* BRAND COLUMN */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1"
            >

              <h3
                className="text-2xl text-white mb-4"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600 }}
              >
                Crown Counsel & Co.
              </h3>

              <p className="text-white/70 leading-relaxed text-base mb-8" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Global wealth & investment advisory for sophisticated investors and family offices.
              </p>

              {/* CONTACT */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white/60 text-base" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                  <Mail className="w-4 h-4 text-lime-400" />
                  contact@crowncounsel.com
                </div>

              </div>

            </motion.div>

            {/* LINKS */}
            {Object.entries(footerLinks).map(([title, links], i) => (

              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >

                <h4 className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/80" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                  {title}
                </h4>

                <ul className="space-y-2">

                  {links.map((link, index) => (

                    <li key={index}>

                      <a
                        href="#"
                        className="text-white/60 text-base hover:text-lime-400 transition-colors flex items-center gap-1 group"
                        style={{ fontFamily: "var(--font-cormorant), serif" }}
                      >
                        {link}

                        <ArrowUpRight
                          className="w-3 h-3 opacity-0 group-hover:opacity-100 transition"
                        />

                      </a>

                    </li>

                  ))}

                </ul>

              </motion.div>

            ))}

          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-white/10">

          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm"
            >

              <p className="text-white/50 text-base" style={{ fontFamily: "var(--font-cormorant), serif" }}>
                © {currentYear} Crown Counsel & Co.
              </p>

              {/* SOCIAL */}
              <div className="flex items-center gap-2">

                {socialLinks.map((social, index) => (

                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-lime-400 transition group"
                  >

                    <social.icon className="w-3.5 h-3.5 text-white/60 group-hover:text-[#0a3d2e]" />

                  </a>

                ))}

              </div>

            </motion.div>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer