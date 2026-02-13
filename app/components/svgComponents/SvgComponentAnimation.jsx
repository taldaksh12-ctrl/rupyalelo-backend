"use client";

import React, { useEffect, useRef } from "react";

const SvgComponentAnimation = ({
  children,
  maxScale = 1,
  proximityRadius = 2000,
  svgSelector = "svg",
}) => {
  const wrapperRef = useRef(null);
  const rafIdRef = useRef(null);
  const rafScheduledRef = useRef(false);
  const pathDataRef = useRef([]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const svg = wrapper.querySelector(svgSelector);
    if (!svg) return;

    const paths = svg.querySelectorAll("path");
    if (paths.length === 0) return;

    // Store original data-scale-y for each path (for reset when off-screen)
    pathDataRef.current = Array.from(paths).map((path) => {
      const baseScale = parseFloat(path.getAttribute("data-scale-y")) || 1;
      return { path, baseScale };
    });

    let isVisible = false;
    let mouseX = -Infinity;
    let mouseY = -Infinity;

    const applyScale = (path, scale) => {
      path.style.transform = `scaleY(${scale})`;
      path.setAttribute("data-scale-y", String(scale));
    };

    const resetToBase = () => {
      pathDataRef.current.forEach(({ path, baseScale }) => {
        applyScale(path, baseScale);
      });
    };

    const updatePaths = () => {
      rafScheduledRef.current = false;
      if (!isVisible) return;

      pathDataRef.current.forEach(({ path, baseScale }) => {
        const rect = path.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distance = Math.hypot(mouseX - centerX, mouseY - centerY);
        const t = Math.min(distance / proximityRadius, 1);
        console.log(t)
        const scale = maxScale - (maxScale - baseScale) * t;

        applyScale(path, scale);
      });
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (isVisible && !rafScheduledRef.current) {
        rafScheduledRef.current = true;
        rafIdRef.current = requestAnimationFrame(updatePaths);
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;

          if (isVisible) {
            window.addEventListener("mousemove", handleMouseMove);
            rafScheduledRef.current = true;
            rafIdRef.current = requestAnimationFrame(updatePaths);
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
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      resetToBase();
    };
  }, [maxScale, proximityRadius, svgSelector]);

  return <div ref={wrapperRef}>{children}</div>;
};

export default SvgComponentAnimation;
