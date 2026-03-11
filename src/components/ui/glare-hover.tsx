"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlareHoverProps {
  children: React.ReactNode;
  className?: string;
  glareColor?: string;
  glareSize?: number;
  glareOpacity?: number;
  glarePosition?: "center" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  disabled?: boolean;
}

const GlareHover: React.FC<GlareHoverProps> = ({
  children,
  className = "",
  glareColor = "rgba(255, 255, 255, 0.3)",
  glareSize = 150,
  glareOpacity = 0.3,
  glarePosition = "center",
  disabled = false,
}) => {
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setMousePosition({ x, y });
  };

  const handleMouseEnter = () => {
    if (!disabled) {
      setIsHovered(true);
    }
  };

  const handleMouseLeave = () => {
    if (!disabled) {
      setIsHovered(false);
    }
  };

  const getGlarePosition = () => {
    if (!containerRef.current) return { x: 0, y: 0 };

    const rect = containerRef.current.getBoundingClientRect();
    let x = mousePosition.x;
    let y = mousePosition.y;

    switch (glarePosition) {
      case "center":
        return { x, y };
      case "top-left":
        return { x: x * 0.5, y: y * 0.5 };
      case "top-right":
        return { x: rect.width - (rect.width - x) * 0.5, y: y * 0.5 };
      case "bottom-left":
        return { x: x * 0.5, y: rect.height - (rect.height - y) * 0.5 };
      case "bottom-right":
        return { x: rect.width - (rect.width - x) * 0.5, y: rect.height - (rect.height - y) * 0.5 };
      default:
        return { x, y };
    }
  };

  const glarePos = getGlarePosition();

  return (
    <motion.div
      ref={containerRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={!disabled ? { scale: 1.02 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {children}
      
      {/* Glare Effect */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: glarePos.x - glareSize / 2,
          top: glarePos.y - glareSize / 2,
          width: glareSize,
          height: glareSize,
          background: `radial-gradient(circle, ${glareColor} 0%, transparent 70%)`,
          opacity: isHovered ? glareOpacity : 0,
        }}
        animate={{
          opacity: isHovered ? glareOpacity : 0,
        }}
        transition={{
          opacity: { duration: 0.3, ease: "easeOut" },
        }}
      />
    </motion.div>
  );
};

export default GlareHover;
