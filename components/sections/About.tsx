'use client';
import React from 'react';
import { useProfile } from '@/lib/context/ProfileContext';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function About() {
  const { profileData } = useProfile();
  return (
    <section id="about" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-grid">
        <ScrollReveal animation="slideInLeft" className="lg:col-span-5">
          <div className="p-8 lg:p-12 flex flex-col justify-between bg-[#FAFAFA] h-full">
            <div>
              <span className="font-mono text-xs font-bold text-brand block mb-4">01 — PROFILE OVERVIEW</span>
              <h2 className="font-display text-4xl lg:text-6xl font-black uppercase leading-tight text-midnight">
                Dedicated<br />Engineer.
              </h2>
            </div>
            <div className="mt-8 pt-6 border-t border-border-grid">
              <div className="font-mono text-xs text-zinc leading-relaxed">
                &ldquo;Specializing in structured web architecture, algorithmic computing, and rapid learning from university to production-ready applications.&rdquo;
              </div>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal animation="slideInRight" delay={150} className="lg:col-span-7">
          <div className="p-8 lg:p-12">
            <p className="text-base sm:text-lg text-neutral-800 leading-relaxed font-normal mb-8">
              Fresh graduate in Informatics Engineering from <strong className="text-midnight">{profileData.university}</strong> with high dedication to software and web development. Equipped with a strong programming foundation built through academic research, production internships, and independent full-stack projects.
            </p>
            <div className="grid sm:grid-cols-2 gap-px bg-border-grid border border-border-grid">
              <div className="bg-white p-5">
                <span className="font-mono text-[10px] text-zinc uppercase tracking-wider block">University</span>
                <span className="font-bold text-sm text-midnight mt-1 block">{profileData.university}</span>
              </div>
              <div className="bg-white p-5">
                <span className="font-mono text-[10px] text-zinc uppercase tracking-wider block">Degree Program</span>
                <span className="font-bold text-sm text-midnight mt-1 block">{profileData.program}</span>
              </div>
              <div className="bg-white p-5">
                <span className="font-mono text-[10px] text-zinc uppercase tracking-wider block">Study Period</span>
                <span className="font-bold text-sm text-midnight mt-1 block">{profileData.yearEntry} — {profileData.yearGraduation} (Graduated)</span>
              </div>
              <div className="bg-white p-5">
                <span className="font-mono text-[10px] text-zinc uppercase tracking-wider block">Current Location</span>
                <span className="font-bold text-sm text-midnight mt-1 block">{profileData.location}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs">
              <span className="bg-brand text-white px-3.5 py-1.5 font-medium">GPA {profileData.gpa} / 4.00</span>
              <span className="border border-border-grid bg-[#FBFBFB] px-3.5 py-1.5 font-medium text-midnight">{profileData.predicate}</span>
              <span className="border border-border-grid bg-[#FBFBFB] px-3.5 py-1.5 text-zinc-700">Thesis: Automated Essay Scoring System (Cosine Similarity)</span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}