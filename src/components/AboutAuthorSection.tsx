import {useRef, useState, type MouseEvent} from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Target,
} from 'lucide-react';
import {AUTHOR_PROFILE, AUTHOR_PROFILE_IMAGE} from '../data/digitalCampusData';
import {
  LUXURY_EASE,
  StaggerGrid,
  TiltCard,
  useCanHoverTilt,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

const INTEREST_ICONS: Record<string, typeof Code2> = {
  'software-engineering': Code2,
  'web-development': Globe,
  'problem-solving': Cpu,
  'technology-innovation': Compass,
  'digital-solutions': Layers,
};

export function AboutAuthorSection() {
  const shouldReduceMotion = useReducedMotion();
  const canTilt = useCanHoverTilt();
  const [imageError, setImageError] = useState(false);
  const showUploadedPhoto = Boolean(AUTHOR_PROFILE_IMAGE) && !imageError;

  // Desktop-only subtle 3D tilt & frame sheen (never distorting the face)
  const frameRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const sheenOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [3, -3]), {
    stiffness: 220,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-3, 3]), {
    stiffness: 220,
    damping: 26,
  });

  const frameSheen = useMotionTemplate`radial-gradient(320px circle at ${sheenX}% ${sheenY}%, rgba(34, 211, 238, 0.2), transparent 70%)`;

  const handleFrameMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    pointerX.set(relX - 0.5);
    pointerY.set(relY - 0.5);
    sheenX.set(relX * 100);
    sheenY.set(relY * 100);
    sheenOpacity.set(1);
  };

  const handleFrameLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
    sheenOpacity.set(0);
  };

  return (
    <section
      id="about"
      aria-labelledby="about-author-heading"
      className="relative overflow-hidden border-t border-[#102A43]/10 bg-gradient-to-b from-white via-[#EFF6FF]/65 to-white py-24 lg:py-28"
    >
      {/* Restrained desktop-only floating background technology icons */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block"
        >
          <Code2
            className="animate-float-slow absolute top-24 right-[8%] h-10 w-10 text-[#2563EB]/[0.07]"
          />
          <Cpu
            className="animate-float-slow absolute bottom-28 right-[14%] h-9 w-9 text-[#22D3EE]/[0.14]"
            style={{animationDelay: '1.8s'}}
          />
          <Globe
            className="animate-float-slow absolute bottom-20 left-[6%] h-11 w-11 text-[#102A43]/[0.05]"
            style={{animationDelay: '3.1s'}}
          />
        </div>
      )}

      <div className="relative mx-auto max-w-[1280px] px-6">
        {/* Section Header */}
        <motion.div
          initial={shouldReduceMotion ? false : {opacity: 0, y: 20, scale: 0.96}}
          whileInView={{opacity: 1, y: 0, scale: 1}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.6, ease: 'easeOut'}}
          className="mb-12 max-w-2xl"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#2563EB]">
            <span>Author Profile</span>
            <span aria-hidden="true" className="text-[#102A43]/30">
              ·
            </span>
            <span className="text-[#64748B]">About the Author</span>
          </div>
          <h2
            id="about-author-heading"
            className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#102A43] sm:text-4xl text-balance"
          >
            About the Author
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#64748B]">
            Introducing the undergraduate student behind this Digital Campus Business
            Proposal.
          </p>
        </motion.div>

        {/* Desktop 40% Portrait Left / 60% Profile Info Right */}
        <div className="flex flex-col items-start gap-12 lg:flex-row lg:gap-14">
          {/* Left Column (~40% width on desktop): Large 4:5 Portrait Photograph — Right-to-Left Entrance */}
          <motion.div
            initial={
              shouldReduceMotion ? false : {opacity: 0, x: 96, scale: 0.9}
            }
            whileInView={{opacity: 1, x: 0, scale: 1}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 1, ease: 'easeOut'}}
            className="w-full lg:w-[40%] lg:shrink-0"
          >
            <div
              ref={frameRef}
              onMouseMove={handleFrameMove}
              onMouseLeave={handleFrameLeave}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Gentle decorative floating shapes behind the photograph (desktop-optimized) */}
              <div
                aria-hidden="true"
                className="animate-float-slow hidden md:block absolute -top-4 -left-4 h-28 w-28 rounded-3xl bg-[#22D3EE]/20 blur-xl"
              />
              <div
                aria-hidden="true"
                className="animate-float-slow hidden md:block absolute -right-4 -bottom-4 h-36 w-36 rounded-full bg-[#2563EB]/20 blur-xl"
                style={{animationDelay: '2.2s'}}
              />
              <div
                aria-hidden="true"
                className="animate-gradient-slow absolute -inset-[2px] rounded-[24px] bg-gradient-to-br from-[#2563EB]/45 via-[#22D3EE]/55 to-[#102A43]/25 opacity-75 blur-[1px]"
              />

              {/* Subtle 3D tilt container (outer frame only) */}
              <motion.div
                style={
                  canTilt
                    ? {rotateX, rotateY, transformPerspective: 1000}
                    : undefined
                }
                className="relative rounded-[22px] border border-white/85 bg-white p-2.5 shadow-[0_26px_60px_-18px_rgba(16,42,67,0.28)] transition-shadow duration-300 hover:shadow-[0_32px_70px_-16px_rgba(37,99,235,0.28)]"
              >
                {canTilt && (
                  <motion.div
                    aria-hidden="true"
                    style={{background: frameSheen, opacity: sheenOpacity}}
                    className="pointer-events-none absolute inset-0 z-20 rounded-[22px] transition-opacity duration-200"
                  />
                )}
                <div className="group/photo aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#EFF6FF]">
                  {showUploadedPhoto ? (
                    <img
                      src={AUTHOR_PROFILE_IMAGE}
                      alt={`${AUTHOR_PROFILE.fullName} — ${AUTHOR_PROFILE.title}`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className={`h-full w-full object-cover object-top transition-transform duration-500 ${
                        shouldReduceMotion ? '' : 'group-hover/photo:scale-[1.025]'
                      }`}
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label={`${AUTHOR_PROFILE.fullName} initials placeholder`}
                      className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#102A43] via-[#133558] to-[#2563EB] p-8 text-center"
                    >
                      <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[#22D3EE]/40 bg-white/10 font-display text-4xl font-bold tracking-tight text-white">
                        {AUTHOR_PROFILE.initials}
                      </div>
                      <p className="mt-5 font-display text-lg font-semibold text-white">
                        {AUTHOR_PROFILE.fullName}
                      </p>
                      <p className="mt-1 text-xs text-[#22D3EE]">
                        {AUTHOR_PROFILE.title}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column (~60% width on desktop) */}
          <div className="w-full space-y-8 lg:w-[60%]">
            {/* Profile Information */}
            <motion.div
              initial={shouldReduceMotion ? false : {opacity: 0, y: 24, scale: 0.94}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.6, ease: LUXURY_EASE}}
              className="border-b border-[#102A43]/10 pb-7"
            >
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
                {AUTHOR_PROFILE.fullName}
              </h3>
              <p className="mt-1.5 text-base font-semibold text-[#2563EB]">
                {AUTHOR_PROFILE.title}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                <motion.div
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 16, scale: 0.95}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, delay: 0.08, ease: LUXURY_EASE}}
                >
                  <dt className="text-xs font-medium text-[#64748B]">
                    Academic Background
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#102A43]">
                    {AUTHOR_PROFILE.academicBackground}
                  </dd>
                </motion.div>
                <motion.div
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 16, scale: 0.95}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, delay: 0.14, ease: LUXURY_EASE}}
                >
                  <dt className="text-xs font-medium text-[#64748B]">Institution</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#102A43]">
                    {AUTHOR_PROFILE.institution}
                  </dd>
                </motion.div>
                <motion.div
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 16, scale: 0.95}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, delay: 0.2, ease: LUXURY_EASE}}
                >
                  <dt className="text-xs font-medium text-[#64748B]">Student ID</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[#102A43] tabular-nums">
                    {AUTHOR_PROFILE.studentId}
                  </dd>
                </motion.div>
                <motion.div
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 16, scale: 0.95}}
                  whileInView={{opacity: 1, y: 0, scale: 1}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.45, delay: 0.26, ease: LUXURY_EASE}}
                >
                  <dt className="text-xs font-medium text-[#64748B]">Course</dt>
                  <dd className="mt-1 text-sm font-semibold text-[#102A43]">
                    {AUTHOR_PROFILE.course}
                  </dd>
                </motion.div>
              </dl>
            </motion.div>

            {/* About Me */}
            <motion.div
              initial={shouldReduceMotion ? false : {opacity: 0, y: 24, scale: 0.95}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.6, delay: 0.08, ease: LUXURY_EASE}}
            >
              <h4 className="font-display text-lg font-bold text-[#102A43]">
                About Me
              </h4>
              <div className="mt-3 space-y-4 text-base leading-[1.75] text-[#1E293B]/85">
                {AUTHOR_PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            {/* Professional Interests */}
            <div>
              <motion.h4
                initial={shouldReduceMotion ? false : {opacity: 0, y: 16, scale: 0.96}}
                whileInView={{opacity: 1, y: 0, scale: 1}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.5, ease: LUXURY_EASE}}
                className="font-display text-lg font-bold text-[#102A43]"
              >
                Professional Interests
              </motion.h4>
              <StaggerGrid className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {AUTHOR_PROFILE.interests.map((interest) => {
                  const IconComponent = INTEREST_ICONS[interest.id] ?? Code2;
                  return (
                    <motion.div
                      key={interest.id}
                      variants={
                        shouldReduceMotion
                          ? undefined
                          : {
                              hidden: {scale: 0.92},
                              visible: {
                                scale: 1,
                                transition: {duration: 0.5, ease: LUXURY_EASE},
                              },
                            }
                      }
                      className="h-full"
                    >
                      <TiltCard
                        inStaggerGrid
                        className="group h-full rounded-xl border border-[#102A43]/10 bg-white p-4 transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-gradient-to-br hover:from-white hover:to-[#EFF6FF] hover:shadow-[0_12px_30px_-14px_rgba(37,99,235,0.28)]"
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] transition-all duration-200 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                            <IconComponent className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="font-display text-sm font-bold text-[#102A43]">
                              {interest.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                              {interest.caption}
                            </p>
                          </div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  );
                })}
              </StaggerGrid>
            </div>

            {/* Future Career Goals */}
            <motion.div
              initial={shouldReduceMotion ? false : {opacity: 0, y: 26, scale: 0.94}}
              whileInView={{opacity: 1, y: 0, scale: 1}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.65, delay: 0.1, ease: LUXURY_EASE}}
              className="animate-gradient-slow rounded-2xl border border-[#2563EB]/20 bg-gradient-to-br from-[#EFF6FF] via-white to-[#22D3EE]/12 p-6 sm:p-7"
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#2563EB] text-white">
                  <Target className="h-4 w-4" aria-hidden="true" />
                </div>
                <h4 className="font-display text-lg font-bold text-[#102A43]">
                  Future Career Goals
                </h4>
              </div>
              <div className="mt-4 space-y-3.5 text-sm leading-[1.75] text-[#1E293B]/90 sm:text-base">
                {AUTHOR_PROFILE.careerGoalParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
