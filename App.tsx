import { useState, useEffect, useRef, type CSSProperties, type ReactNode, type FC } from 'react';
import {
  Camera,
  ArrowRight,
  Scan,
  Layers,
  Zap,
  ChevronRight,
  MessageCircle,
  Mail,
  Menu,
  X,
  Aperture,
  Hexagon,
  Triangle,
  Diamond,
  Plus,
  Eye,
  type LucideIcon,
} from 'lucide-react';
import { ASSETS } from './assets';

/* ─────────────────────────────────────────────
   KINETIC AI STUDIO — Premium Fashion B2B Landing
   Fully Typed TypeScript
   ───────────────────────────────────────────── */

/* ── TYPE DEFINITIONS ──────────────────────── */

interface IntersectionState {
  ref: React.RefObject<HTMLDivElement | null>;
  visible: boolean;
}

interface HeroStat {
  readonly val: string;
  readonly label: string;
}

interface MetricData {
  readonly prefix: string;
  readonly numericEnd: number;
  readonly unitSuffix: string;
  readonly suffix: string;
  readonly label: string;
}

interface WorkflowStep {
  readonly icon: LucideIcon;
  readonly label: string;
  readonly desc: string;
}

interface MetricCellProps {
  readonly prefix: string;
  readonly numericEnd: number;
  readonly unitSuffix: string;
  readonly suffix: string;
  readonly label: string;
  readonly visible: boolean;
  readonly index: number;
  readonly isLast: boolean;
}

interface AnimatedStyle extends CSSProperties {
  opacity?: number | string;
  transform?: string;
  width?: string;
  marginLeft?: string;
  transitionDelay?: string;
  transition?: string;
}

/* ── INTERSECTION OBSERVER HOOK ───────────── */
function useIntersection(threshold: number = 0.15): IntersectionState {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(false);

  useEffect(() => {
    const el: HTMLDivElement | null = ref.current;
    if (!el) return;

    const observer: IntersectionObserver = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const entry = entries[0];
        if (entry && entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/* ── ANIMATED COUNTER HOOK ────────────────── */
function useCountUp(
  end: number,
  duration: number,
  trigger: boolean,
  delay: number = 0
): number {
  const [count, setCount] = useState<number>(0);
  const hasRun = useRef<boolean>(false);

  useEffect(() => {
    if (!trigger || hasRun.current) return;
    hasRun.current = true;

    const timeoutId: number = window.setTimeout(() => {
      const startTime: number = performance.now();

      const step = (now: number): void => {
        const elapsed: number = now - startTime;
        const progress: number = Math.min(elapsed / duration, 1);
        // Cubic ease-out for a decelerating feel
        const eased: number = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * end));
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [trigger, end, duration, delay]);

  return count;
}

/* ── NAV ─────────────────────────────────── */
const Nav: FC = () => {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect((): (() => void) => {
    const onScroll = (): void => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#F4F1EA]/90 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-16 py-5 md:py-6">
        {/* Logo — Recreated from brand reference */}
        <a href="#" className="flex flex-col leading-none">
          <span
            className="text-[#1C1B19] uppercase"
            style={{
              fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
              fontSize: '24px',
              letterSpacing: '-0.01em',
              lineHeight: '1',
              fontWeight: 900,
            }}
          >
            KINETIC
          </span>
          <span
            className="font-mono text-[#1C1B19] uppercase self-end"
            style={{
              fontSize: '10px',
              letterSpacing: '0.05em',
              lineHeight: '1',
              marginTop: '4px',
            }}
          >
            AI STUDIO
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#pipeline"
            className="font-mono text-[10px] tracking-[0.2em] text-[#7A7771] hover:text-[#1C1B19] transition-colors duration-300 uppercase"
          >
            01 / PIPELINE
          </a>
          <a
            href="#offers"
            className="font-mono text-[10px] tracking-[0.2em] text-[#7A7771] hover:text-[#1C1B19] transition-colors duration-300 uppercase"
          >
            02 / OFFERS
          </a>
          <a
            href="https://wa.me/YOUR_PHONE_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[0.15em] text-[#F4F1EA] bg-[#1C1B19] hover:bg-[#7A7771] transition-colors duration-300 px-5 py-2.5 uppercase"
          >
            [ INSTANT WHATSAPP CONNECT ]
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={(): void => setMenuOpen(!menuOpen)}
          className="md:hidden text-[#1C1B19]"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F4F1EA] border-t border-[#DDD8CD] px-6 pb-8 pt-4 space-y-6">
          <a
            href="#pipeline"
            onClick={(): void => setMenuOpen(false)}
            className="block font-mono text-xs tracking-[0.2em] text-[#7A7771] hover:text-[#1C1B19] transition-colors uppercase"
          >
            01 / PIPELINE
          </a>
          <a
            href="#offers"
            onClick={(): void => setMenuOpen(false)}
            className="block font-mono text-xs tracking-[0.2em] text-[#7A7771] hover:text-[#1C1B19] transition-colors uppercase"
          >
            02 / OFFERS
          </a>
          <a
            href="https://wa.me/YOUR_PHONE_NUMBER"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(): void => setMenuOpen(false)}
            className="block font-mono text-[10px] tracking-[0.15em] text-[#F4F1EA] bg-[#1C1B19] px-5 py-3 uppercase text-center"
          >
            [ INSTANT WHATSAPP CONNECT ]
          </a>
        </div>
      )}
    </nav>
  );
};

/* ── HERO ─────────────────────────────────── */
const Hero: FC = () => {
  const [tick, setTick] = useState<number>(0);

  useEffect((): (() => void) => {
    const intervalId: number = window.setInterval((): void => {
      setTick((prev: number): number => prev + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const heroStats: readonly HeroStat[] = [
    { val: '4K', label: 'RENDER OUTPUT' },
    { val: '48H', label: 'TURNAROUND' },
    { val: '0', label: 'PHYSICAL COST' },
  ];

  return (
    <section className="relative pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto overflow-hidden">
      {/* Atmospheric gradient orbs */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.06] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(28,27,25,0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-0 -left-60 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(28,27,25,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Top tag */}
      <div className="fade-in-up fade-in-up-delay-1">
        <span className="font-mono text-[10px] tracking-[0.25em] text-[#7A7771] uppercase inline-flex items-center gap-3">
          <span className="w-8 h-px bg-[#DDD8CD] inline-block" />
          [ RE-ENGINEERING PRODUCTION SYSTEM // 2026 ]
          <span
            className={`w-1.5 h-1.5 bg-[#1C1B19] inline-block ${
              tick % 2 === 0 ? 'opacity-100' : 'opacity-30'
            }`}
          />
        </span>
      </div>

      {/* Massive Title */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl text-[#1C1B19] font-serif font-black tracking-tight leading-none mt-10 fade-in-up fade-in-up-delay-2">
        <span className="block">The Photoshoot</span>
        <span className="block italic mt-1 md:mt-2">
          is <span className="text-[#7A7771]">Obsolete.</span>
        </span>
      </h1>

      {/* Decorative line */}
      <div className="flex items-center gap-4 mt-10 fade-in-up fade-in-up-delay-3">
        <div className="w-16 h-px bg-gradient-to-r from-[#1C1B19]/40 to-transparent glow-line" />
        <Diamond size={8} className="text-[#7A7771]" />
      </div>

      {/* Hook paragraph */}
      <p
        className="text-[#7A7771] text-lg md:text-xl max-w-xl font-light mt-6 leading-relaxed fade-in-up fade-in-up-delay-3"
        style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '14px', lineHeight: '1.8' }}
      >
        We eliminate the logistical overhead of physical drops. Turn your raw factory sample photos into high-fidelity, photorealistic 4K retail campaigns inside architectural sets within{' '}
        <span className="text-[#1C1B19] font-medium">48 hours.</span>
      </p>

      {/* Side data strip */}
      <div className="hidden lg:flex flex-col gap-3 absolute right-16 top-1/2 -translate-y-1/2 text-right">
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">SYS.VERSION</span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">03.7.2</span>
        <div className="w-px h-12 bg-[#DDD8CD] ml-auto" />
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">NODE.STATUS</span>
        <span className="font-mono text-[9px] tracking-[0.3em] text-green-700 uppercase">● ONLINE</span>
      </div>

      {/* CTA Button */}
      <div className="fade-in-up fade-in-up-delay-4">
        <a
          href="#offers"
          className="group bg-[#1C1B19] text-[#F4F1EA] hover:bg-[#7A7771] transition-all duration-300 px-10 py-5 text-xs font-mono font-bold tracking-[0.2em] mt-10 rounded-none inline-flex items-center gap-4 uppercase relative overflow-hidden"
        >
          <span className="relative z-10">INITIATE FREE PILOT RENDER</span>
          <ArrowRight
            size={14}
            className="relative z-10 group-hover:translate-x-1 transition-transform"
          />
        </a>
      </div>

      {/* Micro stats row */}
      <div className="flex flex-wrap gap-8 md:gap-16 mt-16 pt-8 border-t border-[#DDD8CD] fade-in-up fade-in-up-delay-5">
        {heroStats.map((stat: HeroStat, i: number): ReactNode => (
          <div key={i} className="flex flex-col gap-1">
            <span className="font-serif text-2xl text-[#1C1B19] font-bold">{stat.val}</span>
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#7A7771] uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

/* ── LOOKBOOK PIPELINE ─────────────────────── */
const Pipeline: FC = () => {
  const { ref, visible } = useIntersection();

  const renderChevrons = (key: string): ReactNode => (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i: number): ReactNode => (
        <ChevronRight key={`${key}-${i}`} size={10} className="text-[#7A7771]/60" />
      ))}
    </div>
  );

  return (
    <section
      id="pipeline"
      ref={ref}
      className="relative px-6 md:px-16 max-w-7xl mx-auto py-24 md:py-32"
    >
      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DDD8CD] to-transparent mb-20" />

      {/* Header */}
      <div
        className={`mb-16 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase flex items-center gap-3">
          <span className="w-4 h-px bg-[#DDD8CD]" />
          01 // SYSTEM CAPABILITIES
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#1C1B19] font-black tracking-tight mt-6 leading-tight">
          From Raw Capture
          <br />
          <span className="italic text-[#7A7771]">to Campaign Render.</span>
        </h2>
      </div>

      {/* Lookbook Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 transition-all duration-1000 delay-200 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* LEFT — Input */}
        <div className="bg-[#EAE5DA] border border-[#DDD8CD] aspect-[3/4] flex flex-col justify-between p-6 md:p-8 hover-glow relative overflow-hidden scanline-effect group">
          {/* Top Label */}
          <div>
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#7A7771] uppercase block">
              SYS_IN: RAW_FLAT_LAY.JPEG
            </span>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-1.5 h-1.5 bg-red-700" />
              <span className="font-mono text-[8px] tracking-[0.2em] text-red-700 uppercase">
                UNPROCESSED
              </span>
            </div>
          </div>

          {/* Center — Apparel Outline */}
          <div className="flex-1 flex flex-col items-center justify-center relative">
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(28,27,25,0.3) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(28,27,25,0.3) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative flex flex-col items-center gap-6 p-4">
              <img
                src={ASSETS.unprocessed}
                alt="Raw Flat Lay"
                className="w-full h-auto object-cover border border-[#DDD8CD]"
              />
            </div>
          </div>

          {/* Bottom Label */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase">
              STATUS: DISORGANIZED COMPOSITION
            </span>
            <Eye size={12} className="text-[#7A7771]/60" />
          </div>
        </div>

        {/* RIGHT — AI Render Output */}
        <div className="bg-[#EAE5DA] border border-[#DDD8CD] aspect-[3/4] flex flex-col justify-between p-6 md:p-8 relative overflow-hidden hover-glow group">
          {/* Ambient light effect */}
          <div
            className="absolute top-0 left-0 right-0 h-1/2 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, rgba(28,27,25,0.02) 0%, transparent 100%)',
            }}
          />
          <div
            className="absolute bottom-0 right-0 w-1/2 h-1/2 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at bottom right, rgba(28,27,25,0.03) 0%, transparent 70%)',
            }}
          />

          {/* Top Label */}
          <div className="relative z-10">
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#7A7771] uppercase block">
              SYS_OUT: PRODUCTION_CAMPAIGN_RENDER.4K
            </span>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-1.5 h-1.5 bg-green-700" />
              <span className="font-mono text-[8px] tracking-[0.2em] text-green-700 uppercase">
                RENDERED
              </span>
            </div>
          </div>

          {/* Center — Render Image */}
          <div className="flex-1 flex flex-col items-center justify-center relative z-10 p-4">
            <img
              src={ASSETS.processed}
              alt="Campaign Render"
              className="w-full h-full object-cover border border-[#DDD8CD]"
            />
          </div>

          {/* Bottom Label */}
          <div className="flex items-center justify-between relative z-10">
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase">
              STATUS: RETAIL READY // 0.00% PHYSICAL COST
            </span>
            <Aperture
              size={12}
              className="text-[#7A7771] animate-spin"
              style={{ animationDuration: '12s' } as CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Process Arrow Strip */}
      <div
        className={`flex items-center justify-center gap-4 mt-8 transition-all duration-700 delay-500 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">
          RAW INPUT
        </span>
        {renderChevrons('a')}
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">
          AI PIPELINE
        </span>
        {renderChevrons('b')}
        <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">
          CAMPAIGN ASSET
        </span>
      </div>
    </section>
  );
};

/* ── SINGLE METRIC CELL ──────────────────── */
const MetricCell: FC<MetricCellProps> = ({
  prefix,
  numericEnd,
  unitSuffix,
  suffix,
  label,
  visible,
  index,
  isLast,
}) => {
  const staggerDelay: number = index * 250;
  const animatedValue: number = useCountUp(numericEnd, 1800, visible, 400 + staggerDelay);
  const [cellRevealed, setCellRevealed] = useState<boolean>(false);

  useEffect((): (() => void) => {
    if (!visible) return (): void => {};
    const timeoutId: number = window.setTimeout((): void => {
      setCellRevealed(true);
    }, 200 + staggerDelay);
    return (): void => {
      window.clearTimeout(timeoutId);
    };
  }, [visible, staggerDelay]);

  const cellStyle: AnimatedStyle = {
    opacity: cellRevealed ? 1 : 0,
    transform: cellRevealed ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.97)',
    transition: 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
  };

  const accentLineStyle: AnimatedStyle = {
    width: cellRevealed ? '80%' : '0%',
    marginLeft: cellRevealed ? '-40%' : '0%',
    transitionDelay: `${staggerDelay + 600}ms`,
  };

  const suffixStyle: AnimatedStyle = {
    opacity: cellRevealed ? 1 : 0,
    transform: cellRevealed ? 'translateY(0)' : 'translateY(12px)',
    transitionDelay: `${staggerDelay + 800}ms`,
  };

  const dividerStyle: AnimatedStyle = {
    width: cellRevealed ? '2rem' : '0rem',
    transitionDelay: `${staggerDelay + 900}ms`,
  };

  const labelStyle: AnimatedStyle = {
    opacity: cellRevealed ? 1 : 0,
    transform: cellRevealed ? 'translateY(0)' : 'translateY(8px)',
    transitionDelay: `${staggerDelay + 1100}ms`,
  };

  return (
    <div
      className={`relative p-8 md:p-12 flex flex-col items-center text-center gap-4 group overflow-hidden ${
        !isLast ? 'border-b md:border-b-0 md:border-r border-[#DDD8CD]' : ''
      } bg-[#EAE5DA] transition-all duration-700`}
      style={cellStyle}
    >
      {/* Hover shimmer overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(28,27,25,0.03) 0%, transparent 70%)',
        }}
      />

      {/* Top accent line that expands on reveal */}
      <div
        className="absolute top-0 left-1/2 h-px bg-gradient-to-r from-transparent via-[#1C1B19]/15 to-transparent transition-all duration-1000 ease-out"
        style={accentLineStyle}
      />

      <div className="flex flex-col items-center gap-1 relative z-10">
        {/* Number display */}
        <div className="relative">
          <span
            className="font-serif text-4xl md:text-5xl text-[#1C1B19] font-black tracking-tight inline-block"
            style={{ transition: 'transform 0.3s ease' }}
          >
            <span className="inline-block group-hover:scale-105 transition-transform duration-500 origin-center">
              {prefix}
              {animatedValue}
              {unitSuffix}
            </span>
          </span>
        </div>

        {/* Suffix slides up */}
        <span
          className="font-serif text-xl md:text-2xl text-[#7A7771] font-light italic tracking-wider inline-block transition-all duration-700 ease-out"
          style={suffixStyle}
        >
          {suffix}
        </span>
      </div>

      {/* Expanding divider line */}
      <div
        className="h-px bg-[#DDD8CD] transition-all duration-1000 ease-out group-hover:bg-[#7A7771]/40"
        style={dividerStyle}
      />
      <div
        className="h-px bg-[#DDD8CD] transition-all duration-500 ease-out opacity-0 group-hover:opacity-100"
        style={{ width: '4rem' }}
      />

      {/* Label fades in last */}
      <span
        className="font-mono text-[9px] tracking-[0.25em] text-[#7A7771] uppercase transition-all duration-700 ease-out"
        style={labelStyle}
      >
        {label}
      </span>
    </div>
  );
};

/* ── ROI DATA SHEET ──────────────────────── */
const ROIData: FC = () => {
  const { ref, visible } = useIntersection(0.1);

  const metrics: readonly MetricData[] = [
    { prefix: '+', numericEnd: 450, unitSuffix: '%', suffix: 'ARR', label: '[ SCALABILITY COEFFICIENT ]' },
    { prefix: '-', numericEnd: 80, unitSuffix: '%', suffix: 'OVERHEAD', label: '[ CAPITAL PRESERVATION ]' },
    { prefix: '', numericEnd: 48, unitSuffix: 'H', suffix: 'DELIVERABLE', label: '[ PIPELINE VELOCITY ]' },
  ];

  return (
    <section ref={ref} className="px-6 md:px-16 max-w-7xl mx-auto py-20 md:py-28">
      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DDD8CD] to-transparent mb-20" />

      {/* Header */}
      <div
        className={`mb-16 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase flex items-center gap-3">
          <span className="w-4 h-px bg-[#DDD8CD]" />
          02 // ECONOMIC RESTRUCTURING
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#1C1B19] font-black tracking-tight mt-6 leading-tight">
          The Numbers
          <br />
          <span className="italic text-[#7A7771]">Don't Negotiate.</span>
        </h2>
      </div>

      {/* Metrics Grid */}
      <div
        className={`grid grid-cols-1 md:grid-cols-3 border border-[#DDD8CD] transition-all duration-1000 delay-200 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {metrics.map((metric: MetricData, i: number): ReactNode => (
          <MetricCell
            key={i}
            prefix={metric.prefix}
            numericEnd={metric.numericEnd}
            unitSuffix={metric.unitSuffix}
            suffix={metric.suffix}
            label={metric.label}
            visible={visible}
            index={i}
            isLast={i === metrics.length - 1}
          />
        ))}
      </div>
    </section>
  );
};

/* ── ACQUISITION ARCHIVE (PRICING) ───────── */
const Pricing: FC = () => {
  const { ref, visible } = useIntersection();

  const pilotFeatures: readonly string[] = [
    '1× PRODUCT FILE INPUT',
    '1× CAMPAIGN RENDER OUTPUT',
    '24H TURNAROUND WINDOW',
    'FULL RESOLUTION DELIVERY',
  ];

  const fullFeatures: readonly string[] = [
    '12× CUSTOM APPAREL ARTICLES',
    '40+ CAMPAIGN ASSET OUTPUTS',
    'ARCHITECTURAL SET DESIGN',
    '48H PIPELINE DELIVERY',
    'UNLIMITED REVISION CYCLES',
    'RAW FILE HANDOVER',
  ];

  return (
    <section
      id="offers"
      ref={ref}
      className="px-6 md:px-16 max-w-7xl mx-auto py-20 md:py-28"
    >
      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DDD8CD] to-transparent mb-20" />

      {/* Header */}
      <div
        className={`mb-16 transition-all duration-700 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase flex items-center gap-3">
          <span className="w-4 h-px bg-[#DDD8CD]" />
          03 // COMMITMENT FRAMEWORKS
        </span>
        <h2 className="font-serif text-3xl md:text-5xl text-[#1C1B19] font-black tracking-tight mt-6 leading-tight">
          Select Your
          <br />
          <span className="italic text-[#7A7771]">Deployment Tier.</span>
        </h2>
      </div>

      {/* Cards */}
      <div
        className={`grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 transition-all duration-1000 delay-200 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {/* Card 00 — Pilot */}
        <div className="bg-[#EAE5DA] border border-[#DDD8CD] p-8 md:p-10 flex flex-col justify-between hover-glow group relative overflow-hidden">
          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full border-t border-r border-[#DDD8CD] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Triangle size={10} className="text-[#7A7771]" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase">
                00 / PILOT CONTRACT
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-serif text-5xl md:text-6xl text-[#1C1B19] font-black tracking-tight">
                0
              </span>
              <span className="font-mono text-xs tracking-[0.2em] text-[#7A7771] uppercase">PKR</span>
            </div>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase block mb-8">
              ZERO CAPITAL DEPLOYMENT
            </span>

            <div className="w-full h-px bg-[#DDD8CD] mb-8" />

            <p className="font-mono text-[11px] text-[#7A7771] leading-relaxed tracking-wide">
              Provide one high-resolution product file. We deliver one premium campaign render
              within 24 hours to prove our digital infrastructure.
            </p>

            {/* Feature list */}
            <div className="mt-8 space-y-3">
              {pilotFeatures.map((feature: string, i: number): ReactNode => (
                <div key={i} className="flex items-center gap-3">
                  <Plus size={8} className="text-[#7A7771]" />
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/YOUR_PHONE_NUMBER"
            className="mt-10 border border-[#DDD8CD] hover:border-[#1C1B19] text-[#7A7771] hover:text-[#1C1B19] transition-all duration-300 px-8 py-4 text-[10px] font-mono font-bold tracking-[0.2em] rounded-none uppercase w-full group/btn flex items-center justify-center gap-3"
          >
            <span>[ DEPLOY SAMPLE DROP ]</span>
            <ArrowRight
              size={12}
              className="group-hover/btn:translate-x-1 transition-transform"
            />
          </a>
        </div>

        {/* Card 01 — Full Pipeline */}
        <div className="bg-[#EAE5DA] border border-[#DDD8CD] p-8 md:p-10 flex flex-col justify-between hover-glow group relative overflow-hidden">
          {/* Highlight strip */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1C1B19]/20 to-transparent" />

          {/* Corner accent */}
          <div className="absolute top-0 right-0 w-20 h-20 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full border-t border-r border-[#DDD8CD] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </div>

          {/* Recommended tag */}
          <div className="absolute top-4 right-4">
            <span className="font-mono text-[8px] tracking-[0.3em] text-[#7A7771] uppercase border border-[#DDD8CD] px-3 py-1">
              RECOMMENDED
            </span>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Hexagon size={10} className="text-[#7A7771]" />
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase">
                01 / ARCHIVE SCALING
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-1">
              <span className="font-serif text-5xl md:text-6xl text-[#1C1B19] font-black tracking-tight">
                50,000
              </span>
              <span className="font-mono text-xs tracking-[0.2em] text-[#7A7771] uppercase">PKR</span>
            </div>
            <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase block mb-8">
              FULL INFRASTRUCTURE ACCESS
            </span>

            <div className="w-full h-px bg-[#DDD8CD] mb-8" />

            <p className="font-mono text-[11px] text-[#7A7771] leading-relaxed tracking-wide">
              Full architectural layout engineering and high-fidelity mapping for up to 12 custom
              apparel articles. 40+ high-resolution campaign assets delivered in 48 hours.
            </p>

            {/* Feature list */}
            <div className="mt-8 space-y-3">
              {fullFeatures.map((feature: string, i: number): ReactNode => (
                <div key={i} className="flex items-center gap-3">
                  <Plus size={8} className="text-[#7A7771]" />
                  <span className="font-mono text-[9px] tracking-[0.2em] text-[#7A7771] uppercase">
                    {feature}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href="https://wa.me/YOUR_PHONE_NUMBER"
            className="mt-10 bg-[#1C1B19] text-[#F4F1EA] hover:bg-[#7A7771] transition-all duration-300 px-8 py-4 text-[10px] font-mono font-bold tracking-[0.2em] rounded-none uppercase w-full group/btn flex items-center justify-center gap-3"
          >
            <span>[ INITIATE FULL PIPELINE ]</span>
            <ArrowRight
              size={12}
              className="group-hover/btn:translate-x-1 transition-transform"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

/* ── WORKFLOW STRIP ──────────────────────── */
const WorkflowStrip: FC = () => {
  const { ref, visible } = useIntersection();

  const steps: readonly WorkflowStep[] = [
    { icon: Camera, label: 'RAW CAPTURE', desc: 'Upload product imagery' },
    { icon: Scan, label: 'AI ANALYSIS', desc: 'Neural composition mapping' },
    { icon: Layers, label: 'SET DESIGN', desc: 'Architectural environment' },
    { icon: Zap, label: 'RENDER', desc: '4K campaign delivery' },
  ];

  return (
    <section ref={ref} className="px-6 md:px-16 max-w-7xl mx-auto py-16 md:py-24">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DDD8CD] to-transparent mb-16" />

      <div
        className={`grid grid-cols-2 md:grid-cols-4 gap-px bg-[#DDD8CD] border border-[#DDD8CD] transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        {steps.map((step: WorkflowStep, i: number): ReactNode => {
          const Icon: LucideIcon = step.icon;
          return (
            <div
              key={i}
              className="bg-[#EAE5DA] p-6 md:p-8 flex flex-col items-center text-center gap-4 hover:bg-[#EAE5DA]/80 transition-colors duration-500 group"
            >
              <span className="font-mono text-[9px] tracking-[0.3em] text-[#7A7771] uppercase">
                0{i + 1}
              </span>
              <Icon
                size={28}
                strokeWidth={0.8}
                className="text-[#7A7771] group-hover:text-[#1C1B19]/70 transition-colors duration-500"
              />
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#7A7771] uppercase">
                {step.label}
              </span>
              <span className="font-mono text-[8px] tracking-[0.2em] text-[#7A7771]/80 uppercase">
                {step.desc}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};

/* ── CTA BAND ────────────────────────────── */
const CTABand: FC = () => {
  const { ref, visible } = useIntersection();

  return (
    <section ref={ref} className="px-6 md:px-16 max-w-7xl mx-auto py-20 md:py-28">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#DDD8CD] to-transparent mb-20" />

      <div
        className={`text-center transition-all duration-1000 ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#7A7771] uppercase">
          // DEPLOYMENT WINDOW OPEN
        </span>
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl text-[#1C1B19] font-black tracking-tight mt-8 leading-none">
          <span className="italic">Kill the Photoshoot.</span>
          <br />
          <span className="text-[#7A7771]">Scale the Vision.</span>
        </h2>
        <p className="font-mono text-[11px] text-[#7A7771] tracking-wider mt-8 max-w-md mx-auto leading-relaxed">
          One pilot render. Zero commitment. Full proof of capability delivered in under 24 hours.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-12">
          <a
            href="#offers"
            className="bg-[#1C1B19] text-[#F4F1EA] hover:bg-[#7A7771] transition-all duration-300 px-12 py-5 text-[10px] font-mono font-bold tracking-[0.2em] rounded-none inline-flex items-center gap-3 uppercase"
          >
            START FREE PILOT
            <ArrowRight size={12} />
          </a>
          <a
            href="https://wa.me/YOUR_PHONE_NUMBER"
            className="border border-[#DDD8CD] hover:border-[#1C1B19] text-[#7A7771] hover:text-[#1C1B19] transition-all duration-300 px-10 py-5 text-[10px] font-mono tracking-[0.2em] rounded-none inline-flex items-center gap-3 uppercase"
          >
            <MessageCircle size={12} />
            WHATSAPP CONNECT
          </a>
        </div>
      </div>
    </section>
  );
};

/* ── FOOTER ──────────────────────────────── */
const Footer: FC = () => {
  return (
    <footer id="connect" className="border-t border-[#DDD8CD] mt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-10 md:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-[#7A7771]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#7A7771] uppercase">
              KINETIC AI STUDIO <span className="text-[#DDD8CD]">//</span> NETWORK 2026
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="mailto:studio@kinetic.ai"
              className="font-mono text-[10px] tracking-[0.15em] text-[#7A7771] hover:text-[#1C1B19] transition-colors duration-300 uppercase inline-flex items-center gap-2"
            >
              <Mail size={10} />
              [ ENCRYPTED MAIL ]
            </a>
            <span className="text-[#DDD8CD]">|</span>
            <a
              href="https://wa.me/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[10px] tracking-[0.15em] text-[#7A7771] hover:text-[#1C1B19] transition-colors duration-300 uppercase inline-flex items-center gap-2"
            >
              <MessageCircle size={10} />
              [ ENCRYPTED WHATSAPP ]
            </a>
          </div>
        </div>

        {/* Bottom micro strip */}
        <div className="mt-8 pt-6 border-t border-[#DDD8CD]/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-mono text-[8px] tracking-[0.3em] text-[#7A7771]/60 uppercase">
            ALL SYSTEMS OPERATIONAL · NODE v3.7.2 · LATENCY {'<'}12ms
          </span>
          <span className="font-mono text-[8px] tracking-[0.3em] text-[#7A7771]/60 uppercase">
            © 2026 KINETIC INDUSTRIES · KARACHI · LAHORE · DUBAI
          </span>
        </div>
      </div>
    </footer>
  );
};

/* ── MAIN APP ────────────────────────────── */
const App: FC = () => {
  return (
    <div className="bg-[#F4F1EA] min-h-screen text-[#1C1B19] antialiased selection:bg-[#1C1B19]/10 relative">
      {/* Noise overlay */}
      <div className="noise-overlay" />

      <Nav />
      <main>
        <Hero />
        <Pipeline />
        <WorkflowStrip />
        <ROIData />
        <Pricing />
        <CTABand />
      </main>
      <Footer />
    </div>
  );
};

export default App;
