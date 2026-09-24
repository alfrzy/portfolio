'use client';
import React, { useState } from 'react';
import { useProfile } from '@/lib/context/ProfileContext';
import MagneticButton from '@/components/animations/MagneticButton';

export default function Navbar() {
  const { profileData } = useProfile();
  const [open, setOpen] = useState(false);
  const links = [
    { href: '#about', label: 'ABOUT' },
    { href: '#skills', label: 'STACK' },
    { href: '#projects', label: 'PROJECTS' },
    { href: '#experience', label: 'EXPERIENCE' },
    { href: '#contact', label: 'CONTACT' },
  ];
  return (
    <header className="sticky top-0 z-50 bg-[#FBFBFB]/90 backdrop-blur-md border-b border-border-grid">
      <div className="max-w-[1560px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <a href="#home" className="font-display text-2xl font-black tracking-tighter flex items-center gap-0.5">
            AF<span className="text-brand text-xs font-bold align-super">®</span>
          </a>
          <span className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 bg-neutral-100 border border-border-grid font-mono text-[10px] text-zinc">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            READY TO WORK
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs font-semibold tracking-tight">
          {links.map(l => (
            <a key={l.href} href={l.href} className="hover:text-brand transition-colors">{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <MagneticButton strength={0.2}>
            <a href={`mailto:${profileData.email}`} className="font-mono text-xs font-semibold bg-brand text-white px-5 py-2.5 hover:bg-brand-deep transition shadow-sm hover:shadow block">
              HIRE ME ↗
            </a>
          </MagneticButton>
          <button className="md:hidden w-9 h-9 border border-border-grid flex items-center justify-center" onClick={() => setOpen(!open)}>
            <i className={`fas ${open ? 'fa-xmark' : 'fa-bars'} text-sm`}></i>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-border-grid bg-white px-6 py-4 space-y-3 font-mono text-xs font-semibold">
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 hover:text-brand">{l.label}</a>
          ))}
        </div>
      )}
    </header>
  );
}
