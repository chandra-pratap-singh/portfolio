import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Cmd = { id: string; label: string; hint: string; run: () => void };
type Props = {
  email: string; github: string; linkedin: string; cv: string;
  sections: { id: string; label: string }[];
};

export default function CommandPalette({ email, github, linkedin, cv, sections }: Props) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const [toast, setToast] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const opener = useRef<Element | null>(null);

  const close = useCallback(() => { setOpen(false); setQ(''); setIdx(0); (opener.current as HTMLElement | null)?.focus?.(); }, []);

  const cmds: Cmd[] = useMemo(() => [
    ...sections.map((s) => ({ id: 'go-' + s.id, label: `Go to ${s.label}`, hint: 'Navigate', run: () => { location.hash = s.id; } })),
    { id: 'theme', label: 'Toggle light / dark theme', hint: 'Appearance', run: () => (document.querySelector('[data-theme-toggle]') as HTMLElement | null)?.click() },
    { id: 'email', label: 'Copy email address', hint: 'Contact', run: async () => { try { await navigator.clipboard.writeText(email); setToast('Email copied'); } catch { setToast(email); } setTimeout(() => setToast(''), 2200); } },
    { id: 'cv', label: 'Download CV (PDF)', hint: 'Resume', run: () => { const a = document.createElement('a'); a.href = cv; a.download = ''; a.click(); } },
    { id: 'gh', label: 'Open GitHub', hint: 'External', run: () => window.open(github, '_blank', 'noopener') },
    { id: 'li', label: 'Open LinkedIn', hint: 'External', run: () => window.open(linkedin, '_blank', 'noopener') },
  ], [sections, email, github, linkedin, cv]);

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase().trim()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        opener.current = document.activeElement;
        setOpen((o) => !o);
      }
    };
    const onOpen = () => { opener.current = document.activeElement; setOpen(true); };
    addEventListener('keydown', onKey);
    addEventListener('open-palette', onOpen);
    return () => { removeEventListener('keydown', onKey); removeEventListener('open-palette', onOpen); };
  }, []);

  useEffect(() => { if (open) setTimeout(() => input.current?.focus(), 30); }, [open]);
  useEffect(() => setIdx(0), [q]);

  const run = (c?: Cmd) => { if (!c) return; close(); setTimeout(c.run, 50); };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => (i + 1) % Math.max(list.length, 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => (i - 1 + list.length) % Math.max(list.length, 1)); }
    else if (e.key === 'Enter') { e.preventDefault(); run(list[idx]); }
    else if (e.key === 'Tab') { e.preventDefault(); input.current?.focus(); }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-start justify-center bg-black/55 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <motion.div
              role="dialog" aria-modal="true" aria-label="Command palette"
              className="glass w-full max-w-xl overflow-hidden shadow-2xl"
              style={{ background: 'color-mix(in oklch, var(--bg) 88%, transparent)' }}
              initial={{ scale: 0.96, y: -10, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.97, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              onKeyDown={onKeyDown}
            >
              <input
                ref={input} value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Type a command or search…"
                role="combobox" aria-expanded="true" aria-controls="cmd-list" aria-activedescendant={list[idx] ? 'cmd-' + list[idx].id : undefined}
                className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
              />
              <ul id="cmd-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
                {list.length === 0 && <li className="px-4 py-6 text-center text-sm text-muted">No matching commands</li>}
                {list.map((c, i) => (
                  <li
                    key={c.id} id={'cmd-' + c.id} role="option" aria-selected={i === idx}
                    onMouseEnter={() => setIdx(i)} onClick={() => run(c)}
                    className="flex cursor-pointer items-center justify-between gap-4 rounded-lg px-4 py-3 text-sm"
                    style={{ background: i === idx ? 'color-mix(in oklch, var(--accent) 18%, transparent)' : 'transparent' }}
                  >
                    <span className="font-medium">{c.label}</span>
                    <span className="font-mono text-xs text-muted">{c.hint}</span>
                  </li>
                ))}
              </ul>
              <div className="flex gap-4 border-t border-line px-5 py-2.5 font-mono text-xs text-muted">
                <span>↑↓ navigate</span><span>↵ select</span><span>esc close</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-6 left-1/2 z-[90] -translate-x-1/2">
        {toast && <div className="glass px-5 py-2.5 text-sm font-semibold">{toast}</div>}
      </div>
    </>
  );
}
