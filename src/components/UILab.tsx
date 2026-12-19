import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const SWATCHES = [
  { name: 'Violet', hue: 285 },
  { name: 'Indigo', hue: 265 },
  { name: 'Cyan', hue: 215 },
  { name: 'Emerald', hue: 160 },
  { name: 'Amber', hue: 75 },
  { name: 'Rose', hue: 10 },
];

function ThemeLab() {
  const [hue, setHue] = useState(270);
  useEffect(() => {
    const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hue'));
    if (!Number.isNaN(h)) setHue(h);
  }, []);
  const apply = (h: number) => {
    setHue(h);
    document.documentElement.style.setProperty('--hue', String(h));
    try { localStorage.setItem('hue', String(h)); } catch {}
  };
  return (
    <div className="glass p-7">
      <p className="eyebrow">01 · Design tokens</p>
      <h3 className="mt-3 font-display text-2xl font-bold">Live-retheme the whole site</h3>
      <p className="mt-2 text-muted">
        Every color here derives from one OKLCH hue variable. Drag the slider or pick a preset and watch it ripple through the page, no rebuild needed.
      </p>
      <div className="mt-6 flex flex-wrap gap-3" role="group" aria-label="Accent presets">
        {SWATCHES.map((s) => (
          <button
            key={s.name}
            onClick={() => apply(s.hue)}
            aria-label={`${s.name} accent`}
            aria-pressed={Math.abs(hue - s.hue) < 1}
            className="h-10 w-10 rounded-full border-2 transition-transform hover:scale-110"
            style={{ background: `oklch(0.75 0.17 ${s.hue})`, borderColor: Math.abs(hue - s.hue) < 1 ? 'var(--fg)' : 'transparent' }}
          />
        ))}
      </div>
      <label className="mt-6 block text-sm font-medium" htmlFor="hue">
        Hue <span className="font-mono text-muted">{Math.round(hue)}°</span>
      </label>
      <input
        id="hue" type="range" min={0} max={360} value={hue}
        onChange={(e) => apply(Number(e.target.value))}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full"
        style={{ background: 'linear-gradient(90deg,' + Array.from({ length: 13 }, (_, i) => `oklch(0.75 0.17 ${i * 30})`).join(',') + ')' }}
      />
      <div className="mt-6 flex flex-wrap gap-3">
        <span className="btn btn-primary" aria-hidden="true">Primary</span>
        <span className="btn btn-ghost" aria-hidden="true">Ghost</span>
        <span className="chip" aria-hidden="true">chip.tsx</span>
      </div>
    </div>
  );
}

function VitalsLab() {
  const [after, setAfter] = useState(true);
  const bundle = after ? 68 : 100;
  return (
    <div className="glass p-7">
      <p className="eyebrow">02 · Performance</p>
      <h3 className="mt-3 font-display text-2xl font-bold">Before / after: bundle size</h3>
      <p className="mt-2 text-muted">A 32% smaller bundle on the Earner Platform, from code splitting and asset compression. Toggle to compare.</p>

      <div role="group" aria-label="Compare before and after" className="mt-6 inline-flex rounded-full border border-line p-1">
        {[false, true].map((v) => (
          <button
            key={String(v)}
            onClick={() => setAfter(v)}
            aria-pressed={after === v}
            className="relative rounded-full px-5 py-2 text-sm font-semibold"
          >
            {after === v && <motion.span layoutId="seg" className="absolute inset-0 rounded-full" style={{ background: 'linear-gradient(100deg,var(--accent),var(--accent2))' }} transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
            <span className="relative" style={{ color: after === v ? 'var(--on-accent)' : 'inherit' }}>{v ? 'After' : 'Before'}</span>
          </button>
        ))}
      </div>

      <div className="mt-7">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-medium">Bundle size (relative)</span>
          <span className="font-display text-3xl font-bold tabular-nums" aria-live="polite">{bundle}%</span>
        </div>
        <div className="mt-3 h-3 rounded-full bg-line" role="img" aria-label={`Bundle size ${bundle} percent of original`}>
          <motion.div className="h-full rounded-full" style={{ background: 'linear-gradient(90deg,var(--accent),var(--accent2))' }} animate={{ width: `${bundle}%` }} transition={{ type: 'spring', stiffness: 120, damping: 18 }} />
        </div>
        <p className="mt-2 text-xs text-muted">Original = 100%. After optimization = 68%.</p>
      </div>
    </div>
  );
}

function A11yLab() {
  const [on, setOn] = useState(false);
  return (
    <div className="glass p-7 lg:col-span-2">
      <p className="eyebrow">03 · Accessibility</p>
      <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h3 className="font-display text-2xl font-bold">Built to be used by everyone</h3>
          <p className="mt-2 text-muted">
            This site is keyboard navigable, has visible focus states, respects reduced-motion, supports light and dark themes, and is built with semantic landmarks. Press <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">Tab</kbd> anywhere, or <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-xs">⌘/Ctrl K</kbd> for the command palette.
          </p>
        </div>
        <button
          role="switch" aria-checked={on} onClick={() => setOn((v) => !v)}
          className="flex shrink-0 items-center gap-3 rounded-full border border-line px-4 py-3 text-sm font-semibold"
        >
          <span className="relative h-6 w-11 rounded-full transition-colors" style={{ background: on ? 'var(--accent)' : 'var(--line)' }}>
            <motion.span className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow" animate={{ left: on ? 22 : 2 }} transition={{ type: 'spring', stiffness: 500, damping: 30 }} />
          </span>
          {on ? 'Accessible switch: ON' : 'Accessible switch: OFF'}
        </button>
      </div>
    </div>
  );
}

export default function UILab() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <ThemeLab />
      <VitalsLab />
      <A11yLab />
    </div>
  );
}
