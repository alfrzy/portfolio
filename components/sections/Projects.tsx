'use client';
import React from 'react';
import Image from 'next/image';
import { useProfile } from '@/lib/context/ProfileContext';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function Projects() {
  const { profileData } = useProfile();
  const firstRow = profileData.projects.slice(0, 3);
  const secondRow = profileData.projects.slice(3, 6);
  const labels = ['WEB APP — THESIS', 'FULL-STACK APP', 'DECISION SUPPORT', 'LMS INTERNSHIP', 'INSTITUTIONAL BRANDING', 'PORTFOLIO & SHOWCASE'];

  const renderCard = (project: typeof profileData.projects[number], idx: number) => (
    <ScrollReveal key={project.id} delay={idx * 100}>
      <div className="p-6 lg:p-8 flex flex-col justify-between hover:bg-[#FAFAFA] transition group h-full">
        <div>
          <div className="flex justify-between items-center font-mono text-xs mb-4">
            <span className="font-bold text-brand">0{idx + 1} / {labels[idx] || 'WEB APP'}</span>
            <span className="text-zinc">{idx === 0 ? 2026 : idx < 3 ? 2025 : idx === 3 ? 2024 : 2025}</span>
          </div>
          <div className="aspect-[16/10] bg-neutral-900 border border-border-grid mb-5 relative overflow-hidden group/img">
            <Image src={`/assets/images/project${project.id}.png`} alt={project.name} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover group-hover/img:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
            {idx === 0 && <div className="absolute top-2 right-2 px-2 py-0.5 bg-brand text-[9px] font-mono font-bold text-white">CORE THESIS</div>}
            <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between font-mono text-[10px] text-white">
              <span className="bg-black/60 px-2 py-0.5 backdrop-blur-sm uppercase">{project.name}</span>
              <span className="bg-brand px-2 py-0.5 font-bold">{String(idx + 1).padStart(2, '0')}</span>
            </div>
          </div>
          <h3 className="font-display text-xl font-black uppercase text-midnight mb-2">{project.name}</h3>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px] mb-6">
            {project.techStack.map((tech, i) => (
              <span key={i} className="border border-border-grid bg-[#FBFBFB] px-2.5 py-1">{tech}</span>
            ))}
          </div>
        </div>
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-semibold border border-midnight py-2.5 px-4 text-center hover:bg-midnight hover:text-white transition flex items-center justify-center gap-2">
          <i className="fab fa-github"></i> VIEW SOURCE CODE ↗
        </a>
      </div>
    </ScrollReveal>
  );

  return (
    <section id="projects" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="bg-brand text-white p-8 lg:p-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs text-white/80 uppercase tracking-widest block mb-2">03 — CURATED PORTFOLIO</span>
            <h2 className="font-display text-3xl sm:text-5xl font-black uppercase tracking-tight leading-none">Selected Works</h2>
          </div>
          <p className="font-mono text-xs text-white/80 max-w-md leading-relaxed">
            Full-stack software systems: Natural Language Automated Scoring, Interactive Social Connectors, Decision Support Systems, and LMS Education Portals.
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-x-0 md:divide-x divide-border-grid border-t border-border-grid">
        {firstRow.map((p, i) => renderCard(p, i))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 divide-x-0 md:divide-x divide-border-grid border-t border-border-grid">
        {secondRow.map((p, i) => renderCard(p, i + 3))}
      </div>
    </section>
  );
}