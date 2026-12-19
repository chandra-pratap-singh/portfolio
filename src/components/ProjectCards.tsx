import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import type { PointerEvent } from 'react';

type Project = {
  id: string; title: string; kind: string; overview: string; technical: string;
  metrics: string[]; tags: string[]; href?: string;
};

function Card({ p, index, featured }: { p: Project; index: number; featured: boolean }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const ry = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const spot = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, color-mix(in oklch, var(--accent) 22%, transparent), transparent 65%)`;
  const fine = typeof matchMedia !== 'undefined' && matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    ry.set((x - 0.5) * 10); rx.set(-(y - 0.5) * 10);
    gx.set(x * 100); gy.set(y * 100);
  };
  const onLeave = () => { rx.set(0); ry.set(0); };

  const Wrapper = p.href ? 'a' : 'div';
  const linkProps = p.href ? { href: p.href, target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`glass group relative overflow-hidden ${featured ? 'md:col-span-2' : ''}`}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: spot }} />
      <Wrapper {...linkProps} className="relative block h-full p-7 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">{String(index + 1).padStart(2, '0')} · {p.kind}</p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">{p.title}</h3>
          </div>
          {p.href && (
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
            </span>
          )}
        </div>
        <p className="mt-4 max-w-2xl text-muted">{p.overview}</p>
        <p className="mt-3 max-w-2xl text-muted"><span className="font-semibold text-fg">Tech specs: </span>{p.technical}</p>
        <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-semibold">
          {p.metrics.map((m) => (
            <li key={m} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />{m}</li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
          {p.tags.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        {p.href && <span className="sr-only"> (opens GitHub repository in a new tab)</span>}
      </Wrapper>
    </motion.article>
  );
}

export default function ProjectCards({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((p, i) => <Card key={p.id} p={p} index={i} featured={i === 0} />)}
    </div>
  );
}
