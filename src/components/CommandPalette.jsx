import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, FolderGit2, FileText, Sparkles, BookOpen } from 'lucide-react';
import { PROJECTS, VAULT_NOTES, PROMPTS, RITUAL_NOTES } from '../data/portfolioData';

export default function CommandPalette({ isOpen, onClose, onSelectResult }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const all = [
      ...PROJECTS.map((p) => ({
        id: p.id,
        view: 'projects',
        type: 'Project',
        title: p.title,
        subtitle: p.subtitle,
        searchBlob: `${p.title} ${p.subtitle} ${p.description} ${p.stack.join(' ')}`.toLowerCase(),
      })),
      ...VAULT_NOTES.map((v) => ({
        id: v.id,
        view: 'vault',
        type: v.kind,
        title: v.title,
        subtitle: v.summary,
        searchBlob: `${v.title} ${v.summary} ${v.tags.join(' ')}`.toLowerCase(),
      })),
      ...PROMPTS.map((pr) => ({
        id: pr.id,
        view: 'prompts',
        type: 'Prompt',
        title: pr.title,
        subtitle: pr.category,
        searchBlob: `${pr.title} ${pr.category} ${pr.preview}`.toLowerCase(),
      })),
      ...RITUAL_NOTES.map((r) => ({
        id: r.id,
        view: 'ritual',
        type: 'Ritual',
        title: r.title,
        subtitle: r.date,
        searchBlob: `${r.title} ${r.tag} ${r.body.join(' ')}`.toLowerCase(),
      })),
    ];

    if (!q) return all.slice(0, 10);
    return all.filter((item) => item.searchBlob.includes(q)).slice(0, 12);
  }, [query]);

  if (!isOpen) return null;

  const iconFor = (type) => {
    if (type === 'Project') return <FolderGit2 className="h-4 w-4 text-[var(--accent-peach)]" />;
    if (type === 'Prompt') return <Sparkles className="h-4 w-4 text-[var(--accent-blue)]" />;
    if (type === 'Ritual') return <BookOpen className="h-4 w-4 text-[var(--accent-peach)]" />;
    return <FileText className="h-4 w-4 text-[var(--accent-sage)]" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick desk search"
    >
      <div
        className="desk-card w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border-strong)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <Search className="h-4 w-4 text-[var(--accent-blue)]" />
          <input
            ref={inputRef}
            type="text"
            maxLength={120}
            value={query}
            onChange={(e) =>
              setQuery(e.target.value.replace(/[\u0000-\u001F\u007F<>]/g, ''))
            }
            placeholder="Jump to a project, vault note, prompt, or ritual entry..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-inset)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto p-2">
          {results.length === 0 ? (
            <p className="py-10 text-center font-hand text-xl italic text-[var(--text-muted)]">
              nothing on the desk matches “{query}”
            </p>
          ) : (
            results.map((item) => (
              <button
                key={`${item.view}-${item.id}`}
                type="button"
                onClick={() => {
                  onSelectResult(item.view, item.id);
                  onClose();
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition hover:bg-[var(--bg-inset)]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-desk)]">
                    {iconFor(item.type)}
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-[var(--text-primary)]">
                      {item.title}
                    </div>
                    <div className="truncate text-xs text-[var(--text-muted)]">
                      {item.subtitle}
                    </div>
                  </div>
                </div>
                <span className="shrink-0 rounded-full border border-[var(--border-subtle)] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text-secondary)]">
                  {item.type}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
