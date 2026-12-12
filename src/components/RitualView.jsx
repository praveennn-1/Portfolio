import React, { useEffect, useState } from 'react';
import { SubpageHeader } from './DeskHeader';
import { RITUAL_NOTES } from '../data/portfolioData';

export default function RitualView({ onBack, initialExpandedId }) {
  const [expandedIds, setExpandedIds] = useState(() =>
    initialExpandedId ? { [initialExpandedId]: true } : {}
  );

  useEffect(() => {
    if (initialExpandedId) {
      setExpandedIds((prev) => ({ ...prev, [initialExpandedId]: true }));
    }
  }, [initialExpandedId]);

  const toggleFold = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <SubpageHeader
        title="The Ritual"
        subtitle="Weekly notes — what I'm building, thinking, and learning in public. Tap an entry to unfold it."
        onBack={onBack}
      />

      {/* Stacked Foldable Paper Strips */}
      <div className="space-y-3.5">
        {RITUAL_NOTES.map((entry, idx) => {
          const isOpen = !!expandedIds[entry.id];
          const tiltClass =
            idx % 2 === 0 ? '-rotate-[0.25deg]' : 'rotate-[0.25deg]';

          return (
            <article
              key={entry.id}
              className={`desk-card overflow-hidden rounded-lg border-l-[3px] border-l-[var(--accent-blue)] ${tiltClass} transition hover:rotate-0`}
            >
              <button
                type="button"
                onClick={() => toggleFold(entry.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col gap-1.5 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)]">
                  {entry.title}
                </span>
                <span className="shrink-0 font-hand text-lg italic text-[var(--text-muted)]">
                  {entry.date} ·{' '}
                  <span className="text-[var(--accent-peach)]">
                    {isOpen ? 'fold' : 'unfold'}
                  </span>
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-inset)]/60 px-5 py-4 space-y-3">
                  <span className="inline-block rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent-blue)]">
                    {entry.tag}
                  </span>
                  {entry.body.map((para, i) => (
                    <p
                      key={i}
                      className="text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      <p className="mt-10 text-center font-hand text-xl italic text-[var(--text-muted)]">
        that&apos;s everything — {RITUAL_NOTES.length} in all
      </p>
    </div>
  );
}
