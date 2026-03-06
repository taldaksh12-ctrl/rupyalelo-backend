"use client";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { MdArrowForward } from "react-icons/md";

const ACTIONS = [
  { text: "APPLY", link: "https://apply.rupyalelo.com/auth" },
  { text: "REPAY", link: "https://apply.rupyalelo.com/auth" },
];

function ActionButton({ text, link }) {
  return (
    <Link href={link} className="block outline-none" target="_blank" rel="noopener noreferrer">
      <button
        className="group relative flex flex-col justify-between items-start text-white transition-all duration-300 shadow-xl border border-white/20 overflow-hidden cursor-pointer w-[130px] h-[52px] p-2 md:w-[180px] md:h-[80px] md:p-4 hover:border-white/60 active:scale-95"
        style={{ background: "linear-gradient(135deg, #111111 0%, #000000 100%)" }}
      >
        {/* Hover shine */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 60%)" }}
        />
        {/* Arrow */}
        <div className="w-full flex justify-end">
          <div className="border border-white/40 rounded-full flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black w-4 h-4 md:w-7 md:h-7">
            <MdArrowForward className="text-[9px] md:text-base -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
          </div>
        </div>
        {/* Label */}
        <div className="w-full text-left">
          <span className="block font-normal tracking-tighter font-brok leading-[0.75] uppercase text-2xl md:text-4xl">
            {text}
          </span>
        </div>
      </button>
    </Link>
  );
}

export default function FloatingActionDrawer() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const [panelW, setPanelW] = useState(210);

  // Measure panel width after mount so translateX offset is pixel-perfect
  useEffect(() => {
    if (panelRef.current) setPanelW(panelRef.current.offsetWidth);
  }, []);

  return (
    <>
      <style>{`
        @keyframes tabPulse {
          0%, 100% { box-shadow: -4px 0 14px rgba(0,0,0,0.5); }
          50%       { box-shadow: -4px 0 26px rgba(0,0,0,0.75); }
        }
        .drawer-tab { animation: tabPulse 2.8s ease-in-out infinite; }
        .drawer-tab:hover { animation: none; }
      `}</style>

      {/*
        ── The whole assembly is ONE fixed container at right:0 ──
        Structure (left → right):  [TAB]  [PANEL]
        
        Closed: translateX(panelW)  → panel is off-screen, tab peeks out 32px
        Open:   translateX(0)       → everything visible, right edge flush with viewport
        
        The tab rides with the panel — exactly like a real physical drawer handle.
      */}
      <div
        className="fixed z-50 flex flex-row items-stretch"
        style={{
          top: "80%",
          right: 0,
          transform: open
            ? "translateY(-50%) translateX(0px)"
            : `translateY(-50%) translateX(${panelW}px)`,
          transition: "transform 0.42s cubic-bezier(0.34, 1.15, 0.64, 1)",
          willChange: "transform",
        }}
      >
        {/* ── TAB — left side, always the visible handle ── */}
        <button
          onClick={() => setOpen((o) => !o)}
          className="drawer-tab"
          aria-label={open ? "Close" : "Open actions"}
          style={{
            width: 32,
            flexShrink: 0,
            background: "linear-gradient(180deg, #1a1a1a 0%, #000000 100%)",
            border: "1px solid rgba(255,255,255,0.22)",
            borderRight: "none",
            borderRadius: "10px 0 0 10px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
            padding: "8px 0",
            transition: "background 0.25s",
            minHeight: 72,
          }}
        >
          {/* Chevron flips: ← when closed (inviting in), → when open (push away) */}
          <svg
            width="12" height="12" viewBox="0 0 14 14" fill="none"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.38s cubic-bezier(0.34,1.15,0.64,1)",
            }}
          >
            <path
              d="M9 2L4 7L9 12"
              stroke="white" strokeWidth="2.2"
              strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>

          {/* "ACTIONS" label fades out once open */}
          <span
            style={{
              fontSize: 7,
              fontWeight: 700,
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.55)",
              textTransform: "uppercase",
              writingMode: "vertical-rl",
              userSelect: "none",
              opacity: open ? 0 : 1,
              transition: "opacity 0.18s ease",
            }}
          >
            Actions
          </span>
        </button>

        {/* ── PANEL — right side, slides in behind the tab ── */}
        <div
          ref={panelRef}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            padding: "16px 14px",
            // background: "rgba(10,10,10,0.95)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderLeft: "none",
            boxShadow: "0 8px 40px rgba(0,0,0,0.35)",
          }}
        >
          {ACTIONS.map((a) => (
            <ActionButton key={a.text} text={a.text} link={a.link} />
          ))}
        </div>
      </div>
    </>
  );
}