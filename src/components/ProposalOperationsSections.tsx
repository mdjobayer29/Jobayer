import {useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Database,
  FileCheck2,
  GraduationCap,
  Lock,
  MessageSquareHeart,
  Send,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import {
  BUDGET_ITEMS,
  CAMPUS_PHOTOS,
  EXPECTED_BENEFITS,
  IMPLEMENTATION_PHASES,
  PRACTICAL_REQUIREMENTS,
  SECURITY_PRINCIPLES,
  SYSTEM_WORKFLOW_STAGES,
  TOTAL_BUDGET,
  USER_ROLES,
} from '../data/digitalCampusData';
import {
  AnimatedCounter,
  CampusPhotoFrame,
  CircularProgressRing,
  LUXURY_EASE,
  SectionDivider,
  SectionHeading,
  StaggerGrid,
  staggerItemVariants,
  TiltCard,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

const WORKFLOW_ICONS = [
  Send,
  ClipboardList,
  FileCheck2,
  UserCheck,
  CheckCircle2,
  MessageSquareHeart,
];

const ROLE_ICONS: Record<string, typeof Users> = {
  students: GraduationCap,
  staff: Building2,
  admin: Settings2,
};

export function ProposalOperationsSections() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  const {scrollYProgress: timelineProgress} = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const smoothTimelineProgress = useSpring(timelineProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const timelineScaleY = useTransform(
    smoothTimelineProgress,
    [0, 1],
    shouldReduceMotion ? [1, 1] : [0, 1],
  );

  return (
    <>
      {/* SECTION 7: HOW THE SYSTEM WORKS */}
      <section
        id="workflow"
        className="border-b border-[#102A43]/10 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 07 · How the System Works"
            title="Six-Stage Complaint & Feedback Lifecycle"
            subtitle="Submit → Categorize → Review → Assign → Resolve → Feedback"
            align="center"
          />

          {/* Horizontal Workflow on Desktop / Vertical on Mobile */}
          <div className="relative mt-14">
            {/* Desktop connecting animated line */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-8 right-[8%] left-[8%] h-[2px] bg-[#102A43]/10"
            >
              <motion.div
                initial={{scaleX: 0}}
                whileInView={{scaleX: 1}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 1.0, ease: LUXURY_EASE}}
                style={{transformOrigin: 'left'}}
                className="h-full w-full bg-gradient-to-r from-[#2563EB] via-[#22D3EE] to-[#2563EB]"
              />
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-5 lg:grid-cols-6">
              {SYSTEM_WORKFLOW_STAGES.map((stage, idx) => {
                const Icon = WORKFLOW_ICONS[idx % WORKFLOW_ICONS.length];
                const isActive = idx === activeStage;
                return (
                  <motion.button
                    key={stage.id}
                    type="button"
                    variants={staggerItemVariants}
                    whileHover={shouldReduceMotion ? undefined : {y: -3}}
                    whileTap={shouldReduceMotion ? undefined : {scale: 0.98}}
                    onClick={() => setActiveStage(idx)}
                    className={`group relative flex flex-row items-start gap-4 rounded-2xl border p-4 text-left transition-colors duration-200 lg:flex-col lg:items-center lg:text-center cursor-pointer ${
                      isActive
                        ? 'border-[#2563EB] bg-[#EFF6FF] shadow-[0_14px_34px_-12px_rgba(37,99,235,0.3)]'
                        : 'border-[#102A43]/10 bg-white hover:border-[#2563EB]/35'
                    }`}
                  >
                    <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center">
                      {isActive && (
                        <motion.span
                          layoutId="activeWorkflowHalo"
                          transition={{type: 'spring', stiffness: 360, damping: 28}}
                          aria-hidden="true"
                          className="absolute -inset-1 rounded-[18px] bg-[#22D3EE]/30 blur-[3px]"
                        />
                      )}
                      <div
                        className={`relative flex h-14 w-14 items-center justify-center rounded-2xl border transition-all duration-200 ${
                          isActive
                            ? 'border-[#2563EB] bg-[#2563EB] text-white'
                            : 'border-[#102A43]/15 bg-white text-[#2563EB] group-hover:border-[#2563EB]'
                        }`}
                      >
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#2563EB] tabular-nums">
                        Stage 0{idx + 1}
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-[#102A43]">
                        {stage.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {stage.summary}
                      </p>
                    </div>
                    {idx < SYSTEM_WORKFLOW_STAGES.length - 1 && (
                      <ArrowRight
                        aria-hidden="true"
                        className="hidden lg:block absolute -right-4 top-6 z-20 h-4 w-4 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    )}
                  </motion.button>
                );
              })}
            </StaggerGrid>

            {/* Synchronized Active Stage Readout */}
            <motion.div
              initial={{opacity: 0, y: 12}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.45, ease: LUXURY_EASE}}
              className="mt-6 rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] px-5 py-4"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStage}
                  initial={{opacity: 0, x: 8}}
                  animate={{opacity: 1, x: 0}}
                  exit={{opacity: 0, x: -8}}
                  transition={{duration: 0.2, ease: LUXURY_EASE}}
                  className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                      Active Stage 0{activeStage + 1} ·{' '}
                      {SYSTEM_WORKFLOW_STAGES[activeStage].label}
                    </span>
                    <span className="text-sm text-[#1E293B]/85">
                      {SYSTEM_WORKFLOW_STAGES[activeStage].summary}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveStage(
                        (prev) => (prev + 1) % SYSTEM_WORKFLOW_STAGES.length,
                      )
                    }
                    className="self-start rounded-lg border border-[#102A43]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Advance Stage
                  </button>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 8: USER ROLES */}
      <section
        id="roles"
        className="border-b border-[#102A43]/10 bg-[#EFF6FF]/55 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 08 · User Roles"
            title="Structured Access Across Three Institutional Roles"
            subtitle="Clear separation of responsibilities ensures smooth intake for students, focused action by department staff, and reliable governance by administrators."
          />

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {USER_ROLES.map((role) => {
              const Icon = ROLE_ICONS[role.id] ?? Users;
              return (
                <TiltCard
                  key={role.id}
                  inStaggerGrid
                  className="group rounded-2xl border border-[#102A43]/10 bg-white p-7 transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-[0_20px_45px_-20px_rgba(16,42,67,0.22)]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102A43] text-[#22D3EE] transition-all duration-200 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-xs font-semibold text-[#2563EB]">
                    {role.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#102A43]">
                    {role.role}
                  </h3>
                  <ul className="mt-5 space-y-3 border-t border-[#102A43]/10 pt-5">
                    {role.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm text-[#1E293B]/85"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </TiltCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 9: IMPLEMENTATION PLAN (10-WEEK ANIMATED TIMELINE) */}
      <section
        id="implementation"
        className="border-b border-[#102A43]/10 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 09 · Implementation Plan"
            title="Proposed 10-Week Development & Rollout Schedule"
            subtitle="A realistic six-phase delivery roadmap progressing from requirement analysis to initial campus launch."
          />

          <div ref={timelineRef} className="relative mt-12 pl-8 md:pl-10">
            {/* Background & Scroll-Animated Spring Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-[2px] bg-[#102A43]/10 md:left-4"
            />
            <motion.div
              aria-hidden="true"
              style={{scaleY: timelineScaleY, transformOrigin: 'top'}}
              className="absolute top-2 bottom-2 left-3 w-[2px] bg-gradient-to-b from-[#2563EB] via-[#22D3EE] to-[#102A43] md:left-4"
            />

            <div className="space-y-6">
              {IMPLEMENTATION_PHASES.map((item, idx) => (
                <motion.div
                  key={item.phase}
                  initial={{opacity: 0, x: -16}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.48, delay: idx * 0.055, ease: LUXURY_EASE}}
                  whileHover={shouldReduceMotion ? undefined : {x: 4}}
                  className="group relative rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-6 transition-all duration-200 hover:border-[#2563EB]/40 hover:bg-white hover:shadow-md"
                >
                  {/* Animated Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-7 -left-[27px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#2563EB] bg-white transition-transform duration-200 group-hover:scale-125 md:-left-[31px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] transition-colors group-hover:bg-[#22D3EE]" />
                  </span>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#2563EB] tabular-nums">
                        {item.phase}
                      </span>
                      <span aria-hidden="true" className="text-[#102A43]/25">
                        ·
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#102A43]">
                        {item.activities}
                      </h3>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#102A43] tabular-nums">
                      {item.duration}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#64748B]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: PRELIMINARY BUDGET ESTIMATION */}
      <section
        id="budget"
        className="border-b border-[#102A43]/10 bg-gradient-to-b from-[#EFF6FF]/65 to-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Section 10 · Preliminary Budget Estimation"
              title="Illustrative Preliminary Budget Breakdown (BDT)"
              subtitle="Transparent cost structure outlining anticipated design, engineering, database, hosting, and quality verification expenses."
            />
            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, ease: LUXURY_EASE}}
              className="rounded-2xl border border-[#2563EB]/25 bg-[#102A43] px-6 py-4 text-white shadow-sm"
            >
              <p className="text-xs font-medium text-[#22D3EE]">
                Total Estimated Budget (Illustrative)
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-white tabular-nums">
                <AnimatedCounter target={TOTAL_BUDGET} prefix="BDT " />
              </p>
            </motion.div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Professional Budget Table */}
            <motion.div
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, ease: LUXURY_EASE}}
              className="overflow-hidden rounded-2xl border border-[#102A43]/10 bg-white shadow-sm lg:col-span-6"
            >
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#102A43]/10 bg-[#102A43] text-white">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-display font-semibold">
                      Budget Category
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4 text-right font-display font-semibold"
                    >
                      Estimated Cost
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102A43]/10">
                  {BUDGET_ITEMS.map((item) => (
                    <tr
                      key={item.category}
                      className="transition-colors hover:bg-[#EFF6FF]/60"
                    >
                      <td className="px-6 py-4 font-medium text-[#102A43]">
                        {item.category}
                      </td>
                      <td className="px-6 py-4 text-right font-mono font-semibold text-[#102A43] tabular-nums">
                        {item.formatted}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2 border-[#102A43]/15 bg-[#EFF6FF]">
                  <tr>
                    <td className="px-6 py-4 font-display font-bold text-[#102A43]">
                      Total Estimated Budget
                    </td>
                    <td className="px-6 py-4 text-right font-mono text-base font-bold text-[#2563EB] tabular-nums">
                      BDT 60,000
                    </td>
                  </tr>
                </tfoot>
              </table>
            </motion.div>

            {/* Animated Cost Breakdown Chart */}
            <motion.div
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, delay: 0.1, ease: LUXURY_EASE}}
              className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-white p-7 shadow-sm lg:col-span-6"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[#102A43]">
                  Cost Distribution Overview
                </h3>
                <p className="mt-1 text-xs text-[#64748B]">
                  Proportional allocation across the BDT 60,000 illustrative estimate
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  {BUDGET_ITEMS.slice(0, 3).map((item, idx) => {
                    const sharePct = Math.round((item.cost / TOTAL_BUDGET) * 100);
                    return (
                      <CircularProgressRing
                        key={item.category}
                        percentage={sharePct}
                        label={item.category}
                        sublabel={item.formatted}
                        size={74}
                        strokeWidth={6}
                        delay={idx * 0.1}
                      />
                    );
                  })}
                </div>

                <div className="mt-6 space-y-4">
                  {BUDGET_ITEMS.map((item, idx) => {
                    const pct = Math.round((item.cost / TOTAL_BUDGET) * 100);
                    return (
                      <div key={item.category}>
                        <div className="flex items-center justify-between text-xs font-semibold text-[#102A43]">
                          <span>{item.category}</span>
                          <span className="font-mono text-[#2563EB] tabular-nums">
                            {item.formatted} (
                            <AnimatedCounter
                              target={pct}
                              suffix="%"
                              durationMs={900}
                            />
                            )
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EFF6FF]">
                          <motion.div
                            initial={{scaleX: 0}}
                            whileInView={{scaleX: 1}}
                            viewport={VIEWPORT_ONCE}
                            transition={{
                              duration: 0.78,
                              delay: idx * 0.08,
                              ease: LUXURY_EASE,
                            }}
                            style={{
                              width: `${pct}%`,
                              transformOrigin: 'left',
                            }}
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.45)]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#64748B]">
                <strong className="text-[#102A43]">Important Disclaimer:</strong> All
                figures above are preliminary illustrative estimates prepared for this
                academic proposal and are not official university quotations. Actual
                implementation costs depend on institutional requirements, chosen
                technologies, and deployment scope.
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 11: EXPECTED BENEFITS */}
      <section id="benefits" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 11 · Expected Benefits"
            title="Proposed Value Across Every Campus Stakeholder Group"
            subtitle="Expected operational and communication improvements resulting from centralized complaint and feedback workflows."
          />

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXPECTED_BENEFITS.map((group, idx) => (
              <TiltCard
                key={group.id}
                inStaggerGrid
                className="rounded-2xl border border-[#102A43]/10 bg-gradient-to-b from-[#EFF6FF]/65 to-white p-7 transition-all duration-200 hover:border-[#2563EB]/35 hover:shadow-md"
              >
                <span className="font-mono text-xs font-semibold text-[#2563EB]">
                  Benefit Group 0{idx + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#102A43]">
                  {group.audience}
                </h3>
                <ul className="mt-5 space-y-3 border-t border-[#102A43]/10 pt-5">
                  {group.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#1E293B]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </StaggerGrid>

          {/* Visual Campus Benefits Showcase */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.studentTeamCommons.src}
              alt={CAMPUS_PHOTOS.studentTeamCommons.alt}
              caption={CAMPUS_PHOTOS.studentTeamCommons.caption}
              aspectClass="aspect-[16/10]"
            />
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.libraryReadingHall.src}
              alt={CAMPUS_PHOTOS.libraryReadingHall.alt}
              caption={CAMPUS_PHOTOS.libraryReadingHall.caption}
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* SECTION 12: PRIVACY, SECURITY AND LIMITATIONS */}
      <section id="security" className="bg-[#F8FAFC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 12 · Privacy, Security & Practical Limitations"
            title="Responsible Data Governance and Implementation Requirements"
            subtitle="Balanced digital systems pair technical safeguards with clear institutional policies, realistic operational planning, and staff readiness."
          />

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Safeguards */}
            <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              {SECURITY_PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.title}
                  variants={staggerItemVariants}
                  whileHover={shouldReduceMotion ? undefined : {y: -2}}
                  className="rounded-2xl border border-[#102A43]/10 bg-white p-5 transition-shadow duration-200 hover:border-[#2563EB]/30 hover:shadow-sm"
                >
                  <div className="flex items-center gap-2.5 text-[#2563EB]">
                    {idx % 2 === 0 ? (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Lock className="h-4 w-4" aria-hidden="true" />
                    )}
                    <h3 className="font-display text-sm font-bold text-[#102A43]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </StaggerGrid>

            {/* Student Support Consultation Photo + Practical Prerequisites */}
            <div className="space-y-6 lg:col-span-4">
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.itServiceHelpdesk.src}
                alt={CAMPUS_PHOTOS.itServiceHelpdesk.alt}
                caption={CAMPUS_PHOTOS.itServiceHelpdesk.caption}
                aspectClass="aspect-[4/3]"
              />

              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.5, ease: LUXURY_EASE}}
                className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-7 text-white"
              >
                <div>
                  <div className="flex items-center gap-2 text-[#22D3EE]">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-base font-bold">
                      Practical Prerequisites
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-white/75">
                    Successful adoption requires organizational alignment alongside
                    software deployment:
                  </p>
                  <ul className="mt-5 space-y-3 border-t border-white/15 pt-5">
                    {PRACTICAL_REQUIREMENTS.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <Database
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
                          aria-hidden="true"
                        />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 13: CONCLUSION */}
      <section
        id="conclusion"
        className="relative overflow-hidden bg-gradient-to-br from-[#102A43] via-[#133558] to-[#1E3A8A] py-20 text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-gradient-slow bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16),transparent_60%)]"
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <motion.p
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.45, ease: LUXURY_EASE}}
            className="text-xs font-semibold tracking-wider text-[#22D3EE]"
          >
            Section 13 · Conclusion
          </motion.p>

          <motion.h2
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.55, delay: 0.08, ease: LUXURY_EASE}}
            className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl text-balance"
          >
            Establishing Transparent, Responsive Campus Communication
          </motion.h2>

          <motion.p
            initial={{opacity: 0, y: 16}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.55, delay: 0.16, ease: LUXURY_EASE}}
            className="mt-6 text-base leading-[1.8] text-white/85"
          >
            By replacing fragmented manual procedures with a centralized digital
            workflow, <strong>Digital Campus</strong> demonstrates how purposeful software
            design can make complaint and feedback management more organized, transparent,
            accessible, and responsive. Thoughtful technology bridges communication gaps
            between students and university administration—turning everyday concerns into
            structured opportunities for institutional improvement.
          </motion.p>

          <motion.blockquote
            initial={{opacity: 0, scale: 0.98}}
            whileInView={{opacity: 1, scale: 1}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.55, delay: 0.24, ease: LUXURY_EASE}}
            className="mt-10 border-t border-white/15 pt-8 font-display text-xl font-bold tracking-tight text-[#22D3EE] sm:text-2xl"
          >
            &ldquo;Building a More Connected, Responsive, and Student-Centered Campus.&rdquo;
          </motion.blockquote>
        </div>
      </section>
    </>
  );
}
