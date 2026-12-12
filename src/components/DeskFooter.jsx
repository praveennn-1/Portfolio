import React from 'react';

const FOOTER_LINKS = [
  { id: 'desk', label: 'Desk' },
  { id: 'vault', label: 'Vault' },
  { id: 'prompts', label: 'Prompts' },
  { id: 'ritual', label: 'Ritual' },
  { id: 'projects', label: 'Projects' },
  { id: 'whats-new', label: "What's new" },
];

export default function DeskFooter({ activeView, onNavigate }) {
  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] pt-8 pb-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-hand text-xl italic text-[var(--text-muted)]">
          Thanks for stopping by the desk.
        </p>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {FOOTER_LINKS.map((link) => {
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`text-sm font-medium transition ${
                  isActive
                    ? 'text-[var(--accent-peach)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}
