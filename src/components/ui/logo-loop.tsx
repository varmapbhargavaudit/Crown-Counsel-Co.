"use client";

import React from "react";
import { motion } from "framer-motion";

interface LogoItem {
  id: string;
  name: string;
  logo: string;
  url?: string;
}

interface LogoLoopProps {
  logos: LogoItem[];
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
  logoClassName?: string;
  gap?: number;
  compactGap?: number;
  height?: string;
  compactHeight?: string;
}

const LogoLoop: React.FC<LogoLoopProps> = ({
  logos,
  duration = 20,
  direction = "left",
  pauseOnHover = true,
  className = "",
  logoClassName = "",
  gap = 32,
  compactGap = 16,
  height = "48px",
  compactHeight = "40px",
}) => {
  // Duplicate logos for seamless loop
  const duplicatedLogos = [...logos, ...logos];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="flex"
        animate={{
          x: direction === "left" 
            ? [0, -logos.length * (200 + gap)] 
            : [0, logos.length * (200 + gap)]
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: duration,
            ease: "linear",
          },
        }}
        whileHover={pauseOnHover ? { animationPlayState: "paused" } : {}}
        style={{
          gap: `${gap}px`,
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <motion.div
            key={`${logo.id}-${index}`}
            className={`flex-shrink-0 flex items-center justify-center ${logoClassName}`}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            style={{
              minWidth: "200px",
              minHeight: height,
            }}
          >
            {logo.url ? (
              <a
                href={logo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full h-full"
                aria-label={`${logo.name} website`}
              >
                <img
                  src={logo.logo}
                  alt={logo.name}
                  className="object-contain transition-opacity duration-300 drop-shadow-md"
                  style={{
                    maxHeight: height,
                    maxWidth: "180px",
                    opacity: 0.7,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.7";
                  }}
                />
              </a>
            ) : (
              <div className="flex items-center justify-center w-full h-full">
                <img
                  src={logo.logo}
                  alt={logo.name}
                  className="object-contain transition-opacity duration-300 drop-shadow-md"
                  style={{
                    maxHeight: height,
                    maxWidth: "180px",
                    opacity: 0.7,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.opacity = "1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.opacity = "0.7";
                  }}
                />
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>
      
      {/* Responsive styles for compact sizes */}
      <style jsx>{`
        @media (max-width: 768px) {
          .logo-loop-container img {
            max-height: ${compactHeight} !important;
            max-width: "140px" !important;
          }
          .logo-loop-container {
            gap: ${compactGap}px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LogoLoop;
