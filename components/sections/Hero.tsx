'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { useProfile } from '@/lib/context/ProfileContext';
import MagneticButton from '@/components/animations/MagneticButton';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function Hero() {
  const { profileData } = useProfile();
  const [first, ...rest] = profileData.name.split(' ');
  const last = rest.join(' ');
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [typed, setTyped] = useState('');
  const roles = useMemo(() => ['Software Engineer', 'Full-Stack Dev', 'Problem Solver'], []);
  const [roleIdx, setRoleIdx] = useState(0);

  const totalTech =
    profileData.skills.languages.length +
    profileData.skills.frontend.length +
    profileData.skills.backend.length +
    profileData.skills.database.length +
    profileData.skills.tools.length;

  useEffect(() => {
    const update = () => {
      const now = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Jakarta', hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setTime(now + ' WIB');
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const target = roles[roleIdx];
    let i = 0;
    const t = setInterval(() => {
      i++;
      setTyped(target.slice(0, i));
      if (i >= target.length) clearInterval(t);
    }, 70);
    const r = setTimeout(() => setRoleIdx((p) => (p + 1) % roles.length), 3000);
    return () => { clearInterval(t); clearTimeout(r); };
  }, [roleIdx, roles]);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profileData.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="home" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="grid lg:grid-cols-12">
        <ScrollReveal animation="slideInLeft" className="lg:col-span-8">
          <div className="p-8 lg:p-14 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border-grid">
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc mb-8">
                <span>•</span>
                <span className="uppercase">{profileData.program}</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline text-brand font-medium">AVAILABLE FOR ENTRY-LEVEL / FULL-TIME</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight leading-[0.95] mb-6">
                <span className="text-brand">{first}</span><br />
                <span className="text-midnight">{last}</span>
              </h1>
              <div className="flex flex-wrap gap-2 font-mono text-xs mb-8">
                <span className="bg-midnight text-white px-3.5 py-1.5 font-medium">{profileData.field}</span>
                <span className="border border-border-grid bg-[#FBFBFB] px-3.5 py-1.5 font-medium">Full-Stack Web Dev</span>
                <span className="border border-border-grid bg-[#FBFBFB] px-3.5 py-1.5 text-zinc">{profileData.predicate} {profileData.gpa} GPA</span>
              </div>
              <p className="text-base sm:text-lg text-zinc-600 max-w-2xl leading-relaxed">
                Fresh graduate in {profileData.program} from <strong className="text-midnight">{profileData.university}</strong>. {profileData.about}
              </p>
            </div>
            <div className="mt-12 pt-8 border-t border-border-grid flex flex-wrap items-center gap-4">
              <MagneticButton strength={0.15}>
                <a href="#projects" className="font-mono text-xs font-semibold bg-brand text-white px-7 py-3.5 hover:bg-brand-deep transition flex items-center gap-2">
                  EXPLORE PROJECTS <i className="fas fa-arrow-down text-[10px]"></i>
                </a>
              </MagneticButton>
              <a href="https://drive.google.com/file/d/10f7og428_UdPUl_twXqRia9WmjOvyyRM/view?usp=drive_link" target="_blank" className="font-mono text-xs font-semibold border border-midnight px-7 py-3.5 hover:bg-midnight hover:text-white transition flex items-center gap-2">
                <i className="fas fa-file-pdf"></i> DOWNLOAD CV
              </a>
              <a href="#contact" className="font-mono text-xs text-zinc hover:text-midnight ml-auto py-2">
                Get in touch directly →
              </a>
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal animation="slideInRight" delay={200} className="lg:col-span-4">
          <div className="p-8 bg-[#FAFAFA] flex flex-col justify-between gap-6">
            <div className="relative bg-surface overflow-hidden aspect-[4/5] border border-border-grid group">
              <Image src="/assets/images/foto.jpeg" alt={profileData.name} fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover" priority />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-3 left-3 font-mono text-[10px] bg-white px-2 py-1 border border-border-grid flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> {typed}<span className="animate-pulse">|</span>
              </div>
              <div className="absolute bottom-0 inset-x-0 bg-midnight/90 backdrop-blur-sm border-t border-white/10 p-3.5 flex justify-between items-center font-mono text-[10px] text-white">
                <span className="text-brand font-semibold">{time || '07:00:00 WIB'}</span>
              </div>
            </div>

            <div className="p-4 border border-border-grid bg-white">
              <div className="flex justify-between items-center font-mono text-[10px] text-zinc mb-3">
                <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> AVAILABLE NOW</span>
              </div>
              <div className="bg-midnight text-white p-3 font-mono text-[11px] leading-relaxed">
                <div className="text-zinc-400">$ whoami</div>
                <div className="text-brand font-bold">&gt; {profileData.name} — {typed}</div>
                <div className="text-zinc-400 mt-2">$ status</div>
                <div className="text-emerald-400">● Open for Full-time & Freelance</div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3">
                <button onClick={copyEmail} className="font-mono text-[11px] font-bold border border-midnight py-2 hover:bg-midnight hover:text-white transition flex items-center justify-center gap-1.5">
                  <i className={`fas ${copied ? 'fa-check text-emerald-500' : 'fa-copy'}`} /> {copied ? 'COPIED!' : 'COPY EMAIL'}
                </button>
                <a href="#contact" className="font-mono text-[11px] font-bold bg-brand text-white py-2 hover:bg-brand-deep transition flex items-center justify-center gap-1.5">
                  LET&apos;S TALK <i className="fas fa-arrow-right text-[9px]" />
                </a>
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[9px] text-zinc tracking-widest uppercase border-t border-border-grid pt-2">
                <span>{profileData.email}</span>
                <a href={profileData.socialLinks.github} target="_blank" className="hover:text-brand"><i className="fab fa-github" /> GitHub</a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border-grid border-t border-border-grid font-mono">
        <div className="p-6 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-zinc tracking-wider uppercase">Current Projects</div>
            <div className="text-sm font-semibold text-neutral-800">Curated Full-Stack</div>
          </div>
          <span className="font-display text-4xl font-black text-midnight">{String(profileData.projects.length).padStart(2, '0')}</span>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-zinc tracking-wider uppercase">Academic GPA</div>
            <div className="text-sm font-semibold text-emerald-600">{profileData.predicate} Honor</div>
          </div>
          <span className="font-display text-4xl font-black text-brand">{profileData.gpa}</span>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-zinc tracking-wider uppercase">Tech Stack</div>
            <div className="text-sm font-semibold text-neutral-800">Core Tools &amp; Langs</div>
          </div>
          <span className="font-display text-4xl font-black text-midnight">{totalTech}+</span>
        </div>
        <div className="p-6 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-zinc tracking-wider uppercase">Industry Experience</div>
            <div className="text-sm font-semibold text-neutral-800">{profileData.education.workExperience[0]?.companyName}</div>
          </div>
          <span className="font-display text-4xl font-black text-midnight">03<span className="text-xs font-mono text-zinc">MO</span></span>
        </div>
      </div>
    </section>
  );
}
