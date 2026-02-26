"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Info, Mail, HelpCircle, Shield, Menu, X } from "lucide-react";

export default function FloatingNavbar() {
  // scroll position state, isOpen removed since it's unused
  const [scrolled, setScrolled] = useState(false);

  // derive active item from current pathname so the highlight survives navigation
  // NOTE: actual computation occurs below, once navItems is defined

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "/", icon: Home, id: 0 },
    { label: "About Us", href: "/about", icon: Info, id: 1 },
    { label: "Contact", href: "/contact", icon: Mail, id: 2 },
    { label: "FAQ", href: "/faq", icon: HelpCircle, id: 3 },
    { label: "Legal", href: "/legal", icon: Shield, id: 4 },
  ];

  const pathname = usePathname();
  const activeNavId =
    navItems.find((item) => item.href === pathname)?.id ?? 0;

  return (
    <>
      {/* Desktop Navigation - Floating Bottom Center */}
      <nav
        className={`hidden md:flex font-sans fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? "bottom-10" : "bottom-8"
        }`}
      >
        {/* Glassmorphic Background */}
        <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-2xl border border-white/20 shadow-2xl" />

        {/* Navigation Items */}
        <div className="relative flex items-center justify-center gap-2 px-8 py-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative px-4 py-2 transition-all duration-300"
              >
                {/* Hover background effect */}
                <div
                  className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/20 to-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300 scale-95 group-hover:scale-105"
                  aria-hidden="true"
                />

                {/* Active indicator - animated underline */}
                <div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full transition-all duration-500 ${
                    activeNavId === item.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                  aria-hidden="true"
                />

                {/* Content Container */}
                <div className="relative flex items-center gap-2 text-white font-medium text-sm">
                  <Icon
                    size={18}
                    className="transition-all duration-300 group-hover:scale-125 group-hover:-translate-y-1"
                  />
                  <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 max-w-0 group-hover:max-w-32 overflow-hidden whitespace-nowrap">
                    {item.label}
                  </span>
                </div>

                {/* Glow effect on hover */}
                <div
                  className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-400/20 via-transparent to-pink-400/20 opacity-0 group-hover:opacity-100 blur-lg transition-all duration-300 -z-10"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        {/* Decorative Border Gradient */}
        <div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/0 to-transparent opacity-20 pointer-events-none"
          aria-hidden="true"
        />
      </nav>

      {/* Mobile Navigation - Bottom Floating Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        {/* Mobile navbar background */}
        <div className="relative w-full">
          {/* Top decoration line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

          {/* Glassmorphic Background */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-xl border-t border-white/20" />

          {/* Navigation Items */}
          <div className="relative flex items-center justify-around h-20 px-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group relative flex flex-col items-center gap-1 py-2 px-3 transition-all duration-300 flex-1"
                >
                  {/* Background hover effect */}
                  <div
                    className="absolute inset-0 rounded-lg bg-gradient-to-br from-white/10 to-white/5 opacity-0 group-hover:opacity-100 transition-all duration-300"
                    aria-hidden="true"
                  />

                  {/* Content */}
                  <div className="relative transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                    <Icon
                      size={24}
                      className={`transition-all duration-300 ${
                        activeNavId === item.id
                          ? "text-blue-400 drop-shadow-lg"
                          : "text-white/70 group-hover:text-white"
                      }`}
                    />
                  </div>

                  {/* Label */}
                  <span
                    className={`text-xs font-semibold transition-all duration-300 whitespace-nowrap ${
                      activeNavId === item.id
                        ? "text-blue-300 opacity-100"
                        : "text-white/50 group-hover:text-white/80"
                    }`}
                  >
                    {item.label.split(" ")[0]}
                  </span>

                  {/* Active indicator dot */}
                  {activeNavId === item.id && (
                    <div
                      className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 shadow-lg"
                      aria-hidden="true"
                    />
                  )}

                  {/* Glow effect */}
                  <div
                    className="absolute inset-0 rounded-lg bg-gradient-to-br from-blue-400/10 via-transparent to-purple-400/10 opacity-0 group-hover:opacity-100 blur-md transition-all duration-300 -z-10"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Safe area padding for notched devices */}
        <div className="h-safe" />
      </nav>



      {/* Optional: Smooth scroll behavior */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        @supports (padding: max(0px)) {
          nav {
            padding-bottom: max(0px, env(safe-area-inset-bottom));
          }
        }

        /* Custom scrollbar for refined look */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: transparent;
        }

        ::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.4);
        }
      `}</style>
    </>
  );
}
