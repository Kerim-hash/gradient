"use client";

import React, { useState } from "react";
import GradientBlock from "@/components/GradientBlock";
import ControlsPanel, { ControlState } from "@/components/ControlsPanel";

const PRESETS = {
  opt1: {
    label: "Stone_Opt.1",
    primaryColor: "#FF82C9",
    secondaryColor: "#5D1C89",
    baseColor: "#09090b",
    animationSpeed: 8,
    glowIntensity: 1,
    borderGlow: true,
    enableMouseTracking: true,
    animate: true,
  },
  opt2: {
    label: "Stone_Opt.2",
    primaryColor: "#cfdfe5",
    secondaryColor: "#536971",
    baseColor: "#08090a",
    animationSpeed: 10,
    glowIntensity: 0.9,
    borderGlow: true,
    enableMouseTracking: true,
    animate: true,
  },
  opt3: {
    label: "Custom_Opt.3",
    primaryColor: "#D6FC00",
    secondaryColor: "#00E5FF",
    baseColor: "#0a0712",
    animationSpeed: 5,
    glowIntensity: 1.1,
    borderGlow: true,
    enableMouseTracking: true,
    animate: true,
  },
};

export default function Home() {
  const [sandboxState, setSandboxState] = useState<ControlState>(PRESETS.opt1);
  const [activePreset, setActivePreset] = useState<"opt1" | "opt2" | "opt3">("opt1");

  const handleUpdateControl = (updates: Partial<ControlState>) => {
    setSandboxState((prev) => ({ ...prev, ...updates }));
    setActivePreset("opt3"); // Switched to custom since changes were made
  };

  const handleApplyPreset = (presetKey: "opt1" | "opt2" | "opt3") => {
    setSandboxState(PRESETS[presetKey]);
    setActivePreset(presetKey);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#0A0A0C",
        backgroundImage: "radial-gradient(circle at 50% 0%, #151124 0%, #0A0A0C 70%)",
        color: "white",
        padding: "40px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "48px",
        fontFamily: "var(--font-sans), system-ui, sans-serif",
      }}
    >
      {/* Decorative Blur Backgrounds */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "15%",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "radial-gradient(#5D1C89 0%, transparent 70%)",
          opacity: 0.15,
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "40%",
          right: "10%",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background: "radial-gradient(#FF82C9 0%, transparent 70%)",
          opacity: 0.12,
          filter: "blur(80px)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main Header Container */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: "12px",
          zIndex: 1,
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: 800,
            color: "#FF82C9",
            textTransform: "uppercase",
            letterSpacing: "3px",
            background: "rgba(255, 130, 201, 0.08)",
            padding: "8px 16px",
            borderRadius: "100px",
            border: "1px solid rgba(255, 130, 201, 0.2)",
          }}
        >
          Premium Web Engine
        </span>
        <h1
          style={{
            fontSize: "clamp(32px, 5vw, 48px)",
            fontWeight: 800,
            margin: "8px 0 0 0",
            letterSpacing: "-1.5px",
            lineHeight: 1.15,
            background: "linear-gradient(to right, #FFFFFF, #a291b5, #FF82C9)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Интерактивные Анимированные Блоки
        </h1>
        <p
          style={{
            fontSize: "clamp(14px, 2vw, 17px)",
            color: "rgba(255,255,255,0.5)",
            maxWidth: "600px",
            margin: "4px 0 0 0",
            lineHeight: 1.6,
          }}
        >
          Супер-плавный эффект двойного внутреннего градиента (Inner Glow) с органическим дрейфом и реакцией на движение курсора.
        </p>
      </div>

      {/* SECTION 1: Exact recreation of the 2 columns side-by-side */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#FF82C9" }} />
          <h2 style={{ fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "rgba(255,255,255,0.7)", margin: 0 }}>
            Шаблоны из макета
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
          }}
        >
          {/* Stone_Opt.1 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", fontWeight: 500, fontFamily: "monospace" }}>
              Stone_Opt.1 (#5D1C89 & #FF82C9)
            </div>
            <GradientBlock
              label="Stone_Opt.1"
              primaryColor={PRESETS.opt1.primaryColor}
              secondaryColor={PRESETS.opt1.secondaryColor}
              animationSpeed={PRESETS.opt1.animationSpeed}
              glowIntensity={PRESETS.opt1.glowIntensity}
              borderGlow={PRESETS.opt1.borderGlow}
              enableMouseTracking={PRESETS.opt1.enableMouseTracking}
              animate={PRESETS.opt1.animate}
              height={320}
            />
          </div>

          {/* Stone_Opt.2 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", fontWeight: 500, fontFamily: "monospace" }}>
              Stone_Opt.2 (Silver & Slate)
            </div>
            <GradientBlock
              label="Stone_Opt.2"
              primaryColor={PRESETS.opt2.primaryColor}
              secondaryColor={PRESETS.opt2.secondaryColor}
              animationSpeed={PRESETS.opt2.animationSpeed}
              glowIntensity={PRESETS.opt2.glowIntensity}
              borderGlow={PRESETS.opt2.borderGlow}
              enableMouseTracking={PRESETS.opt2.enableMouseTracking}
              animate={PRESETS.opt2.animate}
              height={320}
            />
          </div>
        </div>
      </div>

      {/* SECTION 2: Dynamic Laboratory (Interactive sandbox) */}
      <div
        style={{
          maxWidth: "1200px",
          width: "100%",
          zIndex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          marginTop: "20px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#D6FC00" }} />
          <h2 style={{ fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "rgba(255,255,255,0.7)", margin: 0 }}>
            Интерактивная Лаборатория
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px",
          }}
          className="lg:grid-cols-[1.2fr_0.8fr]"
        >
          {/* Dynamic Render block on the left */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              justifyContent: "center",
              backgroundColor: "rgba(10, 10, 12, 0.4)",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: "32px",
              padding: "32px",
              minHeight: "400px",
            }}
          >
            <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
              Текущий кастомный рендеринг:
            </div>
            <div style={{ maxWidth: "480px", width: "100%", margin: "0 auto" }}>
              <GradientBlock
                label={sandboxState.label}
                primaryColor={sandboxState.primaryColor}
                secondaryColor={sandboxState.secondaryColor}
                baseColor={sandboxState.baseColor}
                animationSpeed={sandboxState.animationSpeed}
                glowIntensity={sandboxState.glowIntensity}
                borderGlow={sandboxState.borderGlow}
                enableMouseTracking={sandboxState.enableMouseTracking}
                animate={sandboxState.animate}
                height={320}
              />
            </div>
            <div style={{ textAlign: "center", fontSize: "11px", color: "rgba(255,255,255,0.3)", marginTop: "12px" }}>
              * Наведите курсор на блок, чтобы увидеть интерактивный сдвиг свечения
            </div>
          </div>

          {/* Controls Panel on the right */}
          <ControlsPanel
            state={sandboxState}
            onChange={handleUpdateControl}
            onApplyPreset={handleApplyPreset}
            activePreset={activePreset}
          />
        </div>
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: "60px",
          fontSize: "12px",
          color: "rgba(255, 255, 255, 0.25)",
          textAlign: "center",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          paddingTop: "24px",
          width: "100%",
          maxWidth: "1200px",
          zIndex: 1,
        }}
      >
        Antigravity Gradient Design Engine • Next.js + CSS Layers • 2026
      </footer>

      {/* Local custom grid stylesheet injection since we don't need heavy tailwind grid rules */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (min-width: 1024px) {
          .lg\\:grid-cols-\\[1\\.2fr_0\\.8fr\\] {
            grid-template-columns: 1.2fr 0.8fr !important;
          }
        }
      `}} />
    </main>
  );
}
