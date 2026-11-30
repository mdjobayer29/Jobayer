import {useEffect, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import {Menu, X} from 'lucide-react';
import {LUXURY_EASE} from './MotionPrimitives';

const NAV_ITEMS = [
  {id: 'overview', label: 'Overview', href: '#overview'},
  {id: 'problem', label: 'Problem', href: '#problem'},
  {id: 'solution', label: 'Solution', href: '#solution'},
  {id: 'objectives', label: 'Objectives', href: '#objectives'},
  {id: 'features', label: 'Features', href: '#features'},
  {id: 'transportation', label: 'Transport', href: '#transportation'},
  {id: 'implementation', label: 'Implementation', href: '#implementation'},
  {id: 'budget', label: 'Budget', href: '#budget'},
  {id: 'benefits', label: 'Benefits', href: '#benefits'},
  {id: 'about', label: 'About', href: '#about'},
];

export function Navbar() {
  const shouldReduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>('overview');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#102A43]/10 bg-white/92 shadow-[0_8px_30px_-16px_rgba(16,42,67,0.18)] backdrop-blur-md'
          : 'border-b border-white/10 bg-[#102A43]/95 text-white backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-6 py-3.5">
        {/* Brand Zone: Single-line wordmark with hover interaction */}
        <motion.a
          href="#hero"
          whileHover={shouldReduceMotion ? undefined : {scale: 1.025}}
          whileTap={shouldReduceMotion ? undefined : {scale: 0.975}}
          transition={{duration: 0.16, ease: LUXURY_EASE}}
          className={`group inline-flex items-center gap-2 font-display text-base font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] ${
            scrolled ? 'text-[#102A43]' : 'text-white'
          }`}
        >
          <span
            className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-[11px] font-bold transition-transform duration-200 group-hover:rotate-6 ${
              scrolled
                ? 'bg-[#2563EB] text-white'
                : 'bg-[#22D3EE] text-[#102A43]'
            }`}
          >
            DC
          </span>
          <span>DIGITAL CAMPUS</span>
        </motion.a>

        {/* Desktop Nav Links */}
        <nav
          aria-label="Primary sections"
          className="hidden lg:flex items-center gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`group relative py-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#22D3EE] ${
                  scrolled
                    ? isActive
                      ? 'text-[#2563EB]'
                      : 'text-[#1E293B]/75 hover:text-[#102A43]'
                    : isActive
                      ? 'text-[#22D3EE]'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {!isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-[2px] origin-left scale-x-0 rounded-full transition-transform duration-200 group-hover:scale-x-100 ${
                      scrolled ? 'bg-[#2563EB]/45' : 'bg-[#22D3EE]/55'
                    }`}
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{type: 'spring', stiffness: 420, damping: 34}}
                    className={`absolute right-0 bottom-0 left-0 h-[2px] rounded-full ${
                      scrolled ? 'bg-[#2563EB]' : 'bg-[#22D3EE]'
                    }`}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Primary Action / Mobile Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="#attribution"
            whileHover={shouldReduceMotion ? undefined : {scale: 1.02}}
            whileTap={shouldReduceMotion ? undefined : {scale: 0.97}}
            transition={{duration: 0.16, ease: LUXURY_EASE}}
            className={`hidden sm:inline-flex items-center rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE] ${
              scrolled
                ? 'bg-[#102A43] text-white hover:bg-[#2563EB]'
                : 'bg-[#2563EB] text-white hover:bg-[#22D3EE] hover:text-[#102A43]'
            }`}
          >
            Attribution
          </motion.a>

          <motion.button
            type="button"
            whileTap={shouldReduceMotion ? undefined : {scale: 0.94}}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors lg:hidden cursor-pointer ${
              scrolled
                ? 'border-[#102A43]/15 text-[#102A43] hover:bg-[#EFF6FF]'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </motion.button>
        </div>
      </div>

      {/* Subtle Scroll Reading Progress Bar */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{scaleX, transformOrigin: 'left'}}
          className={`h-[2px] w-full ${
            scrolled
              ? 'bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#2563EB]'
              : 'bg-gradient-to-r from-[#22D3EE] to-[#2563EB]'
          }`}
        />
      )}

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, height: 0}}
            animate={{opacity: 1, height: 'auto'}}
            exit={{opacity: 0, height: 0}}
            transition={{duration: 0.28, ease: LUXURY_EASE}}
            className={`overflow-hidden border-t lg:hidden ${
              scrolled
                ? 'border-[#102A43]/10 bg-white text-[#102A43]'
                : 'border-white/15 bg-[#102A43] text-white'
            }`}
          >
            <nav
              aria-label="Mobile sections"
              className="mx-auto grid max-w-[1280px] grid-cols-2 gap-2 px-6 py-4 sm:grid-cols-3"
            >
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    transition={{duration: 0.2, delay: idx * 0.025}}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? scrolled
                          ? 'bg-[#EFF6FF] text-[#2563EB]'
                          : 'bg-white/10 text-[#22D3EE]'
                        : scrolled
                          ? 'text-[#1E293B] hover:bg-[#F8FAFC]'
                          : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}
              <a
                href="#attribution"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 mt-1 rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-sm font-semibold text-white sm:col-span-3"
              >
                View Proposal Attribution
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
