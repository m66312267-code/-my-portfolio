import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FadeIn, ContactButton, Magnet, AnimatedText } from './ui';
import { about, services, projects, marquee } from './data';
import './index.css';

const H = 'hero-heading font-black uppercase leading-none tracking-tight text-center';
const big = { fontSize: 'clamp(3rem,12vw,160px)' };
const num = { fontSize: 'clamp(3rem,10vw,140px)' };
const top = 'rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]';
const R = 'rounded-[40px] sm:rounded-[50px] md:rounded-[60px]';

const Hero = () => (
  <section className="h-[100svh] flex flex-col relative" style={{ overflowX: 'clip' }}>
    <FadeIn y={-20}><nav className="flex justify-between px-6 md:px-10 pt-6 md:pt-8 text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem]">
      {[['About', 'about'], ['Price', 'services'], ['Projects', 'projects'], ['Contact', 'about-contact']].map(([l, id]) => <a key={l} href={'#' + id} className="hover:opacity-70 transition-opacity duration-200">{l}</a>)}
    </nav></FadeIn>
    <div className="overflow-hidden"><FadeIn delay={0.15} y={40}><h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[10.5vw] sm:text-[11vw] md:text-[11.5vw] lg:text-[12vw] mt-6 sm:mt-4">Hi, i&apos;m mohamed</h1></FadeIn></div>
    <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px] top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0"><FadeIn delay={0.6}>
      <Magnet><img src="me.png" alt="Mohamed" className="w-full" onError={e => (e.currentTarget.style.display = 'none')} /></Magnet>
    </FadeIn></div>
    <div className="mt-auto flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 relative z-20">
      <FadeIn delay={0.35} y={20}><p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]" style={{ fontSize: 'clamp(.75rem,1.4vw,1.5rem)' }}>a flutter developer driven by building clean and reliable apps</p></FadeIn>
      <FadeIn delay={0.5} y={20}><ContactButton /></FadeIn>
    </div>
  </section>
);

function Marquee() {
  const ref = useRef<HTMLElement>(null);
  const [o, set] = useState(0);
  useEffect(() => {
    const f = () => set((window.scrollY - ref.current!.offsetTop + window.innerHeight) * 0.3);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <section ref={ref} className="pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3 overflow-hidden">
      {[marquee.slice(0, 11), marquee.slice(11)].map((row, r) => (
        <div key={r} className="flex gap-3 justify-center" style={{ transform: `translateX(${r ? -(o - 200) : o - 200}px)`, willChange: 'transform' }}>
          {[...row, ...row, ...row].map((s, i) => <img key={i} src={s} alt="" loading="lazy" className="w-[420px] h-[270px] shrink-0 rounded-2xl object-cover" />)}
        </div>
      ))}
    </section>
  );
}

const D = 'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/';
const deco: [string, string, number, number][] = [
  ['moon_icon.11395d36.png', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] left-[1%] sm:left-[2%] md:left-[4%]', 0.1, -80],
  ['p59_1.4659672e.png', 'w-[100px] sm:w-[140px] md:w-[180px] bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]', 0.25, -80],
  ['lego_icon-1.703bb594.png', 'w-[120px] sm:w-[160px] md:w-[210px] top-[4%] right-[1%] sm:right-[2%] md:right-[4%]', 0.15, 80],
  ['Group_134-1.2e04f3ce.png', 'w-[130px] sm:w-[170px] md:w-[220px] bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]', 0.3, 80],
];
const About = () => (
  <section id="about" className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 gap-16 sm:gap-20 md:gap-24">
    {deco.map(([f, c, d, x]) => <FadeIn key={f} delay={d} x={x} y={0} duration={0.9} className={'absolute pointer-events-none ' + c}><img src={D + f} alt="" /></FadeIn>)}
    <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16 relative">
      <FadeIn y={40}><h2 className={H} style={big}>About me</h2></FadeIn>
      <AnimatedText text={about} />
    </div>
    <div id="about-contact" className="relative"><ContactButton /></div>
  </section>
);

const Services = () => (
  <section id="services" className={'bg-white text-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 ' + top}>
    <h2 className="font-black uppercase text-center leading-none mb-16 sm:mb-20 md:mb-28" style={big}>Services</h2>
    <div className="max-w-5xl mx-auto">
      {services.map(([n, d], i) => (
        <FadeIn key={n} delay={i * 0.1}><div className="flex items-center gap-6 md:gap-12 py-8 sm:py-10 md:py-12 border-b border-[rgba(12,12,12,.15)]">
          <span className="font-black leading-none" style={num}>0{i + 1}</span>
          <div><h3 className="font-medium uppercase" style={{ fontSize: 'clamp(1rem,2.2vw,2.1rem)' }}>{n}</h3>
            <p className="font-light leading-relaxed max-w-2xl opacity-60" style={{ fontSize: 'clamp(.85rem,1.6vw,1.25rem)' }}>{d}</p></div>
        </div></FadeIn>
      ))}
    </div>
  </section>
);

const Shot = ({ src, c }: { src: string; c: string }) => (
  <div className={'overflow-hidden bg-gradient-to-br from-[#1d2430] to-[#3a2148] min-h-0 rounded-2xl md:rounded-[50px] ' + c}>
    <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" onError={e => (e.currentTarget.style.display = 'none')} />
  </div>
);
function Card({ p, i }: { p: typeof projects[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const wide = window.innerWidth >= 768;
  const scale = useTransform(scrollYProgress, [0, 1], [1, wide ? 1 - (projects.length - 1 - i) * 0.03 : 1]);
  return (
    <div ref={ref} className="mb-6 md:mb-0 md:h-[85vh]">
      <motion.article style={{ scale, top: `calc(6rem + ${i * 28}px)` }} className="md:sticky border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 md:p-8 text-[#D7E2EA] rounded-[28px] md:rounded-[60px]">
        <div className="flex flex-wrap items-center justify-between gap-3 md:gap-4 mb-4">
          <span className="font-black leading-none text-5xl md:text-[clamp(3rem,8vw,120px)]">0{i + 1}</span>
          <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-around gap-1 text-right md:text-center">
            <h3 className="uppercase font-medium text-xl md:text-3xl md:order-2">{p.name}</h3>
            <span className="uppercase font-light text-sm md:text-base opacity-70">{p.tag}</span>
          </div>
          {p.url && <a href={p.url} target="_blank" rel="noopener" className="w-full md:w-auto text-center rounded-full border-2 border-[#D7E2EA] uppercase tracking-widest font-medium px-8 py-3 text-sm md:text-base hover:bg-[#D7E2EA]/10">Live Project</a>}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-[2fr_3fr] gap-2 md:gap-3">
          <div className="contents md:flex md:flex-col md:gap-3">
            <Shot src={p.images[0]} c="aspect-[4/3] md:aspect-auto md:h-[clamp(130px,14vw,210px)]" />
            <Shot src={p.images[1]} c="aspect-[4/3] md:aspect-auto md:h-[clamp(160px,19vw,290px)]" />
          </div>
          <Shot src={p.images[2]} c="order-first col-span-2 md:order-none md:col-span-1 aspect-[16/10] md:aspect-auto" />
        </div>
      </motion.article>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <main style={{ overflowX: 'clip' }}>
    <Hero /><Marquee /><About /><Services />
    <section id="projects" className={'relative z-10 -mt-10 sm:-mt-12 md:-mt-14 bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 ' + top}>
      <h2 className={H + ' mb-16'} style={big}>Project</h2>
      {projects.map((p, i) => <Card key={p.name} p={p} i={i} />)}
    </section>
  </main>
);
