import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { SubpageHeader } from './DeskHeader';
import { PROMPTS } from '../data/portfolioData';

const PAGE_SIZE = 6;

export default function PromptsView({
  onBack,
  copyCounts,
  onCopyPrompt,
  initialSelectedId,
}) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [justCopiedId, setJustCopiedId] = useState(null);
  const [activePrompt, setActivePrompt] = useState(
    () => PROMPTS.find((p) => p.id === initialSelectedId) || null
  );

  useEffect(() => {
    if (initialSelectedId) {
      const match = PROMPTS.find((p) => p.id === initialSelectedId);
      if (match) setActivePrompt(match);
    }
  }, [initialSelectedId]);

  const visiblePrompts = PROMPTS.slice(0, visibleCount);
  const remainingCount = Math.max(0, PROMPTS.length - visiblePrompts.length);

  const handleCopy = async (prompt) => {
    try {
      await navigator.clipboard.writeText(prompt.fullPrompt);
    } catch {
      // Fallback ignored if clipboard blocked
    }
    onCopyPrompt(prompt.id, prompt.initialCopies);
    setJustCopiedId(prompt.id);
    setTimeout(() => setJustCopiedId(null), 1500);
  };

  return (
    <div>
      <SubpageHeader
        title="Prompts"
        subtitle="Copy-paste AI prompts organized by use case, tested in real work. The card shows a peek — open one for the whole thing. Copy always grabs the full text."
        onBack={onBack}
      />

      {/* 2-Column Prompt Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {visiblePrompts.map((prompt, idx) => {
          const copies = copyCounts[prompt.id] ?? prompt.initialCopies;
          const isCopied = justCopiedId === prompt.id;
          const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(prompt.fullPrompt)}`;
          const gptUrl = `https://chatgpt.com/?q=${encodeURIComponent(prompt.fullPrompt)}`;

          return (
            <article
              key={prompt.id}
              className={`desk-card flex flex-col justify-between rounded-xl p-5 sm:p-6 ${
                idx % 2 === 0 ? '-rotate-[0.2deg]' : 'rotate-[0.2deg]'
              } hover:rotate-0`}
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    {prompt.category}
                  </span>
                  <span className="font-hand text-base italic text-[var(--accent-peach)]">
                    COPIED {copies}×
                  </span>
                </div>

                <h3 className="mt-1.5 text-lg font-bold text-[var(--text-primary)]">
                  {prompt.title}
                </h3>

                <div className="desk-inset mt-4 rounded-lg p-3.5 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {prompt.preview}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(prompt)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      isCopied
                        ? 'bg-[var(--accent-sage)] text-[var(--ink-sage)]'
                        : 'bg-[#1D1B18] text-[#F2EFE9] border border-white/15 hover:border-[var(--accent-peach)]/60'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy prompt</span>
                      </>
                    )}
                  </button>

                  <a
                    href={claudeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <span>Claude</span>
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={gptUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                  >
                    <span>ChatGPT</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePrompt(prompt)}
                  className="font-hand text-lg italic text-[var(--accent-blue)] hover:underline"
                >
                  read full prompt →
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {remainingCount > 0 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-6 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-peach)]/60"
          >
            load more ({remainingCount} more)
          </button>
        </div>
      )}

      {visiblePrompts.length > 0 && remainingCount === 0 && (
        <p className="mt-10 text-center font-hand text-xl italic text-[var(--text-muted)]">
          that&apos;s everything — {PROMPTS.length} in all
        </p>
      )}

      {/* Full Prompt Modal */}
      {activePrompt && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setActivePrompt(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activePrompt.title}
        >
          <div
            className="desk-card relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePrompt(null)}
              aria-label="Close prompt"
              className="absolute right-4 top-4 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-peach)]">
              {activePrompt.category} · COPIED{' '}
              {copyCounts[activePrompt.id] ?? activePrompt.initialCopies}×
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold text-[var(--text-primary)]">
              {activePrompt.title}
            </h2>

            <pre className="desk-inset mt-5 whitespace-pre-wrap rounded-xl p-4 font-mono text-xs leading-relaxed text-[var(--text-secondary)]">
              {activePrompt.fullPrompt}
            </pre>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy(activePrompt)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg-cream)] px-5 py-2 text-xs font-bold text-[var(--ink-cream)] transition hover:opacity-90"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>
                  {justCopiedId === activePrompt.id ? 'Copied!' : 'Copy full prompt'}
                </span>
              </button>
              <a
                href={`https://claude.ai/new?q=${encodeURIComponent(activePrompt.fullPrompt)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <span>Open in Claude</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
