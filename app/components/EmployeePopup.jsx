"use client";
import { useEffect, useRef, useCallback, useState } from "react";
import { createPortal } from "react-dom";

/* ─────────────────────────────────────────────────────────
   EmployeePopup
   
   Usage:
     <EmployeePopup employee={employeeObject} onClose={() => setOpen(false)} />
   
   employee shape:
   {
     name: "Dr. Ajeet Srivastav",
     title: "Head of Marketing",
     tagline: "AI-Driven Growth & Revenue Leader",
     photo: "/team/ajeet.jpg",        // any img src
     accentColor: "#2563EB",          // optional per-person accent
     sections: [
       { label: "Profile",     content: "Long text..." },
       { label: "Education",   items: ["MBA", "DBA"] },
       { label: "Expertise",   items: ["Revenue Architecture", ...] },
     ]
   }
───────────────────────────────────────────────────────── */

export default function EmployeePopup({ employee, onClose }) {
  const overlayRef   = useRef(null);
  const cardRef      = useRef(null);
  const photoRef     = useRef(null);
  const contentRef   = useRef(null);
  const closingRef   = useRef(false);
  const gsapRef      = useRef(null);
  const [activeTab, setActiveTab]   = useState(0);
  const [gsapReady, setGsapReady]   = useState(false);
  const [imgTilt, setImgTilt]       = useState({ x: 0, y: 0 });

  const accent = employee?.accentColor ?? "#2563EB";

  /* ── Load GSAP ── */
  useEffect(() => {
    const existing = document.getElementById("gsap-cdn-popup");
    if (existing && window.gsap) { gsapRef.current = window.gsap; setGsapReady(true); return; }
    if (existing) { existing.onload = () => { gsapRef.current = window.gsap; setGsapReady(true); }; return; }
    const s = document.createElement("script");
    s.id = "gsap-cdn-popup";
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js";
    s.onload = () => { gsapRef.current = window.gsap; setGsapReady(true); };
    document.head.appendChild(s);
  }, []);

  /* ── Entrance animation ── */
  useEffect(() => {
    if (!gsapReady || !employee) return;
    const gsap = gsapRef.current;

    // Lock scroll — compensate for scrollbar width to prevent layout shift
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    document.body.style.paddingRight = scrollbarWidth + "px";
    document.documentElement.style.overflow = "hidden";
    setActiveTab(0);

    // Overlay fade
    gsap.fromTo(overlayRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.35, ease: "power2.out" }
    );
    // Card slide up
    gsap.fromTo(cardRef.current,
      { y: 60, opacity: 0, scale: 0.97 },
      { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power3.out", delay: 0.05 }
    );
    // Stagger inner elements
    const targets = cardRef.current?.querySelectorAll(".anim-item");
    if (targets?.length) {
      gsap.fromTo(targets,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.07, ease: "power2.out", delay: 0.2 }
      );
    }

    // Cleanup — restore scroll on unmount
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      document.documentElement.style.overflow = "";
    };
  }, [gsapReady, employee]);

  /* ── Close with animation ── */
  const handleClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    const gsap = gsapRef.current;
    if (gsap && cardRef.current && overlayRef.current) {
      gsap.to(cardRef.current,   { y: 40, opacity: 0, scale: 0.97, duration: 0.3, ease: "power2.in" });
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.35, delay: 0.1, ease: "power2.in",
        onComplete: () => { document.body.style.overflow = ""; document.body.style.paddingRight = ""; document.documentElement.style.overflow = ""; closingRef.current = false; onClose(); }
      });
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
      document.documentElement.style.overflow = "";
      closingRef.current = false;
      onClose();
    }
  }, [onClose]);

  /* ── Tab switch animation ── */
  const switchTab = (idx) => {
    if (idx === activeTab) return;
    const gsap = gsapRef.current;
    if (gsap && contentRef.current) {
      gsap.to(contentRef.current, { opacity: 0, y: 10, duration: 0.15, ease: "power1.in",
        onComplete: () => {
          setActiveTab(idx);
          gsap.fromTo(contentRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }
          );
        }
      });
    } else {
      setActiveTab(idx);
    }
  };

  /* ── Photo tilt on mouse move ── */
  const handlePhotoMove = (e) => {
    const rect = photoRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 10;
    setImgTilt({ x, y });
  };
  const resetTilt = () => setImgTilt({ x: 0, y: 0 });

  /* ── Keyboard close ── */
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") handleClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleClose]);

  if (!employee) return null;
  const sections = employee.sections ?? [];

  return createPortal(
    <>
      <style>{`
        /* Overlay fills viewport exactly */
        .ep-overlay { position:fixed; inset:0; z-index:1000; display:flex; align-items:center; justify-content:center; padding:20px; background:rgba(0,0,0,0.72); backdrop-filter:blur(6px); }

        /* Card: explicit height — this is the scroll container root */
        .ep-card { position:relative; display:flex; flex-direction:row; width:100%; max-width:900px; height:85vh; background:#fff; border-radius:20px; overflow:hidden; box-shadow:0 32px 80px rgba(0,0,0,0.35); }

        /* Photo: fills card height fully, never moves */
        .ep-photo-col { position:relative; width:280px; flex-shrink:0; overflow:hidden; background:#f0f4ff; }
        .ep-photo-inner { width:100%; height:100%; transition:transform 0.25s ease; }
        .ep-photo-img { width:100%; height:100%; object-fit:cover; object-position:center 20%; display:block; }
        .ep-photo-overlay { position:absolute; inset:0; background:linear-gradient(to top, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.15) 55%, transparent 100%); pointer-events:none; }
        .ep-photo-badge { position:absolute; bottom:20px; left:16px; right:16px; }

        /* Right col: flex column, overflow hidden so only .ep-body scrolls */
        .ep-right { display:flex; flex-direction:column; flex:1; min-width:0; overflow:hidden; }
        .ep-header { padding:28px 28px 0; flex-shrink:0; }
        .ep-tabs { display:flex; gap:6px; padding:14px 28px 0; flex-shrink:0; flex-wrap:wrap; }
        .ep-tab { padding:7px 16px; border-radius:100px; font-size:12px; font-weight:600; letter-spacing:1.5px; text-transform:uppercase; cursor:pointer; border:1.5px solid transparent; transition:all 0.22s ease; white-space:nowrap; }
        .ep-tab.active { color:#fff; border-color:transparent; }
        .ep-tab.inactive { color:#888; background:transparent; border-color:#e5e7eb; }
        .ep-tab.inactive:hover { border-color:#aaa; color:#333; }

        /* Body: the ONE element that scrolls */
        .ep-body { flex:1; min-height:0; overflow-y:auto; padding:20px 28px 28px; scrollbar-width:thin; scrollbar-color:rgba(0,0,0,0.15) transparent; }
        .ep-body::-webkit-scrollbar { width:4px; }
        .ep-body::-webkit-scrollbar-thumb { background:rgba(0,0,0,0.15); border-radius:4px; }

        .ep-close { position:absolute; top:14px; right:14px; width:34px; height:34px; border-radius:50%; border:none; cursor:pointer; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,0.07); transition:background 0.2s, transform 0.2s; z-index:10; }
        .ep-close:hover { background:rgba(0,0,0,0.14); transform:rotate(90deg); }
        .ep-section-text { font-size:14.5px; line-height:1.8; color:#374151; white-space:pre-wrap; }
        .ep-items { display:flex; flex-direction:column; gap:8px; }
        .ep-item { display:flex; align-items:flex-start; gap:10px; font-size:14px; color:#374151; line-height:1.5; }
        .ep-bullet { flex-shrink:0; width:6px; height:6px; border-radius:50%; margin-top:7px; }
        .ep-divider { height:1px; background:linear-gradient(90deg,transparent,#e5e7eb,transparent); margin:16px 0; }

        /* ── Mobile: bottom sheet ── */
        @media (max-width: 640px) {
          /* Centered, with breathing room on all sides */
          .ep-overlay { padding:16px; align-items:center; }
          /* Card: centered, taller photo, constrained height */
          .ep-card { flex-direction:column; max-width:100%; width:100%; height:80vh; border-radius:20px; }
          /* Photo: taller strip so faces show properly */
          .ep-photo-col { width:100%; height:300px; flex-shrink:0; }
          .ep-photo-img { object-position:center 20%; }
          .ep-photo-badge { bottom:14px; }
          /* Right: scrollable remainder */
          .ep-right { flex:1; min-height:0; overflow:hidden; }
          .ep-header { padding:18px 18px 0; }
          .ep-tabs { padding:10px  0px;
            display:flex;
            gap:4px;
            justify-content:center;}
          .ep-body { padding:14px 18px 22px; }
        }

        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .ep-name-shimmer {
          background: linear-gradient(90deg, #111 0%, #555 40%, #111 60%, #111 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 5s linear infinite;
        }
      `}</style>

      {/* Overlay */}
      <div ref={overlayRef} className="ep-overlay" onClick={(e) => { if (e.target === overlayRef.current) handleClose(); }}>

        {/* Card */}
        <div ref={cardRef} className="ep-card" role="dialog" aria-modal="true" aria-label={`${employee.name} profile`}>

          {/* ── Photo column ── */}
          <div
            ref={photoRef}
            className="ep-photo-col"
            onMouseMove={handlePhotoMove}
            onMouseLeave={resetTilt}
            style={{ cursor: "default" }}
          >
            <div
              className="ep-photo-inner"
              style={{ transform: `rotateY(${imgTilt.x}deg) rotateX(${-imgTilt.y}deg)` }}
            >
              {employee.photo ? (
                <img className="ep-photo-img" src={employee.photo} alt={employee.name} />
              ) : (
                /* Placeholder when no photo provided */
                <div style={{
                  width:"100%", height:"100%", minHeight:320,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  background:`linear-gradient(135deg, ${accent}22, ${accent}44)`,
                  fontSize:72, color: accent, opacity:0.5,
                }}>
                  {employee.name?.charAt(0) ?? "?"}
                </div>
              )}
            </div>
            <div className="ep-photo-overlay" />

            {/* Badge over photo */}
            <div className="ep-photo-badge anim-item">
              <div style={{
                display:"inline-block",
                padding:"5px 12px",
                background: accent,
                borderRadius:100,
                fontSize:11,
                fontWeight:700,
                letterSpacing:"2px",
                textTransform:"uppercase",
                color:"#fff",
                marginBottom:8,
              }}>
                {employee.department ?? employee.title?.split(" ").slice(-2).join(" ")}
              </div>
              <p style={{
                fontSize:13, color:"rgba(255,255,255,0.7)", lineHeight:1.4,
                margin:0, display:"-webkit-box", WebkitLineClamp:2,
                WebkitBoxOrient:"vertical", overflow:"hidden",
              }}>
                {employee.tagline}
              </p>
            </div>
          </div>

          {/* ── Right column ── */}
          <div className="ep-right">

            {/* Header */}
            <div className="ep-header">
              <div className="anim-item" style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", gap:12 }}>
                <div style={{ flex:1 }}>
                  <h2 className="ep-name-shimmer font-brok" style={{
                    fontSize:"clamp(22px,3.5vw,32px)",
                    fontWeight:700, lineHeight:1.1,
                    margin:"0 0 6px", letterSpacing:"-0.5px",
                  }}>
                    {employee.name}
                  </h2>
                  <p style={{
                    fontSize:13, fontWeight:600, letterSpacing:"2px",
                    textTransform:"uppercase", color: accent, margin:"0 0 4px",
                  }}>
                    {employee.title}
                  </p>
                  {employee.company && (
                    <p style={{ fontSize:12, color:"#9ca3af", margin:0, letterSpacing:"0.5px" }}>
                      {employee.company}
                    </p>
                  )}
                </div>
              </div>

              {/* Accent line */}
              <div className="anim-item" style={{
                marginTop:16, height:3, borderRadius:99,
                background:`linear-gradient(90deg, ${accent}, ${accent}44, transparent)`,
              }} />
            </div>

            {/* Tabs */}
            {sections.length > 1 && (
              <div className="ep-tabs anim-item">
                {sections.map((sec, i) => (
                  <button
                    key={i}
                    onClick={() => switchTab(i)}
                    className={`ep-tab ${i === activeTab ? "active" : "inactive"}`}
                    style={i === activeTab ? { background: accent } : {}}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            )}

            {/* Body */}
            <div className="ep-body" ref={contentRef}>
              {sections.length > 0 && (() => {
                const sec = sections[activeTab] ?? sections[0];
                return (
                  <div>
                    {/* Plain text content */}
                    {sec.content && (
                      <p className="ep-section-text">{sec.content}</p>
                    )}

                    {/* Bullet list items */}
                    {sec.items && (
                      <div className="ep-items">
                        {sec.items.map((item, i) => (
                          <div key={i} className="ep-item">
                            <span className="ep-bullet" style={{ background: accent }} />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Sub-sections (for education with nested items) */}
                    {sec.groups && sec.groups.map((group, gi) => (
                      <div key={gi} style={{ marginBottom:20 }}>
                        {group.heading && (
                          <p style={{
                            fontSize:11, fontWeight:700, letterSpacing:"2px",
                            textTransform:"uppercase", color: accent,
                            margin:"0 0 10px",
                          }}>
                            {group.heading}
                          </p>
                        )}
                        {group.content && <p className="ep-section-text">{group.content}</p>}
                        {group.items && (
                          <div className="ep-items">
                            {group.items.map((item, ii) => (
                              <div key={ii} className="ep-item">
                                <span className="ep-bullet" style={{ background: accent }} />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {gi < sec.groups.length - 1 && <div className="ep-divider" />}
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Close button */}
          <button className="ep-close" onClick={handleClose} aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 2L14 14M14 2L2 14" stroke="#374151" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}