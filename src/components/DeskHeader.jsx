import React from 'react';
import { Sun, Moon, ArrowLeft } from 'lucide-react';

export function ThemeToggle({ theme, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="fixed top-4 right-4 sm:top-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)]/95 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-md backdrop-blur-sm transition hover:border-[var(--accent-peach)]/60"
    >
      {theme === 'dark' ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[var(--accent-peach)]" />
          <span>light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
          <span>dark</span>
        </>
      )}
    </button>
  );
}

export function SubpageHeader({ title, subtitle, onBack }) {
  return (
    <header className="mb-8 space-y-6">
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 font-hand text-lg italic text-[var(--text-secondary)] shadow-sm transition hover:-translate-x-0.5 hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent-peach)]" />
          <span>back to the desk</span>
        </button>

        <div className="relative inline-block">
          <span
            aria-hidden="true"
            className="masking-tape absolute -top-3 left-1/2 h-5 w-14 -translate-x-1/2 -rotate-2 rounded-[2px]"
          />
          <h1 className="desk-card relative rounded-sm px-6 py-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] -rotate-1">
            {title}
          </h1>
        </div>
      </div>

      <p className="max-w-xl text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
        {subtitle}
      </p>
    </header>
  );
}
