'use client';
import React from 'react';
import { useProfile } from '@/lib/context/ProfileContext';
import Stagger from '@/components/animations/Stagger';

export default function Skills() {
  const { profileData } = useProfile();
  const { skills } = profileData;

  return (
    <section id="skills" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="p-6 lg:p-10 border-b border-border-grid flex flex-wrap items-center justify-between gap-4 bg-[#FAFAFA]">
        <div>
          <span className="font-mono text-xs font-bold text-brand block mb-1">02 — TECHNICAL FOUNDATION</span>
          <h2 className="font-display text-3xl lg:text-4xl font-black uppercase text-midnight">Stack & Expertise</h2>
        </div>
        <div className="font-mono text-xs text-zinc">
          CATEGORIZED REPERTOIRE // PRODUCTION READY
        </div>
      </div>

      <Stagger className="grid sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 divide-x-0 sm:divide-x border-b border-border-grid divide-border-grid" staggerDelay={80}>
        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">01 / PROGRAMMING LANGUAGES</span>
          <div className="flex flex-wrap gap-2">
            {skills.languages.map((lang, i) => (
              <span key={i} className="font-mono text-xs border border-border-grid px-3 py-1.5 bg-white font-medium">{lang}</span>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">02 / FRONTEND ARCHITECTURE</span>
          <div className="flex flex-wrap gap-2">
            {skills.frontend.map((tech, i) => (
              <span key={i} className="font-mono text-xs border border-border-grid px-3 py-1.5 bg-white font-medium">{tech}</span>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">03 / BACKEND & APIS</span>
          <div className="flex flex-wrap gap-2">
            {skills.backend.map((tech, i) => (
              <span key={i} className="font-mono text-xs border border-border-grid px-3 py-1.5 bg-white font-medium">{tech}</span>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">04 / DATABASE & STORAGE</span>
          <div className="flex flex-wrap gap-2">
            {skills.database.map((db, i) => (
              <span key={i} className="font-mono text-xs border border-border-grid px-3 py-1.5 bg-white font-medium">{db}</span>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">05 / DEV TOOLS & PLATFORMS</span>
          <div className="flex flex-wrap gap-2">
            {skills.tools.map((tool, i) => (
              <span key={i} className="font-mono text-xs border border-border-grid px-3 py-1.5 bg-white font-medium">{tool}</span>
            ))}
          </div>
        </div>

        <div className="p-6 lg:p-8 hover:bg-[#F9FAFB] transition">
          <span className="font-mono text-xs font-bold text-brand mb-4 block">06 / CORE COMPETENCIES</span>
          <div className="space-y-3 font-mono text-xs">
            <div>
              <div className="flex justify-between mb-1">
                <span>Teamwork & Agile</span>
                <span className="text-brand font-bold">95%</span>
              </div>
              <div className="h-1.5 bg-border-grid w-full overflow-hidden">
                <div className="h-full bg-brand" style={{ width: '95%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Problem Solving & Algorithmic</span>
                <span className="text-brand font-bold">90%</span>
              </div>
              <div className="h-1.5 bg-border-grid w-full overflow-hidden">
                <div className="h-full bg-brand" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Fast Learning & Adaptation</span>
                <span className="text-brand font-bold">92%</span>
              </div>
              <div className="h-1.5 bg-border-grid w-full overflow-hidden">
                <div className="h-full bg-brand" style={{ width: '92%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </Stagger>
    </section>
  );
}