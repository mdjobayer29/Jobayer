import {motion, useReducedMotion} from 'motion/react';
import {ArrowUp, FileText} from 'lucide-react';
import {PROJECT_IDENTITY, PROPOSAL_ATTRIBUTION} from '../data/digitalCampusData';
import {
  LUXURY_EASE,
  StaggerGrid,
  staggerItemVariants,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

export function ProposalAttributionFooter() {
  const shouldReduceMotion = useReducedMotion();
  const attributionItems = [
    {label: 'Prepared By', value: PROPOSAL_ATTRIBUTION.preparedBy},
    {label: 'Student ID', value: PROPOSAL_ATTRIBUTION.studentId, mono: true},
    {label: 'Department', value: PROPOSAL_ATTRIBUTION.department},
    {label: 'Institution', value: PROPOSAL_ATTRIBUTION.institution},
    {label: 'Course', value: PROPOSAL_ATTRIBUTION.course},
    {label: 'Submission Date', value: PROPOSAL_ATTRIBUTION.submissionDate, mono: true},
  ];

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* SEPARATE SECTION 15: FINAL PROPOSAL ATTRIBUTION */}
      <section
        id="attribution"
        aria-labelledby="proposal-attribution-heading"
        className="border-t border-[#102A43]/15 bg-[#102A43] py-16 text-white lg:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.55, ease: LUXURY_EASE}}
            className="rounded-2xl border border-white/15 bg-white/[0.04] p-7 sm:p-10"
          >
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#22D3EE]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Formal Academic Submission Record</span>
                </div>
                <h2
                  id="proposal-attribution-heading"
                  className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  Proposal Attribution
                </h2>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-white/70">
                Official course submission attribution for {PROJECT_IDENTITY.topic}.
              </p>
            </div>

            {/* Subtle Animated Divider */}
            <motion.div
              initial={{scaleX: 0}}
              whileInView={{scaleX: 1}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.75, ease: LUXURY_EASE}}
              style={{transformOrigin: 'left'}}
              className="my-7 h-[1px] w-full bg-gradient-to-r from-[#22D3EE] via-white/30 to-transparent"
            />

            <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {attributionItems.map((item) => (
                <motion.div
                  key={item.label}
                  variants={staggerItemVariants}
                  className="rounded-xl border border-white/10 bg-[#102A43]/60 p-5 transition-colors duration-200 hover:border-[#22D3EE]/35"
                >
                  <dt className="text-xs font-medium text-[#22D3EE]">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1.5 text-sm font-semibold text-white sm:text-base ${
                      item.mono ? 'font-mono tabular-nums' : ''
                    }`}
                  >
                    {item.value}
                  </dd>
                </motion.div>
              ))}
            </StaggerGrid>
          </motion.div>
        </div>
      </section>

      {/* PREMIUM FOOTER */}
      <footer className="border-t border-white/10 bg-[#0B1F33] text-white">
        <motion.div
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={VIEWPORT_ONCE}
          transition={{duration: 0.5, ease: LUXURY_EASE}}
          className="mx-auto max-w-[1280px] px-6 py-12"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div>
              <p className="font-display text-lg font-bold tracking-tight text-white">
                {PROJECT_IDENTITY.name}
              </p>
              <p className="mt-1 text-sm font-medium text-[#22D3EE]">
                {PROJECT_IDENTITY.title}
              </p>
              <p className="mt-2 text-xs text-white/70">
                &ldquo;{PROJECT_IDENTITY.tagline}&rdquo;
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 md:items-end">
              <div className="text-xs text-white/70 md:text-right">
                <p className="font-medium text-white/90">
                  {PROJECT_IDENTITY.course}
                </p>
                <p className="mt-0.5">{PROJECT_IDENTITY.institution}</p>
              </div>

              <motion.button
                type="button"
                whileHover={shouldReduceMotion ? undefined : {scale: 1.03}}
                whileTap={shouldReduceMotion ? undefined : {scale: 0.96}}
                transition={{duration: 0.16, ease: LUXURY_EASE}}
                onClick={handleBackToTop}
                className="group inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:border-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#102A43] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
              >
                <span>Back to Top</span>
                <ArrowUp
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
