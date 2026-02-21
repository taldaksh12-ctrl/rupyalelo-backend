import React from "react";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-transparent h-10 border-b-2 border-white/10 z-10">
      <div className="flex h-full items-center px-3 md:px-10 justify-between">
        <div>
          <a className="text-white">RUPEYALELO</a>
        </div>
        <div className="text-white flex space-x-4">
          <a href="/about">ABOUT</a>
          <a href="/faq">NEXUS CARD</a>
          <a href="">COMMUNITY BOARD</a>
          <a href="">PRICING</a>
          <a href="">FAQ</a>
        </div>
      </div>
    </div>
  );
}
