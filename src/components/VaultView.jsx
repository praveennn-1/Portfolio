import React, { useEffect, useMemo, useState } from 'react';
import { FileText, BookOpen, X, Check, Copy } from 'lucide-react';
import { SubpageHeader } from './DeskHeader';
import { VAULT_NOTES } from '../data/portfolioData';

const CATEGORIES = ['Everything', 'My notes', 'Tools', 'Reads'];
const PAGE_SIZE = 12;

function renderInlineMarkdown(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[var(--text-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded bg-[var(--bg-inset)] px-1.5 py-0.5 font-mono text-xs text-[var(--accent-peach)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function MarkdownNote({ content }) {
  const lines = content.split('\n');
  const blocks = [];
  let inCode = false;
  let codeLines = [];

  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      if (inCode) {
        blocks.push(
          <pre
            key={`code-${idx}`}
            className="desk-inset overflow-x-auto rounded-lg p-3.5 font-mono text-xs leading-relaxed text-[var(--text-secondary)]"
          >
            {codeLines.join('\n')}
          </pre>
        );
        codeLines = [];
        inCode = false;
      } else {
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeLines.push(line);
      return;
    }

    if (!line.trim()) return;
    if (line.startsWith('# ')) {
      blocks.push(
        <h3 key={idx} className="pt-1 text-lg font-bold text-[var(--text-primary)]">
          {renderInlineMarkdown(line.slice(2))}
        </h3>
      );
    } else if (line.startsWith('## ')) {
      blocks.push(
        <h4
          key={idx}
          className="pt-2 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-peach)]"
        >
          {renderInlineMarkdown(line.slice(3))}
        </h4>
      );
    } else if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      const cleaned = line.replace(/^(-\s|\d+\.\s)/, '');
      blocks.push(
        <div key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-peach)]" />
          <span>{renderInlineMarkdown(cleaned)}</span>
        </div>
      );
    } else {
      blocks.push(
        <p key={idx} className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {renderInlineMarkdown(line)}
        </p>
      );
    }
  });

  return <div className="mt-5 space-y-3">{blocks}</div>;
}

export default function VaultView({
  onBack,
  openCounts,
  onOpenNote,
  initialSelectedId,
}) {
  const [activeCat, setActiveCat] = useState('Everything');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedNote, setSelectedNote] = useState(
    () => VAULT_NOTES.find((n) => n.id === initialSelectedId) || null
  );
  const [copiedNote, setCopiedNote] = useState(false);

  useEffect(() => {
    if (initialSelectedId) {
      const match = VAULT_NOTES.find((n) => n.id === initialSelectedId);
      if (match) setSelectedNote(match);
    }
  }, [initialSelectedId]);

  const filteredNotes = useMemo(() => {
    return VAULT_NOTES.filter(
      (note) => activeCat === 'Everything' || note.category === activeCat
    );
  }, [activeCat]);

  const visibleNotes = filteredNotes.slice(0, visibleCount);
  const remainingCount = Math.max(0, filteredNotes.length - visibleNotes.length);

  const handleCategoryChange = (cat) => {
    setActiveCat(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleOpen = (note) => {
    onOpenNote(note.id, note.initialOpens);
    setSelectedNote(note);
  };

  const handleCopyMarkdown = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedNote(true);
      setTimeout(() => setCopiedNote(false), 1600);
    } catch {
      setCopiedNote(false);
    }
  };

  const iconForKind = (kind) => {
    if (kind.startsWith('READ')) return <BookOpen className="h-3.5 w-3.5 text-[var(--accent-blue)]" />;
    return <FileText className="h-3.5 w-3.5 text-[var(--text-muted)]" />;
  };

  return (
    <div>
      <SubpageHeader
        title="The Vault"
        subtitle="Curated resources — my own markdown notes alongside tools and reads worth keeping. Notes open right here on the desk."
        onBack={onBack}
      />

      {/* Filter Row */}
      <div className="mb-7 flex flex-wrap items-center gap-2.5">
        <span className="font-hand text-xl italic text-[var(--text-muted)] mr-1">
          sort by —
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = activeCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? 'border-[var(--accent-sage)] bg-[var(--accent-sage)] text-[var(--ink-sage)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 3-Column Note Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleNotes.map((note, idx) => {
          const count = openCounts[note.id] ?? note.initialOpens;
          const tilt =
            idx % 3 === 0
              ? '-rotate-[0.3deg]'
              : idx % 3 === 1
                ? 'rotate-[0.25deg]'
                : '-rotate-[0.15deg]';
          return (
            <article
              key={note.id}
              onClick={() => handleOpen(note)}
              className={`desk-card group cursor-pointer rounded-xl p-5 flex flex-col justify-between ${tilt} hover:rotate-0 hover:-translate-y-0.5`}
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {iconForKind(note.kind)}
                  <span>{note.kind}</span>
                </div>
                <h2 className="mt-3 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {note.title}
                </h2>
                <p className="mt-2 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
                  {note.summary}
                </p>
              </div>

              <div className="mt-5 space-y-1.5">
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent-peach)] transition">
                  <span>Open the note</span>
                  <span aria-hidden="true">→</span>
                </div>
                <div className="font-hand text-base italic text-[var(--accent-peach)]">
                  opened {count}×
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {filteredNotes.length === 0 && (
        <p className="py-12 text-center font-hand text-2xl italic text-[var(--text-muted)]">
          nothing in this drawer yet
        </p>
      )}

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

      {visibleNotes.length > 0 && remainingCount === 0 && (
        <p className="mt-10 text-center font-hand text-xl italic text-[var(--text-muted)]">
          that&apos;s everything — {filteredNotes.length} in all
        </p>
      )}

      {/* Markdown Desk Reader Modal */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedNote(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedNote.title}
        >
          <div
            className="desk-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-peach)]">
                  {selectedNote.kind} · opened{' '}
                  {openCounts[selectedNote.id] ?? selectedNote.initialOpens}×
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[var(--text-primary)]">
                  {selectedNote.title}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyMarkdown(selectedNote.content)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-inset)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-peach)]/60"
                >
                  {copiedNote ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      <span>Copied .md</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy .md</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedNote(null)}
                  aria-label="Close note"
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <MarkdownNote content={selectedNote.content} />

            <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
              {selectedNote.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-3 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
