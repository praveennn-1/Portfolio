import React, { useRef, useState } from 'react';
import { Check, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const DRAWERS = [
  {
    id: 'vault',
    title: 'Vault',
    desc: 'Notes, cheatsheets and curated tools worth keeping.',
  },
  {
    id: 'prompts',
    title: 'Prompts',
    desc: 'AI prompts tested in real engineering work.',
  },
  {
    id: 'ritual',
    title: 'Ritual',
    desc: 'Weekly build-in-public engineering notes.',
  },
  {
    id: 'projects',
    title: 'Projects',
    desc: "Things I've shipped, open source and otherwise.",
  },
];

const FIND_ME_TAGS = [
  {
    kind: 'GITHUB',
    handle: 'praveennn-1',
    desc: 'Open source, MERN & Java builds.',
    href: PROFILE.github,
    external: true,
  },
  {
    kind: 'EMAIL',
    handle: 'yngpraveen@gmail.com',
    desc: 'Direct line for internships & collabs.',
    href: `mailto:${PROFILE.email}`,
    external: false,
  },
  {
    kind: 'COLLEGE',
    handle: 'JJCET · B.E. CSE',
    desc: 'Trichy · Expected graduation 2029.',
    view: 'whats-new',
  },
  {
    kind: 'CREDENTIALS',
    handle: 'AWS · Oracle · Claude',
    desc: 'Cloud, database & AI certifications.',
    view: 'whats-new',
  },
];

const NOW_PILLS = [
  { label: 'Shipping arbor-kk', view: 'projects', itemId: 'arbor-kk' },
  { label: 'Refining skillswap', view: 'projects', itemId: 'skillswap' },
  { label: 'Collecting prompts', view: 'prompts', itemId: null },
];

const INITIAL_DESK_POSITIONS = {
  arbor: { x: 2.5, y: 28, rotate: -3.2 },
  skillswap: { x: 11, y: 178, rotate: 2.2 },
  search: { x: 28, y: 24, rotate: -1.2 },
  polaroid: { x: 41, y: 155, rotate: -1.5 },
  hatPlatform: { x: 23.5, y: 175, rotate: 2 },
  hatCreator: { x: 70.5, y: 34, rotate: 2.6 },
  hatClient: { x: 70, y: 285, rotate: -2.1 },
  hatFounder: { x: 66.5, y: 412, rotate: 1.8 },
  hatLead: { x: 4.5, y: 350, rotate: -2.4 },
  stackWeb: { x: 76, y: 182, rotate: 2.2 },
  stackAi: { x: 21.5, y: 320, rotate: -2.1 },
  stackMobile: { x: 8, y: 525, rotate: 1.8 },
  stackCloud: { x: 29.5, y: 510, rotate: -1.6 },
  stackLang: { x: 52, y: 516, rotate: 1.7 },
  stackBackend: { x: 75, y: 504, rotate: -2.2 },
};

export default function DeskHome({ onNavigate, onOpenPalette }) {
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [positions, setPositions] = useState(INITIAL_DESK_POSITIONS);
  const [zOrder, setZOrder] = useState(['polaroid', 'search']);
  const boardRef = useRef(null);
  const dragRef = useRef(null);

  const cloneCommand =
    'git clone https://github.com/praveennn-1/Smart-Tree-Alert-and-Remote-Surveillance.git';

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(cloneCommand);
      setCopiedCmd(true);
      setTimeout(() => setCopiedCmd(false), 1800);
    } catch {
      setCopiedCmd(false);
    }
  };

  const bringToFront = (id) => {
    setZOrder((prev) => [...prev.filter((item) => item !== id), id]);
  };

  const handlePointerDown = (id, e) => {
    if (e.target.closest('button, input, a')) return;
    bringToFront(id);
    const current = positions[id];
    dragRef.current = {
      id,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current || !boardRef.current) return;
    const { id, startX, startY, origX, origY } = dragRef.current;
    const rect = boardRef.current.getBoundingClientRect();
    const dxPct = ((e.clientX - startX) / rect.width) * 100;
    const dy = e.clientY - startY;
    const maxXPct = Math.max(12, ((rect.width - 190) / rect.width) * 100);
    const maxY = Math.max(0, rect.height - 120);
    const nextX = Math.min(Math.max(1, origX + dxPct), maxXPct);
    const nextY = Math.min(Math.max(8, origY + dy), maxY);
    setPositions((prev) => ({
      ...prev,
      [id]: { ...prev[id], x: nextX, y: nextY },
    }));
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const zIndexFor = (id) => 10 + Math.max(0, zOrder.indexOf(id));

  return (
    <div className="space-y-10">
      {/* HERO & DRAWERS ROW (Matching Image 1) */}
      <section className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-start pt-2">
        {/* Left Hero Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-1.5 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[var(--accent-peach)]" />
            <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]">
              {PROFILE.name}
            </span>
          </div>

          <h1 className="text-4xl sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.06] text-[var(--text-primary)]">
            CS Engineer,
            <span className="block text-[var(--accent-peach)]">
              building in public.
            </span>
          </h1>

          <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            This is my desk on the internet — the full-stack tools I&apos;m making,
            the prompts I keep reaching for, and the engineering notes on what&apos;s
            actually working.
          </p>

          <p className="font-hand text-xl italic leading-snug text-[var(--accent-peach)]">
            still figuring it out — writing it down anyway
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="font-hand text-xl italic text-[var(--text-muted)] mr-1">
              Now
            </span>
            {NOW_PILLS.map((pill) => (
              <button
                key={pill.label}
                type="button"
                onClick={() => onNavigate(pill.view, pill.itemId)}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-peach)]" />
                <span>{pill.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--bg-cream)] px-5 py-2.5 text-xs sm:text-sm font-bold text-[var(--ink-cream)] shadow-sm transition hover:-translate-y-0.5"
            >
              <span>Explore my GitHub</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        {/* Right Drawers & Luggage Tags Column */}
        <div className="lg:col-span-7 space-y-7">
          {/* In the drawers */}
          <div>
            <div className="mb-3 flex items-baseline gap-2.5">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                In the drawers
              </h2>
              <span className="font-hand text-lg italic text-[var(--accent-peach)]">
                the rest of the desk
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DRAWERS.map((drawer) => (
                <button
                  key={drawer.id}
                  type="button"
                  onClick={() => onNavigate(drawer.id)}
                  className="group relative pt-2.5 text-left"
                >
                  {/* Folder tab */}
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-3 w-12 rounded-t-md bg-[var(--bg-khaki)] border-t border-l border-r border-white/10 transition group-hover:bg-[var(--bg-khaki-hover)]"
                  />
                  <div className="drawer-folder flex h-36 flex-col justify-between rounded-b-xl rounded-tr-xl p-3.5 text-[#F2EFE9] html-light:text-[#211F1B]">
                    <div>
                      <div className="font-hand text-[26px] leading-none italic font-semibold text-[var(--accent-sage)]">
                        {drawer.title}
                      </div>
                      <p className="mt-1.5 text-[11px] leading-snug text-[var(--text-primary)]/80">
                        {drawer.desc}
                      </p>
                    </div>
                    <span className="text-[11px] font-medium text-[var(--text-primary)]/90 group-hover:underline">
                      Open the drawer →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Where to find me (Luggage tags) */}
          <div>
            <div className="mb-3 flex items-baseline gap-2.5">
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Where to find me
              </h2>
              <span className="font-hand text-lg italic text-[var(--accent-peach)]">
                tags on the bag by the door
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {FIND_ME_TAGS.map((tag) => {
                const TagWrapper = tag.href ? 'a' : 'button';
                const extraProps = tag.href
                  ? {
                      href: tag.href,
                      target: tag.external ? '_blank' : undefined,
                      rel: tag.external ? 'noopener noreferrer' : undefined,
                    }
                  : {
                      type: 'button',
                      onClick: () => onNavigate(tag.view, tag.itemId),
                    };

                return (
                  <TagWrapper
                    key={tag.kind}
                    {...extraProps}
                    className="luggage-tag flex items-center gap-3 rounded-r-xl py-3 pl-5 pr-4 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border-2 border-[var(--accent-peach)]/80 bg-[var(--bg-desk)]"
                    />
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-peach)]">
                        {tag.kind}
                      </div>
                      <div className="truncate text-sm font-bold text-[var(--text-primary)]">
                        {tag.handle}
                      </div>
                      <div className="truncate text-[11px] text-[var(--text-primary)]/75">
                        {tag.desc}
                      </div>
                    </div>
                  </TagWrapper>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED CREAM BANNER (Matching Image 2) */}
      <section className="rounded-2xl bg-[var(--bg-cream)] px-6 py-5 text-[var(--ink-cream)] shadow-md">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] opacity-70">
              FEATURED BUILD · KKH-42
            </div>
            <h2 className="mt-1 text-lg sm:text-xl font-extrabold tracking-tight">
              arbor-kk, dual-channel tree governance &amp; edge alert desk
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed opacity-80">
              Unifies Revenue &amp; Forest tree-felling workflows with MongoDB 2dsphere
              spatial checks and HMAC-SHA256 ESP32-CAM sensor telemetry over Socket.IO.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('projects', 'arbor-kk')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-cream)] px-4 py-2 text-xs font-bold text-[var(--bg-cream)] transition hover:opacity-90"
            >
              <span>Inspect ARBOR-KK</span>
              <span aria-hidden="true">↗</span>
            </button>

            <div className="flex items-center gap-2 rounded-full border border-current/20 bg-black/5 py-1 pl-3.5 pr-1">
              <code className="max-w-[190px] sm:max-w-[230px] truncate font-mono text-[11px] opacity-80">
                git clone .../Smart-Tree-Alert...
              </code>
              <button
                type="button"
                onClick={handleCopyCommand}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-cream)] px-3 py-1 text-[11px] font-bold text-[var(--bg-cream)] transition hover:opacity-90"
              >
                {copiedCmd ? (
                  <>
                    <Check className="h-3 w-3" />
                    <span>Copied</span>
                  </>
                ) : (
                  <span>Copy</span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                boardRef.current?.scrollIntoView({ behavior: 'smooth' })
              }
              className="text-xs font-semibold underline underline-offset-4 opacity-85 hover:opacity-100"
            >
              See what&apos;s on the desk ↓
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DESK BOARD HEADER (Matching Image 2/3) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <p className="font-hand text-xl italic text-[var(--text-muted)]">
            drag things around, double-click to read one
          </p>
          <button
            type="button"
            onClick={() => setPositions(INITIAL_DESK_POSITIONS)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-strong)]"
          >
            Tidy the desk
          </button>
        </div>

        {/* Desktop Draggable Canvas */}
        <div
          ref={boardRef}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative hidden md:block h-[640px] w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-inner select-none"
        >
          {/* Sticky Note 1: arbor-kk */}
          <DeskItem
            id="arbor"
            pos={positions.arbor}
            z={zIndexFor('arbor')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('projects', 'arbor-kk')}
            className="w-40 cursor-grab active:cursor-grabbing rounded-sm bg-[var(--bg-clay)] p-3.5 text-[#F2EFE9] shadow-md border border-white/10"
          >
            <div className="font-mono text-[9px] uppercase tracking-wider opacity-75">
              OPEN SOURCE
            </div>
            <div className="mt-1 font-serif text-base italic font-bold">
              arbor-kk
            </div>
            <p className="mt-1 text-[11px] leading-snug opacity-85">
              Dual-channel tree-felling permits &amp; edge sensor alerts...
            </p>
          </DeskItem>

          {/* Sticky Note 2: skillswap */}
          <DeskItem
            id="skillswap"
            pos={positions.skillswap}
            z={zIndexFor('skillswap')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('projects', 'skillswap')}
            className="w-40 cursor-grab active:cursor-grabbing rounded-sm bg-[var(--bg-khaki)] p-3.5 text-[var(--text-primary)] shadow-md border border-white/10"
          >
            <div className="font-mono text-[9px] uppercase tracking-wider opacity-75">
              FULL STACK
            </div>
            <div className="mt-1 font-serif text-base italic font-bold">
              skillswap
            </div>
            <p className="mt-1 text-[11px] leading-snug opacity-85">
              9-branch engineering skill exchange with 100-pt matching...
            </p>
          </DeskItem>

          {/* Search Card */}
          <DeskItem
            id="search"
            pos={positions.search}
            z={zIndexFor('search')}
            onPointerDown={handlePointerDown}
            className="w-[380px] cursor-grab active:cursor-grabbing rounded-lg border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 shadow-lg"
          >
            <span
              aria-hidden="true"
              className="mx-auto mb-1.5 block h-2.5 w-2.5 rounded-full bg-[var(--accent-peach)]"
            />
            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              SEARCH
            </div>
            <div className="mt-0.5 text-sm font-bold text-[var(--text-primary)]">
              Looking for something?
            </div>
            <button
              type="button"
              onClick={onOpenPalette}
              className="mt-2.5 flex w-full items-center justify-between rounded-lg border border-[var(--accent-blue)]/55 bg-[var(--bg-inset)] px-3 py-2 text-left text-xs text-[var(--text-muted)] transition hover:border-[var(--accent-blue)]"
            >
              <span className="flex items-center gap-2">
                <Search className="h-3.5 w-3.5" />
                <span>Search the vault, prompts &amp; ritual...</span>
              </span>
              <span className="flex items-center gap-1">
                <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                  ⌘
                </kbd>
                <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                  K
                </kbd>
              </span>
            </button>
          </DeskItem>

          {/* Central Taped Polaroid */}
          <DeskItem
            id="polaroid"
            pos={positions.polaroid}
            z={zIndexFor('polaroid')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('whats-new')}
            className="group w-56 cursor-grab active:cursor-grabbing"
          >
            <div className="polaroid-sway relative rounded-sm bg-[#2D2A24] p-3 pb-4 shadow-xl border border-white/10 transition-transform duration-200 ease-out group-hover:scale-[1.02]">
              <span
                aria-hidden="true"
                className="masking-tape absolute -top-3 left-1/2 z-10 h-5 w-14 -translate-x-1/2 -rotate-2 rounded-[2px]"
              />
              <div className="relative overflow-hidden bg-[#EFECE6] p-1.5">
                <div className="relative h-44 w-full overflow-hidden">
                  <img
                    src="/images/praveen-photo.jpg"
                    alt="Praveen S desk portrait"
                    draggable={false}
                    className="photo-animate h-full w-full object-cover object-top saturate-[0.92] contrast-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="film-grain-overlay pointer-events-none absolute -inset-6"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(37,35,31,0.35)]"
                  />
                </div>
              </div>
              <p className="mt-2.5 whitespace-nowrap text-center font-hand text-[21px] italic text-[#F2EFE9]">
                that&apos;s me —{' '}
                <span className="font-semibold text-[var(--accent-peach)]">
                  Praveen S
                </span>
              </p>
            </div>
          </DeskItem>

          {/* Pinned HAT I WEAR Cards */}
          <HatCard
            id="hatPlatform"
            pos={positions.hatPlatform}
            z={zIndexFor('hatPlatform')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('projects')}
            title="Full-Stack Builder"
            desc="MERN, MySQL & Java Servlets backends built cleanly from scratch."
          />
          <HatCard
            id="hatCreator"
            pos={positions.hatCreator}
            z={zIndexFor('hatCreator')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('prompts')}
            title="AI Engineer"
            desc="Claude API, Gemini 1.5 Flash & structured RTFM prompt workflows."
          />
          <HatCard
            id="hatClient"
            pos={positions.hatClient}
            z={zIndexFor('hatClient')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('projects', 'praveenmart')}
            title="Systems Architect"
            desc="Layered MVC, HikariCP pooling, RBAC & tamper-evident audit trails."
          />
          <HatCard
            id="hatFounder"
            pos={positions.hatFounder}
            z={zIndexFor('hatFounder')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('whats-new')}
            title="CS Undergrad '29"
            desc="JJCET Trichy · AWS, Oracle OCI & Infosys Springboard certified."
          />
          <HatCard
            id="hatLead"
            pos={positions.hatLead}
            z={zIndexFor('hatLead')}
            onPointerDown={handlePointerDown}
            onDoubleClick={() => onNavigate('projects', 'smart-helmet')}
            title="Hardware Tinkerer"
            desc="Smart Helmet safety vision, obstacle Blind Stick & Bluetooth IoT."
          />

          {/* Dashed STACK Blueprint Cards */}
          <StackCard
            id="stackWeb"
            pos={positions.stackWeb}
            z={zIndexFor('stackWeb')}
            onPointerDown={handlePointerDown}
            label="WEB"
            items="React 19 · Vite · Tailwind"
          />
          <StackCard
            id="stackAi"
            pos={positions.stackAi}
            z={zIndexFor('stackAi')}
            onPointerDown={handlePointerDown}
            label="AI"
            items="Claude · Gemini · RTFM Prompts"
          />
          <StackCard
            id="stackMobile"
            pos={positions.stackMobile}
            z={zIndexFor('stackMobile')}
            onPointerDown={handlePointerDown}
            label="DATABASE"
            items="MongoDB · MySQL 8 · Firestore"
          />
          <StackCard
            id="stackCloud"
            pos={positions.stackCloud}
            z={zIndexFor('stackCloud')}
            onPointerDown={handlePointerDown}
            label="CLOUD"
            items="AWS · Oracle OCI · Docker"
          />
          <StackCard
            id="stackLang"
            pos={positions.stackLang}
            z={zIndexFor('stackLang')}
            onPointerDown={handlePointerDown}
            label="LANGUAGES"
            items="Java · C · C++ · JavaScript"
          />
          <StackCard
            id="stackBackend"
            pos={positions.stackBackend}
            z={zIndexFor('stackBackend')}
            onPointerDown={handlePointerDown}
            label="BACKEND"
            items="Node · Express · Servlets 4.0"
          />
        </div>

        {/* Mobile Fallback Grid (< md) */}
        <div className="grid gap-3 md:hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
          <div className="flex items-center gap-3 rounded-xl bg-[#2D2A24] p-3">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded bg-[#EFECE6] p-0.5">
              <img
                src="/images/praveen-photo.jpg"
                alt="Praveen S desk portrait"
                className="photo-animate h-full w-full rounded-sm object-cover object-top saturate-[0.92] contrast-[1.05]"
              />
              <div
                aria-hidden="true"
                className="film-grain-overlay pointer-events-none absolute -inset-4"
              />
            </div>
            <div>
              <div className="whitespace-nowrap font-hand text-xl italic text-[#F2EFE9]">
                that&apos;s me —{' '}
                <span className="font-semibold text-[var(--accent-peach)]">
                  Praveen S
                </span>
              </div>
              <div className="text-xs text-[#B9B4AA]">
                Full-Stack · AI · Systems · Hardware
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPalette}
            className="flex items-center justify-between rounded-lg border border-[var(--accent-blue)]/50 bg-[var(--bg-card)] px-3.5 py-2.5 text-xs text-[var(--text-muted)]"
          >
            <span className="flex items-center gap-2">
              <Search className="h-3.5 w-3.5" />
              <span>Search the vault, prompts &amp; ritual...</span>
            </span>
            <kbd className="font-mono text-[10px]">⌘ K</kbd>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-lg border border-dashed border-[var(--accent-blue)]/50 bg-[var(--bg-card)]/60 p-3">
              <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                WEB &amp; BACKEND
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--accent-blue)]">
                React · Node · Java Servlets
              </div>
            </div>
            <div className="rounded-lg border border-dashed border-[var(--accent-blue)]/50 bg-[var(--bg-card)]/60 p-3">
              <div className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                CLOUD &amp; AI
              </div>
              <div className="mt-1 text-xs font-medium text-[var(--accent-blue)]">
                AWS · Oracle OCI · Claude API
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function DeskItem({
  id,
  pos,
  z,
  onPointerDown,
  onDoubleClick,
  className,
  children,
}) {
  return (
    <div
      onPointerDown={(e) => onPointerDown(id, e)}
      onDoubleClick={onDoubleClick}
      style={{
        left: `${pos.x}%`,
        transform: `translate3d(0, ${pos.y}px, 0) rotate(${pos.rotate}deg)`,
        zIndex: z,
      }}
      className={`absolute top-0 touch-none ${className}`}
    >
      {children}
    </div>
  );
}

function HatCard({ id, pos, z, onPointerDown, onDoubleClick, title, desc }) {
  return (
    <DeskItem
      id={id}
      pos={pos}
      z={z}
      onPointerDown={onPointerDown}
      onDoubleClick={onDoubleClick}
      className="w-48 cursor-grab active:cursor-grabbing rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] p-3.5 shadow-md"
    >
      <span
        aria-hidden="true"
        className="mx-auto mb-1.5 block h-2.5 w-2.5 rounded-full bg-[var(--accent-peach)]"
      />
      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        HAT I WEAR
      </div>
      <div className="mt-1 border-b border-[var(--accent-peach)]/55 pb-1 text-xs font-bold text-[var(--text-primary)]">
        {title}
      </div>
      <p className="mt-1.5 text-[11px] leading-snug text-[var(--text-secondary)]">
        {desc}
      </p>
    </DeskItem>
  );
}

function StackCard({ id, pos, z, onPointerDown, label, items }) {
  return (
    <DeskItem
      id={id}
      pos={pos}
      z={z}
      onPointerDown={onPointerDown}
      className="w-44 cursor-grab active:cursor-grabbing rounded-lg border border-dashed border-[var(--accent-blue)]/55 bg-[var(--bg-desk)]/85 p-3 shadow-sm"
    >
      <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
        STACK
      </div>
      <div className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
        {label}
      </div>
      <div className="mt-1 text-[11px] leading-snug text-[var(--accent-blue)]">
        {items}
      </div>
    </DeskItem>
  );
}
