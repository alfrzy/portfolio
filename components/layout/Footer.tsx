'use client';
import React from 'react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-midnight text-white">
  <div className="max-w-[1560px] mx-auto px-6 lg:px-12 py-8 lg:py-12">
    
    <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-white/10 pb-8 mb-8">
      <div className="font-display text-3xl font-black tracking-tight">
        ALFARIZI<span className="text-brand">®</span>
      </div>

      <div className="font-mono text-xs text-zinc-400 flex flex-wrap gap-6">
        <a href="#home" className="hover:text-white transition">Top ↑</a>
        <a href="#about" className="hover:text-white transition">About</a>
        <a href="#skills" className="hover:text-white transition">Stack</a>
        <a href="#projects" className="hover:text-white transition">Projects</a>
        <a href="#experience" className="hover:text-white transition">Experience</a>
        <a href="#contact" className="hover:text-white transition">Contact</a>
      </div>
    </div>

    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-zinc-500">
      <span>
        © {year} Alifatur Al Farizi
      </span>
    </div>

  </div>
</footer>
  );
}