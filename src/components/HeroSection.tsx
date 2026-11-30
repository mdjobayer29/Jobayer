import {useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Layers,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  HERO_PREVIEW_TICKETS,
  PROJECT_IDENTITY,
} from '../data/digitalCampusData';
import {CampusPhotoFrame, LUXURY_EASE} from './MotionPrimitives';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedTicketIndex, setSelectedTicketIndex] = useState(0);
  const {scrollY} = useScroll();
  const decorY = useTransform(scrollY, [0, 520], [0, shouldReduceMotion ? 0 : 48]);
  const previewY = useTransform(scrollY, [0, 520], [0, shouldReduceMotion ? 0 : -18]);

  const titleWords = PROJECT_IDENTITY.title.split(' ');
  const activeTicket = HERO_PREVIEW_TICKETS[selectedTicketIndex];

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gradient-to-br from-[#102A43] via-[#123254] to-[#1D4ED8] text-white"
    >
      {/* Atmospheric campus architecture backdrop with measured dark navy scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={CAMPUS_PHOTOS.heroLobby.src}
          alt=""
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
        />
        <div className="absolute inset-0 animate-gradient-slow bg-[radial-gradient(ellipse_at_top_right,rgba(34,211,238,0.2),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(37,99,235,0.3),transparent_60%)]" />
      </div>

      {/* Desktop-only parallax floating geometric accents for 60fps mobile performance */}
      <motion.div
        aria-hidden="true"
        style={{y: decorY}}
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      >
        <div className="animate-float-slow absolute top-16 right-[12%] h-56 w-56 rounded-full border border-[#22D3EE]/20 bg-[#22D3EE]/5" />
        <div
          className="animate-float-slow absolute bottom-12 left-[6%] h-40 w-40 rounded-3xl border border-white/10 bg-white/[0.03] rotate-12"
          style={{animationDelay: '2.2s'}}
        />
        <div className="absolute top-1/3 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-3xl" />
      </motion.div>

      <div className="relative mx-auto max-w-[1280px] px-6 pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Animated Identity, Title, Tagline, Description & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{opacity: 0, y: 12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.48, ease: LUXURY_EASE}}
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#22D3EE]"
            >
              <span>ENG215 Business Proposal</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-white/85">Topic 3</span>
              <span aria-hidden="true" className="text-white/35">
                ·
              </span>
              <span className="text-white/85">{PROJECT_IDENTITY.institution}</span>
            </motion.div>

            <motion.p
              initial={{opacity: 0, y: 14}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: 0.08, ease: LUXURY_EASE}}
              className="mt-5 font-display text-sm font-bold tracking-[0.22em] text-[#22D3EE]"
            >
              {PROJECT_IDENTITY.name}
            </motion.p>

            {/* Masked word-by-word kinetic display headline */}
            <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.15rem,4.1vw,3.5rem)] font-bold leading-[1.15] tracking-tight text-balance">
              {titleWords.map((word, index) => {
                const isGradientWord =
                  word === 'Complaint' || word === 'Feedback' || word === 'Smart';
                return (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.26em] inline-block overflow-hidden align-bottom"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : {y: '105%', opacity: 0}}
                      animate={{y: '0%', opacity: 1}}
                      transition={{
                        duration: 0.52,
                        delay: 0.14 + index * 0.055,
                        ease: LUXURY_EASE,
                      }}
                      className={`inline-block ${
                        isGradientWord
                          ? 'animate-gradient-slow bg-gradient-to-r from-[#22D3EE] via-white to-[#93C5FD] bg-clip-text text-transparent'
                          : 'text-white'
                      }`}
                    >
                      {word}
                    </motion.span>
                  </span>
                );
              })}
            </h1>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.38, ease: LUXURY_EASE}}
              className="mt-5 font-display text-lg font-medium text-[#EFF6FF]"
            >
              &ldquo;{PROJECT_IDENTITY.tagline}&rdquo;
            </motion.p>

            <motion.p
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.46, ease: LUXURY_EASE}}
              className="mt-4 max-w-xl text-base leading-[1.7] text-white/80"
            >
              {PROJECT_IDENTITY.description}
            </motion.p>

            {/* Two Prominent Action Buttons with Hover Arrow Motion */}
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.52, delay: 0.54, ease: LUXURY_EASE}}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                href="#overview"
                whileHover={shouldReduceMotion ? undefined : {scale: 1.025, y: -1}}
                whileTap={shouldReduceMotion ? undefined : {scale: 0.975}}
                transition={{duration: 0.16, ease: LUXURY_EASE}}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#22D3EE] px-6 py-3.5 text-sm font-bold text-[#102A43] shadow-[0_14px_34px_-10px_rgba(34,211,238,0.55)] transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Proposal</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>

              <motion.a
                href="#features"
                whileHover={shouldReduceMotion ? undefined : {scale: 1.025, y: -1}}
                whileTap={shouldReduceMotion ? undefined : {scale: 0.975}}
                transition={{duration: 0.16, ease: LUXURY_EASE}}
                className="group inline-flex items-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#22D3EE]/65 hover:bg-white/15 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <span>View Key Features</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Gentle Floating Interactive Dashboard Preview */}
          <motion.div
            initial={{opacity: 0, y: 24, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 0.65, delay: 0.28, ease: LUXURY_EASE}}
            style={{y: previewY}}
            className="lg:col-span-5"
          >
            <div className="animate-float-slow relative rounded-2xl border border-white/20 bg-white/95 p-5 text-[#102A43] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.45)] backdrop-blur-md">
              {/* Campus Digital Feedback Photographic Visual */}
              <div className="mb-4">
                <CampusPhotoFrame
                  src={CAMPUS_PHOTOS.digitalFeedback.src}
                  alt={CAMPUS_PHOTOS.digitalFeedback.alt}
                  aspectClass="aspect-[16/9]"
                  priority
                  className="border-[#102A43]/10 shadow-none"
                />
                <p className="mt-1.5 text-[11px] text-[#64748B]">
                  {CAMPUS_PHOTOS.digitalFeedback.caption}
                </p>
              </div>

              {/* Preview Header */}
              <div className="flex items-center justify-between border-b border-[#102A43]/10 pb-3.5">
                <div>
                  <p className="font-display text-sm font-bold text-[#102A43]">
                    Proposed Tracking Preview
                  </p>
                  <p className="text-[11px] text-[#64748B]">
                    Illustrative Proposal Interface · Not a Live System
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                  {activeTicket.id}
                </span>
              </div>

              {/* Sample Submission Selector with smooth layoutId indicator */}
              <div className="mt-4 space-y-2">
                {HERO_PREVIEW_TICKETS.map((ticket, idx) => {
                  const isSelected = idx === selectedTicketIndex;
                  return (
                    <button
                      key={ticket.id}
                      type="button"
                      onClick={() => setSelectedTicketIndex(idx)}
                      className={`relative w-full rounded-xl border p-3.5 text-left transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'border-[#2563EB]/45 bg-[#EFF6FF]'
                          : 'border-[#102A43]/10 bg-[#F8FAFC] hover:border-[#2563EB]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#2563EB]">
                          {ticket.category}
                        </span>
                        <span className="font-mono text-[11px] font-medium text-[#102A43]/70 tabular-nums">
                          {ticket.status}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-[#102A43]">
                        {ticket.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#64748B]">
                        Routed to: {ticket.department}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Sample Status Timeline with AnimatePresence transition */}
              <div className="mt-4 rounded-xl border border-[#102A43]/10 bg-[#102A43] p-4 text-white">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTicket.id}
                    initial={{opacity: 0, y: 6}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -6}}
                    transition={{duration: 0.22, ease: LUXURY_EASE}}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#22D3EE]">
                        Selected Case Progress
                      </span>
                      <span className="font-mono text-[11px] text-white/75">
                        {activeTicket.updated}
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
                      <div className="flex items-center gap-1.5 text-white/90">
                        <ClipboardList
                          className="h-3.5 w-3.5 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>Submitted</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/90">
                        <Search
                          className="h-3.5 w-3.5 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>Routed</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-white/90">
                        {activeTicket.status === 'Resolved' ? (
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                        ) : (
                          <Clock
                            className="h-3.5 w-3.5 text-[#22D3EE]"
                            aria-hidden="true"
                          />
                        )}
                        <span>{activeTicket.status}</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Proposed Scope Indicators */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#102A43]/10 pt-3 text-[11px] text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  6 Structured Categories
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                  Role-Based Access Design
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
