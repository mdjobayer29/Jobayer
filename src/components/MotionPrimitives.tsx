import {
  type ReactNode,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: {opacity: 0, y: 18},
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: LUXURY_EASE,
    },
  },
};

/**
 * Detect fine pointer (mouse/trackpad) so 3D tilt and cursor sheen
 * only run on desktop devices and never trigger unnecessarily on touchscreens.
 */
export function useCanHoverTilt(): boolean {
  const shouldReduceMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion || typeof window === 'undefined') {
      setCanTilt(false);
      return;
    }
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanTilt(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [shouldReduceMotion]);

  return canTilt;
}

/**
 * Brief, polished initial loading experience displaying the Digital Campus mark,
 * animated progress bar, and subtle blue gradient before revealing the Hero.
 */
export function PageLoader() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => setVisible(false), 800);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="digital-campus-loader"
          initial={{opacity: 1}}
          exit={{opacity: 0, transition: {duration: 0.38, ease: LUXURY_EASE}}}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#102A43] via-[#123254] to-[#1E3A8A] px-6 text-white"
        >
          <motion.div
            initial={{opacity: 0, scale: 0.94, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            transition={{duration: 0.42, ease: LUXURY_EASE}}
            className="flex flex-col items-center text-center"
          >
            <motion.div
              initial={{rotate: -6, scale: 0.9}}
              animate={{rotate: 0, scale: 1}}
              transition={{duration: 0.48, ease: LUXURY_EASE}}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#22D3EE]/40 bg-white/10 shadow-[0_16px_40px_-10px_rgba(34,211,238,0.35)] backdrop-blur-sm"
            >
              <span className="font-display text-xl font-bold tracking-tight text-white">
                DC
              </span>
            </motion.div>
            <p className="mt-4 font-display text-lg font-bold tracking-wide text-white">
              DIGITAL CAMPUS
            </p>
            <p className="mt-1 text-xs text-[#22D3EE]/90">
              Smart Complaint &amp; Feedback Management Proposal
            </p>
            <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{scaleX: 0}}
                animate={{scaleX: 1}}
                transition={{duration: 0.68, ease: LUXURY_EASE}}
                style={{transformOrigin: 'left'}}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-white"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  dark = false,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{opacity: 0, y: 20}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_ONCE}
      transition={{duration: 0.55, ease: LUXURY_EASE}}
      className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <p
        className={`text-xs font-semibold tracking-wider ${
          dark ? 'text-[#22D3EE]' : 'text-[#2563EB]'
        }`}
      >
        {kicker}
      </p>
      <h2
        className={`mt-2.5 font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance ${
          dark ? 'text-white' : 'text-[#102A43]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-3.5 text-base leading-[1.7] ${
            dark ? 'text-white/75' : 'text-[#64748B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({children, className = ''}: StaggerGridProps) {
  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  glowColor?: string;
  inStaggerGrid?: boolean;
}

/**
 * Interactive card featuring scroll-triggered entrance, desktop-only 3D tilt,
 * cursor-following soft radial highlight, and lightweight hover lift.
 */
export function TiltCard({
  children,
  className = '',
  delay = 0,
  glowColor = 'rgba(37, 99, 235, 0.09)',
  inStaggerGrid = false,
}: TiltCardProps) {
  const canTilt = useCanHoverTilt();
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);
  const spotOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 260,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 260,
    damping: 26,
  });

  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}% ${spotY}%, ${glowColor}, transparent 75%)`;

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    mouseX.set(relX - 0.5);
    mouseY.set(relY - 0.5);
    spotX.set(relX * 100);
    spotY.set(relY * 100);
    spotOpacity.set(1);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    spotOpacity.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={inStaggerGrid ? staggerItemVariants : undefined}
      initial={inStaggerGrid ? undefined : {opacity: 0, y: 18}}
      whileInView={inStaggerGrid ? undefined : {opacity: 1, y: 0}}
      viewport={inStaggerGrid ? undefined : VIEWPORT_ONCE}
      transition={
        inStaggerGrid ? undefined : {duration: 0.5, delay, ease: LUXURY_EASE}
      }
      whileHover={shouldReduceMotion ? undefined : {y: -4}}
      style={
        canTilt
          ? {rotateX, rotateY, transformPerspective: 950}
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-[#2563EB]/35 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.22)] ${className}`}
    >
      {canTilt && (
        <motion.div
          aria-hidden="true"
          style={{background: spotlightBg, opacity: spotOpacity}}
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Subtle animated hairline divider creating polished transitions between sections.
 */
export function SectionDivider({dark = false}: {dark?: boolean}) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-[1280px] px-6"
    >
      <motion.div
        initial={{scaleX: 0, opacity: 0}}
        whileInView={{scaleX: 1, opacity: 1}}
        viewport={VIEWPORT_ONCE}
        transition={{duration: 0.75, ease: LUXURY_EASE}}
        style={{transformOrigin: 'center'}}
        className={`h-[1px] w-full ${
          dark
            ? 'bg-gradient-to-r from-transparent via-[#22D3EE]/35 to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#2563EB]/25 to-transparent'
        }`}
      />
    </div>
  );
}

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1100,
}: AnimatedCounterProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.15});
  const [displayValue, setDisplayValue] = useState(
    shouldReduceMotion ? target : 0,
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplayValue(target);
      return;
    }
    if (!isInView) return;

    let frameId: number;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, durationMs, shouldReduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

interface CircularProgressRingProps {
  percentage: number;
  label: string;
  sublabel?: string;
  size?: number;
  strokeWidth?: number;
  delay?: number;
}

/**
 * Animated SVG circular progress indicator displaying configured percentages
 * with smooth stroke-dashoffset easing and simultaneous center count-up.
 */
export function CircularProgressRing({
  percentage,
  label,
  sublabel,
  size = 82,
  strokeWidth = 7,
  delay = 0,
}: CircularProgressRingProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {once: true, amount: 0.2});
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedPct = Math.max(0, Math.min(100, percentage));
  const targetOffset = circumference - (clampedPct / 100) * circumference;

  return (
    <div
      ref={ref}
      className="flex flex-col items-center rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-3.5 text-center"
    >
      <div className="relative flex items-center justify-center" style={{width: size, height: size}}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`ringGrad-${label.replace(/\W+/g, '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#ringGrad-${label.replace(/\W+/g, '')})`}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={
              shouldReduceMotion
                ? {strokeDashoffset: targetOffset}
                : {strokeDashoffset: circumference}
            }
            animate={
              isInView || shouldReduceMotion
                ? {strokeDashoffset: targetOffset}
                : {strokeDashoffset: circumference}
            }
            transition={{duration: 1.0, delay, ease: LUXURY_EASE}}
          />
        </svg>
        <span className="absolute font-mono text-sm font-bold text-[#102A43] tabular-nums">
          <AnimatedCounter target={clampedPct} suffix="%" durationMs={950} />
        </span>
      </div>
      <p className="mt-2.5 text-xs font-semibold text-[#102A43] leading-tight">
        {label}
      </p>
      {sublabel && (
        <p className="mt-0.5 font-mono text-[11px] text-[#64748B] tabular-nums">
          {sublabel}
        </p>
      )}
    </div>
  );
}

interface ScrollRevealProps {
  children: ReactNode;
  variant?: 'fade-up' | 'slide-left' | 'slide-right' | 'scale';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  const initialVariant = shouldReduceMotion
    ? false
    : variant === 'slide-left'
      ? {opacity: 0, x: -28}
      : variant === 'slide-right'
        ? {opacity: 0, x: 28}
        : variant === 'scale'
          ? {opacity: 0, scale: 0.95}
          : {opacity: 0, y: 20};

  return (
    <motion.div
      initial={initialVariant}
      whileInView={{opacity: 1, x: 0, y: 0, scale: 1}}
      viewport={VIEWPORT_ONCE}
      transition={{duration: 0.6, delay, ease: LUXURY_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CampusPhotoFrameProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  dark?: boolean;
  priority?: boolean;
  className?: string;
}

/**
 * Responsive campus photography frame with Motion entrance reveal,
 * subtle hover zoom, rounded corners, and a guaranteed fallback container.
 */
export function CampusPhotoFrame({
  src,
  alt,
  caption,
  aspectClass = 'aspect-[4/3]',
  dark = false,
  priority = false,
  className = '',
}: CampusPhotoFrameProps) {
  const shouldReduceMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  return (
    <motion.figure
      initial={{opacity: 0, y: 18}}
      whileInView={{opacity: 1, y: 0}}
      viewport={VIEWPORT_ONCE}
      transition={{duration: 0.55, ease: LUXURY_EASE}}
      className={`group overflow-hidden rounded-2xl border shadow-sm ${
        dark
          ? 'border-white/15 bg-white/[0.05]'
          : 'border-[#102A43]/10 bg-white'
      } ${className}`}
    >
      <div className={`relative w-full overflow-hidden ${aspectClass} bg-[#EFF6FF]`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ${
              shouldReduceMotion ? '' : 'group-hover:scale-[1.03]'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFF6FF] to-white p-6 text-center">
            <p className="font-display text-sm font-semibold text-[#102A43]">
              Digital Campus Visual Reference
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#64748B]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption
          className={`px-4 py-3 text-xs leading-relaxed ${
            dark ? 'text-white/70' : 'text-[#64748B]'
          }`}
        >
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
