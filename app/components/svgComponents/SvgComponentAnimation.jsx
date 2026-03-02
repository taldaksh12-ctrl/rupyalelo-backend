"use client";

import React, { useEffect, useRef } from "react";

const SvgComponentAnimation = ({
  children,
  maxStretch = 0.2,        
  proximityRadius = 400,  
  svgSelector = "svg",
  smoothing = 0.08,       
  className = "",
}) => {
  const wrapperRef = useRef(null);
  const rafIdRef = useRef(null);
  const pathDataRef = useRef([]);
  const mouseXRef = useRef(-Infinity);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const svg = wrapper.querySelector(svgSelector);
    if (!svg) return;

    const paths = svg.querySelectorAll("path:not([data-animate='false']), polygon:not([data-animate='false'])");
    if (paths.length === 0) return;

    pathDataRef.current = Array.from(paths).map((path) => {
      const baseScale = parseFloat(path.getAttribute("data-scale-y")) || 1;
      
      
      path.style.transformOrigin = "top"; 
      
      return { path, baseScale, currentScale: baseScale };
    });

    const updateLoop = () => {
      if (!isVisibleRef.current) return;

      const currentMouseX = mouseXRef.current;

      pathDataRef.current.forEach((item) => {
        const { path, baseScale } = item;
        
        
        let targetScale = baseScale;

        if (currentMouseX !== -Infinity) {
          const rect = path.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const distanceX = Math.abs(currentMouseX - centerX);
          
          
          const proximity = Math.max(0, 1 - distanceX / proximityRadius);

          
          targetScale = baseScale + (maxStretch * proximity);
        }

        
        item.currentScale += (targetScale - item.currentScale) * smoothing;

        path.style.transform = `scaleY(${item.currentScale})`;
      });

      rafIdRef.current = requestAnimationFrame(updateLoop);
    };

    const handleMouseMove = (e) => {
      mouseXRef.current = e.clientX;
    };

    const handleMouseLeave = () => {
      mouseXRef.current = -Infinity; 
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (isVisibleRef.current) {
            window.addEventListener("mousemove", handleMouseMove);
            window.addEventListener("mouseleave", handleMouseLeave);
            rafIdRef.current = requestAnimationFrame(updateLoop);
          } else {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseleave", handleMouseLeave);
            if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
          }
        });
      },
      { threshold: 0 }
    );

    intersectionObserver.observe(svg);

    return () => {
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [maxStretch, proximityRadius, svgSelector, smoothing]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};

export default SvgComponentAnimation;