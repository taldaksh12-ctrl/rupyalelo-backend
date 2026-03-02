"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/* ─────────────────────────────────────────────
   OfficeLocation — replaces the iframe map with
   a GSAP-powered, mouse-reactive location section
   Brand: #2563EB blue, white text, font-brok display
───────────────────────────────────────────────*/

const OFFICES = [
  {
    id: "registered",
    label: "Registered Office",
    city: "Delhi",
    address: "276, First Floor, Gagan Vihar,\nShahdara, Delhi – 110051",
    email: "headoffice@rupyalelo.com",
    phone: "18003092745",
    coords: { lat: "28.6717° N", lng: "77.2785° E" },
    mapUrl:
      "https://maps.google.com/?q=276+Gagan+Vihar+Shahdara+Delhi+110051",
  },
  {
    id: "corporate",
    label: "Corporate Office",
    city: "Noida",
    address: "F 40, Phase 1, Sector 6,\nNoida, Uttar Pradesh – 201301",
    email: "office@rupyalelo.com",
    phone: "18003092745",
    coords: { lat: "28.5921° N", lng: "77.3174° E" },
    mapUrl:
      "https://maps.google.com/?q=F40+Phase+1+Sector+6+Noida+Uttar+Pradesh+201301",
  },
];

/* Small animated SVG map pin */
function MapPin({ active }) {
  return (
    <svg
      width="28"
      height="38"
      viewBox="0 0 28 38"
      fill="none"
      style={{
        filter: active
          ? "drop-shadow(0 0 10px rgba(255,255,255,0.8))"
          : "drop-shadow(0 2px 4px rgba(0,0,0,0.3))",
        transition: "filter 0.3s ease",
      }}
    >
      <path
        d="M14 0C6.268 0 0 6.268 0 14C0 24.5 14 38 14 38C14 38 28 24.5 28 14C28 6.268 21.732 0 14 0Z"
        fill={active ? "#ffffff" : "rgba(255,255,255,0.5)"}
      />
      <circle cx="14" cy="14" r="6" fill={active ? "#2563EB" : "rgba(37,99,235,0.6)"} />
    </svg>
  );
}

export default function OfficeLocation() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef([]);
  const orbRef = useRef(null);
  const gridRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);

  const [activeOffice, setActiveOffice] = useState(0);
  const [pinBounce, setPinBounce] = useState(false);
  const [gsapLoaded, setGsapLoaded] = useState(false);
  const [revealed, setRevealed] = useState(false);

  /* ── Load GSAP from CDN ── */
  useEffect(() => {
    const existing = document.getElementById("gsap-cdn");
    if (existing) { setGsapLoaded(true); return; }
    const script = document.createElement("script");
    script.id = "gsap-cdn";
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    script.onload = () => setGsapLoaded(true);
    document.head.appendChild(script);
  }, []);

  /* ── GSAP entrance animations ── */
  useEffect(() => {
    if (!gsapLoaded || !window.gsap) return;
    const gsap = window.gsap;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !revealed) {
          setRevealed(true);

          // Title word-by-word reveal
          if (titleRef.current) {
            const words = titleRef.current.querySelectorAll(".word");
            gsap.fromTo(
              words,
              { y: 80, opacity: 0, rotateX: -40 },
              {
                y: 0, opacity: 1, rotateX: 0,
                duration: 0.8, stagger: 0.12,
                ease: "power3.out",
              }
            );
          }

          // Cards slide up
          cardsRef.current.forEach((card, i) => {
            if (!card) return;
            gsap.fromTo(
              card,
              { y: 60, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.7, delay: 0.4 + i * 0.15, ease: "power2.out" }
            );
          });
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [gsapLoaded]);

  /* ── Mouse-tracking orb ── */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onMove = (e) => {
      const rect = section.getBoundingClientRect();
      mousePos.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    section.addEventListener("mousemove", onMove);

    const tick = () => {
      if (orbRef.current) {
        const { x, y } = mousePos.current;
        orbRef.current.style.transform = `translate(${x - 300}px, ${y - 300}px)`;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      section.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* ── Card tilt on mouse move ── */
  const handleCardMouseMove = (e, idx) => {
    const card = cardsRef.current[idx];
    if (!card || !window.gsap) return;
    const rect = card.getBoundingClientRect();
    const cx = (e.clientX - rect.left) / rect.width - 0.5;
    const cy = (e.clientY - rect.top) / rect.height - 0.5;
    window.gsap.to(card, {
      rotateY: cx * 12,
      rotateX: -cy * 10,
      duration: 0.4,
      ease: "power1.out",
      transformPerspective: 800,
    });
  };

  const handleCardMouseLeave = (idx) => {
    const card = cardsRef.current[idx];
    if (!card || !window.gsap) return;
    window.gsap.to(card, {
      rotateY: 0, rotateX: 0,
      duration: 0.6, ease: "elastic.out(1, 0.6)",
    });
  };

  /* ── Pin bounce on office switch ── */
  const switchOffice = (idx) => {
    if (idx === activeOffice) return;
    setActiveOffice(idx);
    setPinBounce(true);
    setTimeout(() => setPinBounce(false), 700);

    if (window.gsap) {
      const card = cardsRef.current[idx];
      if (card) {
        window.gsap.fromTo(
          card,
          { scale: 0.96 },
          { scale: 1, duration: 0.5, ease: "back.out(2)" }
        );
      }
    }
  };

  const office = OFFICES[activeOffice];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#2563EB] overflow-hidden py-20 select-none"
      style={{ perspective: "1200px" }}
    >
      <style>{`
        @keyframes pinBounce {
          0%   { transform: translateY(0); }
          25%  { transform: translateY(-14px); }
          55%  { transform: translateY(4px); }
          75%  { transform: translateY(-6px); }
          100% { transform: translateY(0); }
        }
        @keyframes ringPulse {
          0%   { transform: translate(-50%,-50%) scale(0.4); opacity: 0.7; }
          100% { transform: translate(-50%,-50%) scale(2.6); opacity: 0; }
        }
        @keyframes gridFloat {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-10px); }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.12; }
          50%       { opacity: 0.22; }
        }
        .loc-card { will-change: transform; }
        .office-tab { transition: background 0.25s, color 0.25s, border-color 0.25s; }
        .office-tab:hover { background: rgba(255,255,255,0.15) !important; }
        .dir-btn { transition: all 0.3s cubic-bezier(0.34,1.56,0.64,1); }
        .dir-btn:hover { transform: scale(1.06) translateY(-2px); background: #ffffff !important; color: #2563EB !important; }
        .contact-link { transition: color 0.2s, letter-spacing 0.2s; }
        .contact-link:hover { color: #ffffff !important; letter-spacing: 0.5px; }
      `}</style>

      {/* ── Mouse-following glow orb ── */}
      <div
        ref={orbRef}
        style={{
          position: "absolute",
          top: 0, left: 0,
          width: 600, height: 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          pointerEvents: "none",
          zIndex: 0,
          transition: "transform 0.12s linear",
          animation: "glowPulse 4s ease-in-out infinite",
        }}
      />

      {/* ── Subtle dot grid ── */}
      <div
        ref={gridRef}
        style={{
          position: "absolute", inset: 0,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          pointerEvents: "none", zIndex: 0,
          animation: "gridFloat 8s ease-in-out infinite",
        }}
      />

      {/* ── Diagonal accent lines ── */}
      <svg
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, opacity: 0.07 }}
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="0.5" />
        <line x1="50%" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="0.4" />
        <line x1="50%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="0.4" />
      </svg>

      <div className="container mx-auto px-4 max-w-6xl relative" style={{ zIndex: 1 }}>

        {/* ── Eyebrow ── */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div style={{ width: 48, height: 1, background: "rgba(255,255,255,0.4)" }} />
          <span style={{ fontFamily: "inherit", fontSize: 11, letterSpacing: "3px", color: "rgba(255,255,255,0.6)", textTransform: "uppercase" }}>
            Our Offices
          </span>
          <div style={{ width: 48, height: 1, background: "rgba(255,255,255,0.4)" }} />
        </div>

        {/* ── Main title with word reveal ── */}
        <h1
          ref={titleRef}
          className="font-brok text-center mb-12"
          style={{
            fontSize: "clamp(52px, 9vw, 110px)",
            color: "#ffffff",
            lineHeight: 0.92,
            letterSpacing: "-1px",
            perspective: "600px",
            transformStyle: "preserve-3d",
          }}
        >
          {["FIND", "US", "NEAR", "YOU !"].map((w, i) => (
            <span
              key={i}
              className="word"
              style={{
                display: "inline-block",
                marginRight: i < 3 ? "0.22em" : 0,
                opacity: 0,
              }}
            >
              {w}
            </span>
          ))}
        </h1>

        {/* ── Office toggle tabs ── */}
        <div className="flex justify-center gap-3 mb-10">
          {OFFICES.map((o, i) => (
            <button
              key={o.id}
              onClick={() => switchOffice(i)}
              className="office-tab font-brok"
              style={{
                padding: "10px 28px",
                borderRadius: 999,
                border: `1.5px solid ${activeOffice === i ? "#ffffff" : "rgba(255,255,255,0.3)"}`,
                background: activeOffice === i ? "rgba(255,255,255,0.18)" : "transparent",
                color: activeOffice === i ? "#ffffff" : "rgba(255,255,255,0.55)",
                fontSize: 13,
                letterSpacing: "2px",
                textTransform: "uppercase",
                cursor: "pointer",
              }}
            >
              {o.city}
            </button>
          ))}
        </div>

        {/* ── Cards grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* LEFT — Animated pin card with map background */}
          <div
            ref={(el) => (cardsRef.current[0] = el)}
            className="loc-card"
            onMouseMove={(e) => handleCardMouseMove(e, 0)}
            onMouseLeave={() => handleCardMouseLeave(0)}
            style={{
              position: "relative",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 20,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 380,
              transformStyle: "preserve-3d",
              opacity: 0,
            }}
          >
            {/* ── SVG Map Background ── */}
            <svg
              viewBox="0 0 400 340"
              preserveAspectRatio="xMidYMid slice"
              style={{
                position: "absolute", inset: 0,
                width: "100%", height: "100%",
                pointerEvents: "none",
              }}
            >
              <defs>
                {/* Card background gradient */}
                <linearGradient id="cardBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1d4ed8" stopOpacity="1" />
                  <stop offset="100%" stopColor="#1e3a8a" stopOpacity="1" />
                </linearGradient>
                {/* Route dash animation */}
                <style>{`
                  @keyframes routeDash {
                    from { stroke-dashoffset: 300; }
                    to   { stroke-dashoffset: 0; }
                  }
                  @keyframes routeGlow {
                    0%, 100% { opacity: 0.7; }
                    50%       { opacity: 1; }
                  }
                  @keyframes carMove {
                    0%   { offset-distance: 0%; }
                    100% { offset-distance: 100%; }
                  }
                  .route-path {
                    stroke-dasharray: 8 5;
                    animation: routeDash 3s linear infinite;
                  }
                  .route-glow {
                    animation: routeGlow 2s ease-in-out infinite;
                  }
                `}</style>
                <filter id="streetGlow">
                  <feGaussianBlur stdDeviation="1.5" result="blur" />
                  <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
                <filter id="buildingBlur">
                  <feGaussianBlur stdDeviation="0.4" />
                </filter>
                <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.25)" />
                  <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                </radialGradient>
              </defs>

              {/* Base fill */}
              <rect width="400" height="340" fill="url(#cardBg)" />

              {/* ── City blocks / building footprints ── */}
              {/* Top-left cluster */}
              <rect x="20" y="18" width="52" height="34" rx="3" fill="rgba(255,255,255,0.05)" />
              <rect x="24" y="22" width="22" height="14" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="50" y="22" width="18" height="14" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="24" y="39" width="44" height="10" rx="2" fill="rgba(255,255,255,0.05)" />

              <rect x="20" y="60" width="52" height="28" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="24" y="63" width="20" height="10" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="48" y="63" width="20" height="10" rx="2" fill="rgba(255,255,255,0.05)" />

              {/* Top-right cluster */}
              <rect x="300" y="15" width="80" height="42" rx="3" fill="rgba(255,255,255,0.05)" />
              <rect x="304" y="19" width="34" height="16" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="342" y="19" width="34" height="16" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="304" y="38" width="72" height="14" rx="2" fill="rgba(255,255,255,0.05)" />

              <rect x="310" y="66" width="60" height="24" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="314" y="69" width="24" height="12" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="342" y="69" width="24" height="12" rx="2" fill="rgba(255,255,255,0.05)" />

              {/* Bottom-left cluster */}
              <rect x="15" y="240" width="70" height="50" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="19" y="244" width="28" height="18" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="51" y="244" width="30" height="18" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="19" y="266" width="62" height="20" rx="2" fill="rgba(255,255,255,0.05)" />

              <rect x="20" y="298" width="55" height="30" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="24" y="302" width="22" height="14" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="50" y="302" width="21" height="14" rx="2" fill="rgba(255,255,255,0.05)" />

              {/* Bottom-right cluster */}
              <rect x="305" y="245" width="75" height="45" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="309" y="249" width="30" height="16" rx="2" fill="rgba(255,255,255,0.07)" />
              <rect x="343" y="249" width="33" height="16" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="309" y="269" width="66" height="17" rx="2" fill="rgba(255,255,255,0.05)" />

              <rect x="308" y="298" width="72" height="32" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="312" y="302" width="28" height="14" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="344" y="302" width="32" height="14" rx="2" fill="rgba(255,255,255,0.05)" />

              {/* Mid-left strip */}
              <rect x="18" y="135" width="56" height="60" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="22" y="139" width="22" height="20" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="48" y="139" width="22" height="20" rx="2" fill="rgba(255,255,255,0.05)" />
              <rect x="22" y="163" width="48" height="28" rx="2" fill="rgba(255,255,255,0.04)" />

              {/* Mid-right strip */}
              <rect x="325" y="138" width="58" height="58" rx="3" fill="rgba(255,255,255,0.04)" />
              <rect x="329" y="142" width="22" height="20" rx="2" fill="rgba(255,255,255,0.06)" />
              <rect x="355" y="142" width="24" height="20" rx="2" fill="rgba(255,255,255,0.05)" />
              <rect x="329" y="166" width="50" height="26" rx="2" fill="rgba(255,255,255,0.04)" />

              {/* ── Main road grid ── */}
              {/* Horizontal major roads */}
              <rect x="0" y="98" width="400" height="10" rx="0" fill="rgba(255,255,255,0.1)" />
              <rect x="0" y="225" width="400" height="10" rx="0" fill="rgba(255,255,255,0.1)" />
              {/* Horizontal minor roads */}
              <rect x="0" y="56" width="90" height="5" fill="rgba(255,255,255,0.06)" />
              <rect x="310" y="56" width="90" height="5" fill="rgba(255,255,255,0.06)" />
              <rect x="0" y="270" width="90" height="5" fill="rgba(255,255,255,0.06)" />
              <rect x="310" y="270" width="90" height="5" fill="rgba(255,255,255,0.06)" />

              {/* Vertical major roads */}
              <rect x="92" y="0" width="10" height="340" rx="0" fill="rgba(255,255,255,0.1)" />
              <rect x="298" y="0" width="10" height="340" rx="0" fill="rgba(255,255,255,0.1)" />
              {/* Vertical minor roads */}
              <rect x="170" y="0" width="5" height="92" fill="rgba(255,255,255,0.06)" />
              <rect x="220" y="0" width="5" height="92" fill="rgba(255,255,255,0.06)" />
              <rect x="170" y="110" width="5" height="108" fill="rgba(255,255,255,0.06)" />
              <rect x="220" y="110" width="5" height="108" fill="rgba(255,255,255,0.06)" />
              <rect x="170" y="238" width="5" height="102" fill="rgba(255,255,255,0.06)" />
              <rect x="220" y="238" width="5" height="102" fill="rgba(255,255,255,0.06)" />

              {/* Road center dashes (white dashes on major roads) */}
              {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(i => (
                <rect key={`hd-${i}`} x={i * 22} y="102.5" width="12" height="2" rx="1" fill="rgba(255,255,255,0.18)" />
              ))}
              {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19].map(i => (
                <rect key={`hd2-${i}`} x={i * 22} y="229.5" width="12" height="2" rx="1" fill="rgba(255,255,255,0.18)" />
              ))}
              {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => (
                <rect key={`vd-${i}`} x="96.5" y={i * 22} width="2" height="12" rx="1" fill="rgba(255,255,255,0.18)" />
              ))}
              {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16].map(i => (
                <rect key={`vd2-${i}`} x="302.5" y={i * 22} width="2" height="12" rx="1" fill="rgba(255,255,255,0.18)" />
              ))}

              {/* ── Highlighted route path (animated) ── */}
              {/* Route: from bottom-left corner → along road → to center pin */}
              <path
                d="M 20 300 L 20 230 L 97 230 L 97 170 L 200 170"
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                className="route-path route-glow"
                d="M 20 300 L 20 230 L 97 230 L 97 170 L 200 170"
                fill="none"
                stroke="rgba(255,255,255,0.85)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="8 5"
                filter="url(#streetGlow)"
              />

              {/* Route start dot */}
              <circle cx="20" cy="300" r="5" fill="rgba(255,255,255,0.5)" />
              <circle cx="20" cy="300" r="3" fill="white" />

              {/* Intersection dots (road nodes) */}
              {[
                [97, 103], [97, 230], [303, 103], [303, 230],
                [97, 170], [200, 103], [200, 230],
              ].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="3.5" fill="rgba(255,255,255,0.2)" />
              ))}

              {/* ── Central pin glow halo ── */}
              <circle cx="200" cy="170" r="55" fill="url(#pinGlow)" />
            </svg>

            {/* ── Pin with rings (sits above SVG) ── */}
            <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, padding: "36px 36px 32px" }}>
              <div style={{ position: "relative", width: 80, height: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: "50%", top: "60%",
                      width: 70, height: 70,
                      borderRadius: "50%",
                      border: "1.5px solid rgba(255,255,255,0.4)",
                      animation: `ringPulse 2.4s ${i * 0.8}s ease-out infinite`,
                    }}
                  />
                ))}
                <div style={{
                  position: "absolute", bottom: 4, left: "50%",
                  transform: "translateX(-50%)",
                  width: 30, height: 8, borderRadius: "50%",
                  background: "rgba(0,0,0,0.35)", filter: "blur(5px)",
                }} />
                <div style={{ animation: pinBounce ? "pinBounce 0.7s ease-out" : "none", position: "relative", zIndex: 2 }}>
                  <MapPin active />
                </div>
              </div>

              {/* Coords */}
              <div style={{ textAlign: "center" }}>
                <p className="font-brok" style={{ fontSize: 22, color: "#fff", marginBottom: 6, letterSpacing: "1px" }}>
                  {office.city}
                </p>
                <p style={{ fontFamily: "monospace", fontSize: 12, color: "rgba(255,255,255,0.5)", letterSpacing: "1.5px" }}>
                  {office.coords.lat} &nbsp;·&nbsp; {office.coords.lng}
                </p>
              </div>

              {/* Get Directions CTA */}
              <Link
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dir-btn"
                style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  padding: "13px 32px",
                  borderRadius: 999,
                  border: "1.5px solid rgba(255,255,255,0.7)",
                  color: "#ffffff",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(8px)",
                }}
              >
                Get Directions
                <span style={{ fontSize: 16, fontWeight: 300 }}>↗</span>
              </Link>
            </div>
          </div>

          {/* RIGHT — Office details card */}
          <div
            ref={(el) => (cardsRef.current[1] = el)}
            className="loc-card"
            onMouseMove={(e) => handleCardMouseMove(e, 1)}
            onMouseLeave={() => handleCardMouseLeave(1)}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: 20,
              padding: "40px 36px",
              backdropFilter: "blur(12px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              transformStyle: "preserve-3d",
              opacity: 0,
            }}
          >
            {/* Label */}
            <div style={{ marginBottom: 24 }}>
              <span style={{
                fontFamily: "inherit", fontSize: 11, letterSpacing: "3px",
                color: "rgba(255,255,255,0.45)", textTransform: "uppercase",
              }}>
                {office.label}
              </span>
            </div>

            {/* Address */}
            <div style={{ flex: 1 }}>
              <p
                className="font-brok"
                style={{
                  fontSize: "clamp(28px, 3vw, 38px)",
                  color: "#ffffff",
                  lineHeight: 1.25,
                  marginBottom: 20,
                  whiteSpace: "pre-line",
                }}
              >
                {office.address}
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)", margin: "20px 0" }} />

            {/* Contact details */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "✉", label: "Email", val: office.email, href: `mailto:${office.email}` },
                { icon: "☎", label: "Toll Free", val: office.phone, href: `tel:${office.phone}` },
              ].map((row) => (
                <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <span style={{ fontSize: 14, opacity: 0.5 }}>{row.icon}</span>
                    <span style={{ fontSize: 11, letterSpacing: "2px", color: "rgba(255,255,255,0.4)", textTransform: "uppercase" }}>
                      {row.label}
                    </span>
                  </div>
                  <Link
                    href={row.href}
                    className="contact-link"
                    style={{ fontSize: 14, color: "rgba(255,255,255,0.8)", textDecoration: "none", fontWeight: 500 }}
                  >
                    {row.val}
                  </Link>
                </div>
              ))}
            </div>

            {/* Bottom accent */}
            <div style={{
              marginTop: 28,
              padding: "14px 18px",
              borderRadius: 12,
              background: "rgba(255,255,255,0.06)",
              border: "1px dashed rgba(255,255,255,0.15)",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🕐</span>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.55)" }}>
                Mon – Fri &nbsp;·&nbsp; 9:00 AM – 6:00 PM IST
              </span>
            </div>
          </div>
        </div>

        {/* ── Bottom note ── */}
        <p
          style={{
            textAlign: "center",
            marginTop: 36,
            fontSize: 14,
            color: "rgba(255,255,255,0.35)",
            fontStyle: "italic",
            letterSpacing: "0.5px",
          }}
        >
          Walk in, call us, or drop a message — we're always around.
        </p>
      </div>
    </section>
  );
}