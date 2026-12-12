import React, { useEffect, useState } from 'react';
import { ThemeToggle } from './components/DeskHeader';
import DeskHome from './components/DeskHome';
import ProjectsView from './components/ProjectsView';
import VaultView from './components/VaultView';
import PromptsView from './components/PromptsView';
import RitualView from './components/RitualView';
import WhatsNewView from './components/WhatsNewView';
import DeskFooter from './components/DeskFooter';
import CommandPalette from './components/CommandPalette';

const VALID_VIEWS = new Set([
  'desk',
  'vault',
  'prompts',
  'ritual',
  'projects',
  'whats-new',
]);

function readInitialView() {
  const hash = window.location.hash.replace('#', '');
  return VALID_VIEWS.has(hash) ? hash : 'desk';
}

function readJsonStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState(readInitialView);
  const [focusItemId, setFocusItemId] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('desk-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [vaultCounts, setVaultCounts] = useState(() =>
    readJsonStorage('desk-vault-counts', {})
  );
  const [promptCounts, setPromptCounts] = useState(() =>
    readJsonStorage('desk-prompt-counts', {})
  );

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    try {
      localStorage.setItem('desk-theme', theme);
    } catch {
      // ignore storage quota errors
    }
  }, [theme]);

  // Sync hash changes (browser back/forward)
  useEffect(() => {
    const onHashChange = () => {
      const next = readInitialView();
      setActiveView(next);
      setFocusItemId(null);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut & Escape
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (view, itemId = null) => {
    const nextView = VALID_VIEWS.has(view) ? view : 'desk';
    setActiveView(nextView);
    setFocusItemId(itemId);
    window.location.hash = nextView === 'desk' ? '' : nextView;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVaultNote = (noteId, baseCount = 10) => {
    setVaultCounts((prev) => {
      const current = prev[noteId] ?? baseCount;
      const next = { ...prev, [noteId]: current + 1 };
      try {
        localStorage.setItem('desk-vault-counts', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopyPrompt = (promptId, baseCount = 1) => {
    setPromptCounts((prev) => {
      const current = prev[promptId] ?? baseCount;
      const next = { ...prev, [promptId]: current + 1 };
      try {
        localStorage.setItem('desk-prompt-counts', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <div className="desk-ambient min-h-screen transition-colors">
      <ThemeToggle
        theme={theme}
        onToggle={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="mx-auto max-w-[1400px] px-5 pt-6 sm:px-10 lg:px-14 sm:pt-12">
        {activeView === 'desk' && (
          <DeskHome
            onNavigate={navigateTo}
            onOpenPalette={() => setPaletteOpen(true)}
          />
        )}

        {activeView === 'projects' && (
          <ProjectsView
            onBack={() => navigateTo('desk')}
            initialSelectedId={focusItemId}
          />
        )}

        {activeView === 'vault' && (
          <VaultView
            onBack={() => navigateTo('desk')}
            openCounts={vaultCounts}
            onOpenNote={handleOpenVaultNote}
            initialSelectedId={focusItemId}
          />
        )}

        {activeView === 'prompts' && (
          <PromptsView
            onBack={() => navigateTo('desk')}
            copyCounts={promptCounts}
            onCopyPrompt={handleCopyPrompt}
            initialSelectedId={focusItemId}
          />
        )}

        {activeView === 'ritual' && (
          <RitualView
            onBack={() => navigateTo('desk')}
            initialExpandedId={focusItemId}
          />
        )}

        {activeView === 'whats-new' && (
          <WhatsNewView onBack={() => navigateTo('desk')} />
        )}

        <DeskFooter activeView={activeView} onNavigate={navigateTo} />
      </main>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectResult={(view, id) => navigateTo(view, id)}
      />
    </div>
  );
}
