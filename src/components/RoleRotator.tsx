import { useEffect, useState } from 'react';

export default function RoleRotator({ roles }: { roles: string[] }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(roles[0]);
  const [del, setDel] = useState(false);
  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduce) {
      const t = setInterval(() => { setI((n) => (n + 1) % roles.length); }, 3000);
      return () => clearInterval(t);
    }
  }, [reduce, roles.length]);

  useEffect(() => { if (reduce) setText(roles[i]); }, [i, reduce, roles]);

  useEffect(() => {
    if (reduce) return;
    const full = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (!del && text === full) t = setTimeout(() => setDel(true), 1900);
    else if (del && text === '') { setDel(false); setI((n) => (n + 1) % roles.length); }
    else t = setTimeout(() => setText(del ? full.slice(0, text.length - 1) : full.slice(0, text.length + 1)), del ? 28 : 55);
    return () => clearTimeout(t);
  }, [text, del, i, roles, reduce]);

  return (
    <p className="font-mono text-base sm:text-lg text-muted min-h-[1.75rem]">
      <span className="text-accent">&gt; </span>
      <span aria-live="off" className="caret">{text}</span>
    </p>
  );
}
