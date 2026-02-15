"use client";

import React, { useEffect, useRef } from "react";

const SvgComponentAnimation = ({
  children,
  maxScale = 1,
  proximityRadius = 700,
  svgSelector = "svg",
  smoothing = 0.06,
  velocityFactor = 0.005,
  className = "",
}) => {
  const wrapperRef = useRef(null);
  const rafIdRef = useRef(null);
  const pathDataRef = useRef([]);

  const mouseXRef = useRef(-Infinity);
  const lastMouseXRef = useRef(-Infinity);
  const smoothedVelocityRef = useRef(0);
  const isVisibleRef = useRef(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const svg = wrapper.querySelector(svgSelector);
    if (!svg) return;

    // 1. EXCLUSION LOGIC: Select all paths EXCEPT those with data-animate="false"
    const paths = svg.querySelectorAll("path:not([data-animate='false']), polygon:not([data-animate='false'])");
    // console.log("Animating paths:", paths);
    if (paths.length === 0) return;

    pathDataRef.current = Array.from(paths).map((path) => {
      const baseScale = parseFloat(path.getAttribute("data-scale-y")) || 1;
      return { path, baseScale, currentScale: baseScale };
    });

    const applyScale = (path, scale) => {
      path.style.transform = `scaleY(${scale})`;
    };

    const resetToBase = () => {
      pathDataRef.current.forEach(({ path, baseScale }) => {
        applyScale(path, baseScale);
      });
    };

    const updateLoop = () => {
      if (!isVisibleRef.current) {
        rafIdRef.current = null;
        return;
      }

      const currentMouseX = mouseXRef.current;
      let deltaX = 0;

      if (lastMouseXRef.current !== -Infinity && currentMouseX !== -Infinity) {
        deltaX = Math.abs(currentMouseX - lastMouseXRef.current);
      }
      lastMouseXRef.current = currentMouseX;

      smoothedVelocityRef.current +=
        (deltaX - smoothedVelocityRef.current) * 0.05;
      const speedBonus = Math.min(
        smoothedVelocityRef.current * velocityFactor,
        1.5
      );

      pathDataRef.current.forEach((item) => {
        const { path, baseScale } = item;
        const rect = path.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;

        const distanceX = Math.abs(currentMouseX - centerX);
        const t = Math.min(distanceX / proximityRadius, 1);

        const dynamicMaxScale = maxScale + speedBonus;
        const targetScale = baseScale + (dynamicMaxScale - baseScale) * (1 - t);

        item.currentScale += (targetScale - item.currentScale) * smoothing;

        applyScale(path, Math.min(item.currentScale, 1.2));
      });

      rafIdRef.current = requestAnimationFrame(updateLoop);
    };

    const handleMouseMove = (e) => {
      mouseXRef.current = e.clientX;
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;

          if (isVisibleRef.current) {
            window.addEventListener("mousemove", handleMouseMove);
            if (!rafIdRef.current) {
              lastMouseXRef.current = mouseXRef.current;
              rafIdRef.current = requestAnimationFrame(updateLoop);
            }
          } else {
            window.removeEventListener("mousemove", handleMouseMove);
            if (rafIdRef.current) {
              cancelAnimationFrame(rafIdRef.current);
              rafIdRef.current = null;
            }
            resetToBase();
          }
        });
      },
      { threshold: 0 }
    );

    intersectionObserver.observe(svg);

    return () => {
      intersectionObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      resetToBase();
    };
  }, [maxScale, proximityRadius, svgSelector, smoothing, velocityFactor]);

  return (
    <div ref={wrapperRef} className={className}>
      {children}
    </div>
  );
};

export default SvgComponentAnimation;
