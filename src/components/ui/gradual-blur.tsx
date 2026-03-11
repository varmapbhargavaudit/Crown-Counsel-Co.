"use client";

import React from "react";
import { motion, Easing } from "framer-motion";

interface GradualBlurProps {
  children?: React.ReactNode;
  className?: string;
  blurIntensity?: number;
  blurStart?: number;
  blurEnd?: number;
  direction?: "up" | "down" | "left" | "right" | "radial";
  duration?: number;
  easing?: Easing | Easing[];
  opacity?: number;
  background?: string;
}

const GradualBlur: React.FC<GradualBlurProps> = ({
  children,
  className = "",
  blurIntensity = 20,
  blurStart = 0,
  blurEnd = 100,
  direction = "down",
  duration = 1.5,
  easing = "easeInOut",
  opacity = 1,
  background = "transparent",
}) => {
  const getBlurStyle = (): React.CSSProperties => {
    const blurValue = `blur(${blurIntensity}px)`;
    
    switch (direction) {
      case "up":
        return {
          background: `linear-gradient(to bottom, ${background} 0%, transparent ${blurStart}%, transparent ${blurEnd}%, ${background} 100%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
      case "down":
        return {
          background: `linear-gradient(to top, ${background} 0%, transparent ${blurStart}%, transparent ${blurEnd}%, ${background} 100%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
      case "left":
        return {
          background: `linear-gradient(to right, ${background} 0%, transparent ${blurStart}%, transparent ${blurEnd}%, ${background} 100%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
      case "right":
        return {
          background: `linear-gradient(to left, ${background} 0%, transparent ${blurStart}%, transparent ${blurEnd}%, ${background} 100%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
      case "radial":
        return {
          background: `radial-gradient(circle, transparent ${blurStart}%, ${background} ${blurEnd}%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
      default:
        return {
          background: `linear-gradient(to top, ${background} 0%, transparent ${blurStart}%, transparent ${blurEnd}%, ${background} 100%)`,
          backdropFilter: blurValue,
          WebkitBackdropFilter: blurValue,
        };
    }
  };

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration, ease: easing }}
      style={getBlurStyle()}
    >
      {children}
    </motion.div>
  );
};

export default GradualBlur;
