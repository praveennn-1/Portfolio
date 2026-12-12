import React from 'react';
import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { SubpageHeader } from './DeskHeader';
import { CHANGELOG_ITEMS, CREDENTIALS, EDUCATION } from '../data/portfolioData';

export default function WhatsNewView({ onBack }) {
  return (
    <div>
      <SubpageHeader
        title="What's new"
        subtitle="Recent builds, verified cloud & AI certifications, academic milestones, and updates across the desk."
        onBack={onBack}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Timeline Changelog */}
        <section className="lg:col-span-7 space-y-4">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-peach)]" />
            <span>RECENT DESK LOG</span>
          </h2>

          <div className="space-y-3.5">
            {CHANGELOG_ITEMS.map((item) => (
              <article key={item.title} className="desk-card rounded-xl p-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${
                      item.tone === 'sage' || item.tone === 'aurora'
                        ? 'bg-[var(--accent-sage)] text-[var(--ink-sage)]'
                        : 'bg-[var(--bg-clay)] text-[#F2EFE9]'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <span className="font-hand text-lg italic text-[var(--text-muted)]">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Verified Credentials & Education */}
        <section className="lg:col-span-5 space-y-6">
          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <Award className="h-3.5 w-3.5 text-[var(--accent-peach)]" />
              <span>VERIFIED CREDENTIALS</span>
            </h2>

            <div className="desk-card rounded-2xl p-5 space-y-3">
              {CREDENTIALS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/70 p-3.5"
                >
                  <div className="text-sm font-bold text-[var(--text-primary)]">
                    {cert.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--accent-peach)]">
                    {cert.issuer}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)]">
                    {cert.detail}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <GraduationCap className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
              <span>EDUCATION</span>
            </h2>

            <div className="desk-card rounded-2xl p-5 space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)]/70 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[var(--accent-blue)]">
                      {edu.period}
                    </span>
                    <span className="font-hand text-base italic text-[var(--accent-peach)]">
                      {edu.score}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                    {edu.school}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
