import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export const asset = (p) => `${import.meta.env.BASE_URL}assets/${p}`;

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useInView(ref, { threshold = 0.18, rootMargin } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setInView(true); io.disconnect(); }
    }, { threshold, rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, threshold, rootMargin]);
  return inView;
}

export function Reveal({ as: Tag = 'div', className = '', base = 'reveal', delay, children, ...rest }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  const cls = [base, delay ? `d${delay}` : '', className, inView ? 'in' : ''].filter(Boolean).join(' ');
  return <Tag ref={ref} className={cls} {...rest}>{children}</Tag>;
}

export function Spot({ as: Tag = 'div', className = '', ref, children, ...rest }) {
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };
  return <Tag ref={ref} className={`spot ${className}`} onPointerMove={onPointerMove} {...rest}>{children}</Tag>;
}

export function SectionHead({ num, title, comment, id }) {
  return (
    <div className="r-head">
      <span className="sq" /><span className="num">{num}</span>
      <h2 id={id}>{title}</h2>
      <span className="cm">{comment}</span>
    </div>
  );
}

const ToastCtx = createContext(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef();
  const toast = useCallback((m) => {
    setMsg(m); setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 1800);
  }, []);
  return (
    <ToastCtx.Provider value={toast}>
      {children}
      <div className={`toast${show ? ' show' : ''}`} role="status" aria-live="polite">{msg}</div>
    </ToastCtx.Provider>
  );
}

export function CopyEmail({ email, message = '✦ Email copiado', children, ...rest }) {
  const toast = useToast();
  const onClick = (e) => {
    if (!navigator.clipboard) return;
    e.preventDefault();
    navigator.clipboard.writeText(email).then(
      () => toast(message),
      () => { window.location.href = `mailto:${email}`; }
    );
  };
  return <a href={`mailto:${email}`} onClick={onClick} {...rest}>{children}</a>;
}

export function ExtLink({ href, className = '', children, ...rest }) {
  if (!href) return <a className={`${className} is-off`.trim()} aria-disabled="true" {...rest}>{children}</a>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className || undefined} {...rest}>{children}</a>;
}
