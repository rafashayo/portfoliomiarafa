import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib.jsx';

const pages = [
  { id: 'mia', label: '✦ Mia', href: './' },
  { id: 'rafa', label: '</> Rafa', href: './rafa.html' },
];

export default function Switcher({ page }) {
  const [active, setActive] = useState(page);
  const [pill, setPill] = useState({ width: 0, x: 0 });
  const links = useRef({});

  useEffect(() => {
    const restore = (e) => {
      if (!e.persisted) return;
      document.body.classList.remove('leaving');
      document.body.dataset.active = page;
      setActive(page);
    };
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, [page]);

  useLayoutEffect(() => {
    const place = () => {
      const a = links.current[active];
      if (a) setPill({ width: a.offsetWidth, x: a.offsetLeft - 5 });
    };
    place();
    document.fonts?.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [active]);

  const go = (e, p) => {
    if (p.id === page) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (prefersReducedMotion() || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setActive(p.id);
    document.body.dataset.active = p.id;
    document.body.classList.add('leaving');
    setTimeout(() => { window.location.href = p.href; }, 380);
  };

  return (
    <nav className="switcher" aria-label="Elegir portfolio">
      <span className="pill" aria-hidden="true" style={{ width: pill.width, transform: `translateX(${pill.x}px)` }} />
      {pages.map((p) => (
        <a key={p.id} href={p.href} data-to={p.id} aria-current={p.id === page ? 'page' : undefined}
          ref={(el) => { links.current[p.id] = el; }} onClick={(e) => go(e, p)}>
          {p.label}
        </a>
      ))}
    </nav>
  );
}
