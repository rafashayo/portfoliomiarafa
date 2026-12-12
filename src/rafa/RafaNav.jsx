import { useEffect, useState } from 'react';
import { asset } from '../lib.jsx';
import { rafaSections } from '../data.js';

export default function RafaNav() {
  const [active, setActive] = useState(rafaSections[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    rafaSections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <nav className="r-nav" aria-label="Secciones de Rafa">
      {rafaSections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'on' : undefined} aria-current={active === s.id ? 'true' : undefined}>
          <img src={asset(s.icon)} alt="" /><span>{s.label}</span>
        </a>
      ))}
    </nav>
  );
}
