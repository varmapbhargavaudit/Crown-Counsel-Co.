"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Users, TrendingUp, Orbit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { 
    y: -8, 
    scale: 1.02,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const
    }
  }
};

const numberAnimation = {
  hidden: { opacity: 0, scale: 0.5 },
  show: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.6,
      delay: 0.2,
      ease: "easeOut" as const
    }
  }
};

export default function Stats() {
  return (
    <section className="absolute z-20 left-0 right-0 -mt-16 py-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >

          {/* CARD 1 (Stats Left + Image Right) */}

          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="relative rounded-2xl overflow-hidden h-64 lg:h-72 bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg"
          >

            <div className="flex h-full">

              {/* LEFT SECTION - STATS */}
              <div className="w-[65%] p-6 flex flex-col justify-between">

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center justify-between mb-4"
                >

                  <h4 className="text-lg font-semibold text-[#0a3d2e]">
                    Assets
                  </h4>

                  <motion.div
                    whileHover={{ rotate: 180, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Layers className="w-5 h-5 text-[#0a3d2e]" />
                  </motion.div>

                </motion.div>

                <div>

                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs text-gray-500"
                  >
                    Assets under management
                  </motion.p>

                  <motion.h3 
                    initial="hidden"
                    animate="show"
                    variants={numberAnimation}
                    className="text-3xl font-semibold text-[#0a3d2e] mt-1"
                  >
                    $28.9M
                  </motion.h3>

                </div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center justify-between mt-4"
                >

                  <motion.span 
                    whileHover={{ scale: 1.05, color: "#0f4d3a" }}
                    transition={{ duration: 0.2 }}
                    className="text-sm text-[#0a3d2e]"
                  >
                    Learn more
                  </motion.span>

                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 45 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-6 h-6 rounded-full bg-lime-400 flex items-center justify-center cursor-pointer"
                  >

                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0a3d2e]" />

                  </motion.div>

                </motion.div>

              </div>

              {/* RIGHT SECTION - IMAGE */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="w-[35%] rounded-r-2xl overflow-hidden"
              >

                <motion.img
                  src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmVhbCUyMGVzdGF0ZXxlbnwwfHwwfHx8MA%3D%3D"
                  className="w-full h-full object-cover"
                  alt="Growth chart"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

              </motion.div>

            </div>

          </motion.div>

          {/* CARD 2 (Stats Left + Image Right) */}

          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="relative rounded-2xl overflow-hidden h-64 lg:h-72 bg-white/70 backdrop-blur-xl border border-white/40 shadow-lg"
          >

            <div className="flex h-full">

              {/* LEFT SECTION - STATS */}
              <div className="w-[50%] p-6 flex flex-col justify-between">

                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="w-9 h-9 rounded-xl bg-[#0a3d2e]/10 flex items-center justify-center mb-4"
                >

                  <Users className="w-5 h-5 text-[#0a3d2e]" />

                </motion.div>

                <div>

                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xs text-gray-500"
                  >
                    Professionals
                  </motion.p>

                  <motion.h3 
                    initial="hidden"
                    animate="show"
                    variants={numberAnimation}
                    className="text-3xl font-semibold text-[#0a3d2e] mt-1"
                  >
                    120+
                  </motion.h3>

                </div>

                {/* Avatar stack */}

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center mt-4"
                >

                  {[
                    "1494790108377-be9c29b29330",
                    "1507003211169-0a1dd7228f2d",
                    "1472099645785-5658abf4ff4e",
                  ].map((img, i) => (
                    <motion.img
                      key={i}
                      src={`https://images.unsplash.com/photo-${img}?auto=format&fit=crop&w=100&q=80`}
                      className="w-8 h-8 rounded-full border-2 border-white -ml-2 first:ml-0"
                      alt="Investor"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    />
                  ))}

                </motion.div>

              </div>

              {/* RIGHT SECTION - IMAGE */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="w-[50%] rounded-r-2xl overflow-hidden"
              >

                <motion.img
                  src="https://images.unsplash.com/photo-1600275669439-14e40452d20b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGZlbWFsZSUyMGNvcnBvcmF0ZXxlbnwwfHwwfHx8MA%3D%3D"
                  className="w-full h-full object-cover"
                  alt="Professional team meeting"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

              </motion.div>

            </div>

          </motion.div>

          {/* CARD 3 (Image background + overlay card) */}

          <motion.div
            variants={item}
            initial="hidden"
            animate="show"
            whileHover={{ y: -8, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="relative rounded-2xl overflow-hidden h-64 lg:h-72"
          >

            <motion.img
              src="https://media.istockphoto.com/id/2225405260/photo/london-cityscape-with-the-gherkin-building.webp?a=1&b=1&s=612x612&w=0&k=20&c=9ZzyyfUiXJHBG0wTkA2AePTcBuDpYvf8vJuDgpcymPc="
              className="absolute inset-0 w-full h-full object-cover"
              alt="Financial advisory meeting"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />

            {/* Overlay Glass Card */}

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute left-6 bottom-6 w-[60%] bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg z-10 rounded-2xl"
            >

              <div className="p-5">

                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="w-8 h-8 rounded-lg bg-[#0a3d2e]/10 flex items-center justify-center mb-3"
                >

      <Orbit/>
                </motion.div>

                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-xs text-gray-500"
                >
                  Earning client trust since
                </motion.p>

                <motion.h3 
                  initial="hidden"
                  animate="show"
                  variants={numberAnimation}
                  className="text-2xl font-semibold text-[#0a3d2e]"
                >
                  2016
                </motion.h3>

              </div>

            </motion.div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}