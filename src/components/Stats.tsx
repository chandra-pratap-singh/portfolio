import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

type Stat = { value: number; suffix: string; label: string; note: string };

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(to); return; }
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const start = performance.now(), dur = 1600;
      const tick = (t: number) => {
        const p = Math.min((t - start) / dur, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);

  return <span ref={ref}>{n.toLocaleString('en-US')}{suffix}</span>;
}

export default function Stats({ stats }: { stats: Stat[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <motion.li
          key={s.label}
          className="glass p-6"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: i * 0.09 }}
        >
          <p className="gradient-text font-display text-5xl font-bold tracking-tight">
            <CountUp to={s.value} suffix={s.suffix} />
          </p>
          <p className="mt-3 font-semibold">{s.label}</p>
          <p className="mt-1 text-sm text-muted">{s.note}</p>
        </motion.li>
      ))}
    </ul>
  );
}
