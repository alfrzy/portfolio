'use client';
import React from 'react';
import { useProfile } from '@/lib/context/ProfileContext';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function Experience() {
  const { profileData } = useProfile();

  return (
    <section id="experience" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="p-6 lg:p-10 border-b border-border-grid flex flex-wrap items-center justify-between gap-4 bg-[#FAFAFA]">
        <div>
          <span className="font-mono text-xs font-bold text-brand block mb-1">04 — CHRONOLOGY</span>
          <h2 className="font-display text-3xl lg:text-4xl font-black uppercase text-midnight">Experience & Education</h2>
        </div>
        <div className="font-mono text-xs text-zinc">
          TIMELINE // 2022 — 2026
        </div>
      </div>

      <div className="divide-y divide-border-grid">
        {profileData.education.workExperience.map((exp, idx) => (
          <ScrollReveal key={idx} animation="slideInLeft" delay={idx * 150}>
            <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-grid hover:bg-[#FAFAFA] transition">
              <div className="lg:col-span-3 p-6 lg:p-8 bg-neutral-50/50">
                <span className="font-mono text-xs font-bold text-brand block">2024 — 3 MONTHS</span>
                <span className="font-mono text-xs text-zinc block mt-1">INTERNSHIP PROGRAM</span>
                <div className="mt-4 inline-block font-mono text-[10px] bg-neutral-200 text-midnight px-2 py-1">
                  Sept — Nov 2024
                </div>
              </div>
              <div className="lg:col-span-9 p-6 lg:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-black font-display text-midnight uppercase">{exp.role} — {exp.companyName}</h3>
                  <span className="font-mono text-xs text-brand font-semibold">On-site / Semarang</span>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed mb-4">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                  <span className="border border-border-grid px-2.5 py-1 bg-white">Full-Stack Development</span>
                  <span className="border border-border-grid px-2.5 py-1 bg-white">API Integration</span>
                  <span className="border border-border-grid px-2.5 py-1 bg-white">Database Design</span>
                  <span className="border border-border-grid px-2.5 py-1 bg-white">Testing & QA</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}

        <ScrollReveal animation="slideInLeft" delay={150}>
          <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-grid hover:bg-[#FAFAFA] transition">
            <div className="lg:col-span-3 p-6 lg:p-8 bg-neutral-50/50">
              <span className="font-mono text-xs font-bold text-brand block">2022 — 2026</span>
              <span className="font-mono text-xs text-zinc block mt-1">FORMAL EDUCATION</span>
              <div className="mt-4 inline-block font-mono text-[10px] bg-brand text-white px-2 py-1 font-semibold">
                GPA {profileData.gpa} / {profileData.predicate}
              </div>
            </div>
            <div className="lg:col-span-9 p-6 lg:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="text-xl font-black font-display text-midnight uppercase">{profileData.program} — {profileData.university}</h3>
                <span className="font-mono text-xs text-emerald-600 font-semibold">Graduated / S.Kom</span>
              </div>
              <p className="text-sm text-zinc-700 leading-relaxed mb-4">
                Completed comprehensive academic curriculum with special focus on Web Development, Algorithms & Data Structures, Database Management Systems, and Software Architecture. Graduated with {profileData.predicate}. Thesis project: <em>Automated Essay Scoring System using Cosine Similarity NLP</em>.
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                <span className="border border-border-grid px-2.5 py-1 bg-white">Web Engineering</span>
                <span className="border border-border-grid px-2.5 py-1 bg-white">Relational DB</span>
                <span className="border border-border-grid px-2.5 py-1 bg-white">Algorithm Design</span>
                <span className="border border-border-grid px-2.5 py-1 bg-white">Information Security</span>
                <span className="border border-border-grid px-2.5 py-1 bg-white">Machine Learning & NLP</span>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}