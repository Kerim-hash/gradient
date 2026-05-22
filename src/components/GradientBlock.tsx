"use client";

import React, { useState, useRef } from "react";

interface GradientBlockProps {
  label: string;
  primaryColor: string; // e.g. #FF82C9
  secondaryColor: string; // e.g. #5D1C89
  baseColor?: string; // center dark color
  animationSpeed?: number; // in seconds
  glowIntensity?: number; // 0.1 to 1.5
  borderGlow?: boolean;
  enableMouseTracking?: boolean;
  animate?: boolean;
  height?: number | string;
  width?: number | string;
}

export default function GradientBlock({
  label,
  primaryColor,
  secondaryColor,
  baseColor = "#09090b",
  animationSpeed = 8,
  glowIntensity = 1,
  borderGlow = true,
  enableMouseTracking = true,
  animate = true,
  height = 320,
  width = "100%",
}: GradientBlockProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableMouseTracking || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset mouse pos to center smoothly
    setMousePos({ x: 50, y: 50 });
  };

  // Inline animations style using CSS variables
  const containerStyle: React.CSSProperties = {
    position: "relative",
    width: width,
    height: height,
    borderRadius: "60px", // Squircle corner look
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    padding: "28px",
    cursor: "pointer",
    overflow: "hidden",
    transition: "transform 0.4s cubic-bezier(0.25, 0.8, 0.25, 1), box-shadow 0.4s ease",
    boxShadow: isHovered 
      ? `0 20px 40px rgba(0, 0, 0, 0.6), 0 0 30px rgba(${hexToRgb(secondaryColor)}, 0.2)`
      : "0 10px 30px rgba(0, 0, 0, 0.5)",
    transform: isHovered ? "scale(1.03) translateY(-4px)" : "scale(1)",
    backgroundColor: baseColor,
    border: borderGlow 
      ? `1px solid rgba(255, 255, 255, 0.08)` 
      : "1px solid rgba(255, 255, 255, 0.03)",
  };

  // Hex to RGB helper for transparent shadows
  function hexToRgb(hex: string) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    const fullHex = hex.replace(shorthandRegex, (_, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
    return result
      ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
      : "93, 28, 137";
  }

  // Animation configuration
  const driftAnimStyle: React.CSSProperties = animate ? {
    animation: `drift ${animationSpeed}s ease-in-out infinite alternate`,
  } : {};

  return (
    <div
      ref={cardRef}
      style={containerStyle}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group select-none"
    >
      {/* Dynamic Keyframes injected locally */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes drift {
          0% {
            transform: translate(-5%, -5%) scale(1);
          }
          50% {
            transform: translate(5%, 5%) scale(1.1);
          }
          100% {
            transform: translate(-3%, 3%) scale(0.95);
          }
        }
      `}} />

      {/* Layer 1: Base Dark Ambient Color */}
      <div 
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: baseColor,
          zIndex: 1,
        }}
      />

      {/* Layer 2: Main Animated & Interactive Glow (Behind dark center mask) */}
      <div
        style={{
          position: "absolute",
          inset: "-20%", // wider than container to hide edges when shifting
          zIndex: 2,
          opacity: isHovered ? 0.95 : 0.85,
          transition: "opacity 0.4s ease",
          background: `
            radial-gradient(
              circle at ${mousePos.x}% ${mousePos.y}%, 
              rgba(${hexToRgb(primaryColor)}, ${0.8 * glowIntensity}) 0%, 
              rgba(${hexToRgb(secondaryColor)}, ${0.5 * glowIntensity}) 40%, 
              transparent 75%
            )
          `,
          ...driftAnimStyle
        }}
      />

      {/* Layer 3: Top Ambient Edge Light for realism */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "40%",
          zIndex: 3,
          pointerEvents: "none",
          background: `radial-gradient(ellipse at 50% -20%, rgba(${hexToRgb(primaryColor)}, ${0.75 * glowIntensity}) 0%, transparent 80%)`,
          opacity: isHovered ? 0.95 : 0.75,
          transition: "opacity 0.4s ease",
        }}
      />

      {/* Layer 4: Inset Shadows to create that beautiful internal edge lighting */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 4,
          borderRadius: "58px",
          pointerEvents: "none",
          boxShadow: `
            inset 0 0 50px rgba(0, 0, 0, 0.9),
            inset 0 0 35px rgba(${hexToRgb(secondaryColor)}, ${0.8 * glowIntensity}),
            inset 0 25px 45px rgba(${hexToRgb(primaryColor)}, ${0.9 * glowIntensity}),
            inset 0 -25px 45px rgba(${hexToRgb(secondaryColor)}, ${0.6 * glowIntensity})
          `,
          transition: "all 0.4s ease",
        }}
      />

      {/* Layer 5: Dark center core for high contrast with the edges */}
      <div
        style={{
          position: "absolute",
          inset: "24px",
          zIndex: 5,
          borderRadius: "42px",
          pointerEvents: "none",
          backgroundColor: baseColor,
          opacity: 0.82,
          filter: "blur(18px)",
          boxShadow: "0 0 40px rgba(0, 0, 0, 0.95) inset",
          transform: isHovered ? "scale(0.98)" : "scale(1)",
          transition: "transform 0.4s ease",
        }}
      />

      {/* Layer 6: Subtle border beam effect (a rotating glow line visible at the border) */}
      {borderGlow && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 6,
            borderRadius: "60px",
            pointerEvents: "none",
            border: "1.5px solid transparent",
            background: `linear-gradient(to bottom right, rgba(${hexToRgb(primaryColor)}, 0.4), rgba(${hexToRgb(secondaryColor)}, 0.1), rgba(255,255,255,0.05), rgba(${hexToRgb(primaryColor)}, 0.3)) border-box`,
            WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "destination-out",
            maskComposite: "exclude",
            opacity: isHovered ? 1 : 0.6,
            transition: "opacity 0.4s ease",
          }}
        />
      )}

      {/* Layer 7: Text Content & Visual Label */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        <div 
          style={{
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "1px",
            textTransform: "uppercase",
            color: "rgba(255, 255, 255, 0.35)",
            transition: "color 0.3s ease",
          }}
          className="group-hover:text-white/60"
        >
          Preset Option
        </div>
        <div 
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: "rgba(255, 255, 255, 0.95)",
            fontFamily: "var(--font-sans), sans-serif",
            textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            transition: "transform 0.3s ease, color 0.3s ease",
          }}
          className="group-hover:translate-x-1 group-hover:text-white"
        >
          {label}
        </div>
      </div>
    </div>
  );
}
