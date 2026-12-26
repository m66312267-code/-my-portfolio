import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { ReactNode, useEffect, useRef, useState } from 'react';

export const FadeIn = ({ children, delay = 0, duration = 0.7, x = 0, y = 30, className = '' }:
  { children: ReactNode; delay?: number; duration?: number; x?: number; y?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, x, y }} whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: '50px', amount: 0 }} transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}>{children}</motion.div>
);

export const ContactButton = () => (
  <a href="https://wa.me/201063786533" target="_blank" rel="noopener"
    className="inline-block rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base"
    style={{ background: 'linear-gradient(123deg,#18011F 7%,#B600A8 37%,#7621B0 72%,#BE4C00 100%)', boxShadow: '0 4px 4px rgba(181,1,167,.25), inset 4px 4px 12px #7721B1', outline: '2px solid #fff', outlineOffset: -3 }}>Contact Me</a>
);

export function Magnet({ children, padding = 150, strength = 3 }: { children: ReactNode; padding?: number; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, set] = useState({ x: 0, y: 0, on: false });
  useEffect(() => {
    const move = (e: MouseEvent) => {
      const r = ref.current!.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      const on = Math.abs(x) < r.width / 2 + padding && Math.abs(y) < r.height / 2 + padding;
      set(on ? { x: x / strength, y: y / strength, on } : { x: 0, y: 0, on });
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [padding, strength]);
  return <div ref={ref} style={{ transform: `translate3d(${s.x}px,${s.y}px,0)`, transition: s.on ? 'transform .3s ease-out' : 'transform .6s ease-in-out', willChange: 'transform' }}>{children}</div>;
}

const Char = ({ c, p, range }: { c: string; p: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(p, range, [0.2, 1]);
  return <span className="relative"><span className="invisible">{c}</span><motion.span className="absolute left-0 top-0" style={{ opacity }}>{c}</motion.span></span>;
};
export function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.2'] });
  let i = 0;
  return (
    <p ref={ref} aria-label={text} className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px]" style={{ fontSize: 'clamp(1rem,2vw,1.35rem)' }}>
      {text.split(' ').map((w, k) => (
        <span key={k}><span className="inline-block">{[...w].map((c, j) => { const n = i++; return <Char key={j} c={c} p={scrollYProgress} range={[n / text.length, (n + 1) / text.length]} />; })}</span> </span>
      ))}
    </p>
  );
}
