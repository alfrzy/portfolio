'use client';
import React, { useState } from 'react';
import { useProfile } from '@/lib/context/ProfileContext';
import ScrollReveal from '@/components/animations/ScrollReveal';

export default function Contact() {
  const { profileData } = useProfile();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Gagal mengirim pesan. Silakan coba lagi.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Terjadi kesalahan. Silakan coba lagi nanti.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="border border-border-grid bg-white mb-12 shadow-sm">
      <div className="grid lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border-grid">
        <ScrollReveal animation="slideInLeft" className="lg:col-span-5">
          <div className="p-8 lg:p-12 flex flex-col justify-between bg-white h-full">
            <div>
              <span className="font-mono text-xs font-bold text-brand block mb-2">05 — INITIATE CONVERSATION</span>
              <h2 className="font-display text-4xl lg:text-6xl font-black uppercase text-midnight leading-none mb-4">
                Hire<br />Me.
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed mb-8">
                Open for entry-level Software Engineer roles, junior full-stack developer positions, collaborative freelance projects, and technical opportunities.
              </p>

              <div className="border border-border-grid divide-y divide-border-grid font-mono text-xs mb-8">
                <a href={`mailto:${profileData.email}`} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition group">
                  <span className="text-zinc">EMAIL</span>
                  <span className="font-bold text-midnight group-hover:text-brand transition">{profileData.email} ↗</span>
                </a>
                <a href={`tel:${profileData.phone}`} className="p-4 flex items-center justify-between hover:bg-neutral-50 transition group">
                  <span className="text-zinc">PHONE / WA</span>
                  <span className="font-bold text-midnight group-hover:text-brand transition">{profileData.phone} ↗</span>
                </a>
                <div className="p-4 flex items-center justify-between">
                  <span className="text-zinc">LOCATION</span>
                  <span className="font-bold text-midnight">{profileData.location}</span>
                </div>
              </div>
            </div>

            <div>
              <span className="font-mono text-[10px] text-zinc uppercase tracking-wider block mb-3">SOCIAL & CODE NETWORKS</span>
              <div className="flex gap-3">
                <a href={profileData.socialLinks.github} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-border-grid flex items-center justify-center hover:bg-midnight hover:text-white transition text-neutral-800">
                  <i className="fab fa-github text-base"></i>
                </a>
                <a href={profileData.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-border-grid flex items-center justify-center hover:bg-midnight hover:text-white transition text-neutral-800">
                  <i className="fab fa-linkedin-in text-base"></i>
                </a>
                <a href={profileData.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="w-11 h-11 border border-border-grid flex items-center justify-center hover:bg-midnight hover:text-white transition text-neutral-800">
                  <i className="fab fa-instagram text-base"></i>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="slideInRight" delay={150} className="lg:col-span-7">
          <div className="p-8 lg:p-12 bg-[#FAFAFA]">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="font-mono text-xs font-semibold text-neutral-700 block mb-2">YOUR NAME *</label>
                  <input type="text" required placeholder="John Doe / Tech Recruiter" name="name" value={formData.name} onChange={handleChange} className="w-full bg-white border border-border-grid px-4 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand font-mono transition" />
                </div>
                <div>
                  <label className="font-mono text-xs font-semibold text-neutral-700 block mb-2">YOUR EMAIL ADDRESS *</label>
                  <input type="email" required placeholder="recruiter@company.com" name="email" value={formData.email} onChange={handleChange} className="w-full bg-white border border-border-grid px-4 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand font-mono transition" />
                </div>
              </div>

              <div>
                <label className="font-mono text-xs font-semibold text-neutral-700 block mb-2">SUBJECT / ROLE OPPORTUNITY *</label>
                <input type="text" required placeholder="Software Engineer Position Inquiry" name="subject" value={formData.subject} onChange={handleChange} className="w-full bg-white border border-border-grid px-4 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand font-mono transition" />
              </div>

              <div>
                <label className="font-mono text-xs font-semibold text-neutral-700 block mb-2">MESSAGE DETAILS *</label>
                <textarea required rows={6} placeholder="Hi Alifatur, we would love to invite you for an interview or discuss a project..." name="message" value={formData.message} onChange={handleChange} className="w-full bg-white border border-border-grid px-4 py-3 text-sm focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand font-mono transition resize-none"></textarea>
              </div>

              {status.type && (
                <div
                  className={`p-4 text-sm ${
                    status.type === 'success'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-red-100 text-red-800 border border-red-300'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full bg-brand text-white font-mono text-xs font-bold py-4 hover:bg-brand-deep transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50">
                {loading ? 'SENDING...' : 'SEND MESSAGE DIRECTLY — →'}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}