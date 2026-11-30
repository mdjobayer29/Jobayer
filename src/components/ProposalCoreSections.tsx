import {useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  AlertCircle,
  BarChart3,
  Bell,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  GitBranch,
  Inbox,
  LayoutDashboard,
  MessageSquarePlus,
  Route,
  SearchCheck,
  Shield,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  EXECUTIVE_HIGHLIGHTS,
  KEY_FEATURES,
  PROBLEM_CHALLENGES,
  PROCESS_COMPARISON,
  PROJECT_OBJECTIVES,
  PROPOSED_WORKFLOW_STEPS,
} from '../data/digitalCampusData';
import {
  CampusPhotoFrame,
  LUXURY_EASE,
  SectionDivider,
  SectionHeading,
  StaggerGrid,
  staggerItemVariants,
  TiltCard,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

const OBJECTIVE_ICONS = [
  FileText,
  Inbox,
  MessageSquarePlus,
  SearchCheck,
  FileSpreadsheet,
  ClipboardCheck,
  Zap,
  TrendingUp,
];

const FEATURE_ICONS: Record<string, typeof FileText> = {
  submission: FileText,
  feedback: MessageSquarePlus,
  tracking: SearchCheck,
  routing: Route,
  dashboard: LayoutDashboard,
  notifications: Bell,
  categories: FolderKanban,
  analytics: BarChart3,
  privacy: Shield,
};

export function ProposalCoreSections() {
  const shouldReduceMotion = useReducedMotion();
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(0);

  return (
    <>
      {/* SECTION 2: EXECUTIVE SUMMARY */}
      <section
        id="overview"
        className="border-b border-[#102A43]/10 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                kicker="Section 02 · Executive Summary"
                title="A Unified Digital Hub for Campus Complaints and Feedback"
                subtitle="Replacing fragmented paper channels with structured intake, transparent tracking, and accountable department coordination."
              />

              <motion.div
                initial={{opacity: 0, y: 18}}
                whileInView={{opacity: 1, y: 0}}
                viewport={VIEWPORT_ONCE}
                transition={{duration: 0.55, delay: 0.12, ease: LUXURY_EASE}}
                className="mt-7 space-y-4 text-base leading-[1.75] text-[#1E293B]/85"
              >
                <p>
                  Traditional university complaint and feedback procedures can often be
                  fragmented, time-consuming, and difficult for students to monitor once a
                  request is submitted. Paper slips, scattered emails, and informal verbal
                  reports make structured follow-up challenging for both students and staff.
                </p>
                <p>
                  <strong>Digital Campus</strong> is proposed as a centralized web-based
                  platform where students can submit complaints, share campus feedback,
                  monitor real-time status updates, and receive official responses.
                  Simultaneously, authorized university personnel can review, categorize,
                  assign, monitor, and resolve submissions within an organized workflow.
                </p>
              </motion.div>

              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.courtyardWalkway.src}
                alt={CAMPUS_PHOTOS.courtyardWalkway.alt}
                caption={CAMPUS_PHOTOS.courtyardWalkway.caption}
                aspectClass="aspect-[16/9]"
                className="mt-7"
              />
            </div>

            <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
              {EXECUTIVE_HIGHLIGHTS.map((item, idx) => (
                <TiltCard
                  key={item.id}
                  inStaggerGrid
                  className="group rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/65 p-6 transition-colors duration-200 hover:border-[#2563EB]/35 hover:bg-white hover:shadow-[0_16px_40px_-16px_rgba(37,99,235,0.2)]"
                >
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#102A43]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {item.detail}
                  </p>
                </TiltCard>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* SECTION 3: BACKGROUND AND PROBLEM STATEMENT */}
      <section
        id="problem"
        className="border-b border-[#102A43]/10 bg-gradient-to-b from-[#F8FAFC] to-[#EFF6FF]/55 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              kicker="Section 03 · Background & Problem Statement"
              title="Potential Challenges in Conventional Campus Complaint Handling"
              subtitle="In growing academic institutions, manual and decentralized reporting channels can create friction for students and administrative teams alike."
            />
            <motion.p
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, delay: 0.1, ease: LUXURY_EASE}}
              className="max-w-sm rounded-xl border border-[#2563EB]/20 bg-white px-4 py-3 text-xs leading-relaxed text-[#1E293B]/75"
            >
              <strong>Academic Note:</strong> The challenges below are framed as
              potential institutional scenarios to motivate the proposed system, not as
              verified empirical findings about Presidency University.
            </motion.p>
          </div>

          {/* Classroom & Campus Academic Discussion Visual Context */}
          <div className="mt-10 grid grid-cols-1 items-center gap-6 rounded-2xl border border-[#102A43]/10 bg-white p-5 shadow-sm lg:grid-cols-12 lg:p-6">
            <div className="lg:col-span-7">
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.lectureDiscussion.src}
                alt={CAMPUS_PHOTOS.lectureDiscussion.alt}
                caption={CAMPUS_PHOTOS.lectureDiscussion.caption}
                aspectClass="aspect-[16/9]"
                className="border-none shadow-none"
              />
            </div>
            <div className="space-y-3 lg:col-span-5 lg:pl-2">
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Academic &amp; Campus Context
              </p>
              <h3 className="font-display text-xl font-bold text-[#102A43]">
                Bridging Classroom Feedback and Campus Operations
              </h3>
              <p className="text-sm leading-relaxed text-[#64748B]">
                Everyday university life spans lecture halls, laboratories, IT
                services, and administrative desks. When communication relies purely
                on paper slips or ad-hoc visits, valuable student observations can
                easily be delayed or overlooked.
              </p>
            </div>
          </div>

          {/* 7 Potential Challenges with Staggered Reveal */}
          <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEM_CHALLENGES.map((item, idx) => (
              <motion.article
                key={item.number}
                variants={staggerItemVariants}
                whileHover={shouldReduceMotion ? undefined : {y: -3}}
                transition={{duration: 0.18, ease: LUXURY_EASE}}
                className={`rounded-2xl border border-[#102A43]/10 bg-white p-6 transition-shadow duration-200 hover:border-[#2563EB]/30 hover:shadow-md ${
                  idx === 6 ? 'sm:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    Challenge {item.number}
                  </span>
                  <AlertCircle
                    className="h-4 w-4 text-[#2563EB]/70"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-3 font-display text-base font-bold text-[#102A43]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </StaggerGrid>

          {/* Traditional Manual vs Digital Campus Comparison */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.55, ease: LUXURY_EASE}}
            className="mt-12 overflow-hidden rounded-2xl border border-[#102A43]/10 bg-white shadow-sm"
          >
            <div className="border-b border-[#102A43]/10 bg-[#102A43] px-6 py-4 text-white">
              <h3 className="font-display text-base font-bold">
                Traditional Manual Process vs. Proposed Digital Campus Approach
              </h3>
            </div>
            <div className="divide-y divide-[#102A43]/10">
              {PROCESS_COMPARISON.map((row, idx) => (
                <motion.div
                  key={row.dimension}
                  initial={{opacity: 0, x: -10}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={VIEWPORT_ONCE}
                  transition={{duration: 0.4, delay: idx * 0.05, ease: LUXURY_EASE}}
                  className="grid grid-cols-1 gap-4 px-6 py-5 transition-colors hover:bg-[#EFF6FF]/30 md:grid-cols-12 md:items-center"
                >
                  <div className="font-display text-sm font-bold text-[#102A43] md:col-span-3">
                    {row.dimension}
                  </div>
                  <div className="text-sm text-[#64748B] md:col-span-4">
                    <span className="block text-[11px] font-semibold text-[#1E293B]/55 md:hidden">
                      Traditional Process
                    </span>
                    {row.traditional}
                  </div>
                  <div className="flex items-start gap-2.5 text-sm font-medium text-[#102A43] md:col-span-5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{row.digital}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 4: PROPOSED SOLUTION */}
      <section id="solution" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 04 · Proposed Solution"
            title="Centralized 9-Step Complaint & Feedback Resolution Workflow"
            subtitle="Digital Campus structures every submission from initial intake to verified closure, giving students clarity and staff actionable organization."
          />

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Interactive Animated 9-Step Selector */}
            <StaggerGrid className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-7">
              {PROPOSED_WORKFLOW_STEPS.map((item, idx) => {
                const isSelected = idx === activeWorkflowStep;
                return (
                  <motion.button
                    key={item.step}
                    type="button"
                    variants={staggerItemVariants}
                    whileHover={shouldReduceMotion ? undefined : {y: -2}}
                    whileTap={shouldReduceMotion ? undefined : {scale: 0.98}}
                    onClick={() => setActiveWorkflowStep(idx)}
                    className={`relative rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm'
                        : 'border-[#102A43]/10 bg-white hover:border-[#2563EB]/35'
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isSelected ? 'text-[#2563EB]' : 'text-[#64748B]'
                      }`}
                    >
                      Step 0{item.step}
                    </span>
                    <p className="mt-1.5 font-display text-sm font-bold text-[#102A43]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {item.detail}
                    </p>
                  </motion.button>
                );
              })}
            </StaggerGrid>

            {/* Animated Workflow Illustration Panel */}
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.55, ease: LUXURY_EASE}}
              className="animate-gradient-slow rounded-2xl border border-[#102A43]/10 bg-gradient-to-br from-[#102A43] via-[#133558] to-[#1E3A8A] p-7 text-white shadow-lg lg:col-span-5"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeWorkflowStep}
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -8}}
                  transition={{duration: 0.22, ease: LUXURY_EASE}}
                >
                  <div className="flex items-center justify-between border-b border-white/15 pb-4">
                    <div>
                      <p className="text-xs font-semibold text-[#22D3EE]">
                        Proposed Workflow Inspector
                      </p>
                      <p className="mt-1 font-display text-lg font-bold">
                        Step 0{PROPOSED_WORKFLOW_STEPS[activeWorkflowStep].step}:{' '}
                        {PROPOSED_WORKFLOW_STEPS[activeWorkflowStep].title}
                      </p>
                    </div>
                    <GitBranch
                      className="h-6 w-6 text-[#22D3EE]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-4 min-h-[44px] text-sm leading-relaxed text-white/85">
                    {PROPOSED_WORKFLOW_STEPS[activeWorkflowStep].detail}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Visual Progress Bar across 9 steps */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-white/70">
                  <span>Workflow Progression</span>
                  <span className="font-mono tabular-nums">
                    {activeWorkflowStep + 1} / {PROPOSED_WORKFLOW_STEPS.length}
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
                  <motion.div
                    animate={{
                      width: `${
                        ((activeWorkflowStep + 1) /
                          PROPOSED_WORKFLOW_STEPS.length) *
                        100
                      }%`,
                    }}
                    transition={{duration: 0.36, ease: LUXURY_EASE}}
                    className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
                  />
                </div>
              </div>

              {/* Mini Architecture Flow Diagram */}
              <div className="mt-7 grid grid-cols-3 gap-2.5 text-center text-[11px]">
                <div
                  className={`rounded-xl border p-3 transition-all duration-200 ${
                    activeWorkflowStep <= 3
                      ? 'border-[#22D3EE] bg-white/15 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]'
                      : 'border-white/10 bg-white/5 text-white/65'
                  }`}
                >
                  <FileText
                    className="mx-auto h-4 w-4 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <p className="mt-1.5 font-semibold">Student Intake</p>
                  <p className="text-[10px] text-white/60">Steps 1–4</p>
                </div>
                <div
                  className={`rounded-xl border p-3 transition-all duration-200 ${
                    activeWorkflowStep >= 4 && activeWorkflowStep <= 6
                      ? 'border-[#22D3EE] bg-white/15 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]'
                      : 'border-white/10 bg-white/5 text-white/65'
                  }`}
                >
                  <Building2
                    className="mx-auto h-4 w-4 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <p className="mt-1.5 font-semibold">Dept. Handling</p>
                  <p className="text-[10px] text-white/60">Steps 5–7</p>
                </div>
                <div
                  className={`rounded-xl border p-3 transition-all duration-200 ${
                    activeWorkflowStep >= 7
                      ? 'border-[#22D3EE] bg-white/15 text-white shadow-[0_0_20px_-6px_rgba(34,211,238,0.4)]'
                      : 'border-white/10 bg-white/5 text-white/65'
                  }`}
                >
                  <CheckCircle2
                    className="mx-auto h-4 w-4 text-[#22D3EE]"
                    aria-hidden="true"
                  />
                  <p className="mt-1.5 font-semibold">Verified Closure</p>
                  <p className="text-[10px] text-white/60">Steps 8–9</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3">
                <motion.button
                  type="button"
                  whileTap={shouldReduceMotion ? undefined : {scale: 0.96}}
                  onClick={() =>
                    setActiveWorkflowStep((prev) =>
                      prev === 0 ? PROPOSED_WORKFLOW_STEPS.length - 1 : prev - 1,
                    )
                  }
                  className="rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                >
                  Previous Step
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={shouldReduceMotion ? undefined : {scale: 0.96}}
                  onClick={() =>
                    setActiveWorkflowStep(
                      (prev) => (prev + 1) % PROPOSED_WORKFLOW_STEPS.length,
                    )
                  }
                  className="rounded-lg bg-[#22D3EE] px-4 py-2 text-xs font-bold text-[#102A43] transition-colors hover:bg-white cursor-pointer"
                >
                  Next Step
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Visual Pair: Student Submission & Staff Administrative Review */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.studentLaptopPortal.src}
              alt={CAMPUS_PHOTOS.studentLaptopPortal.alt}
              caption={CAMPUS_PHOTOS.studentLaptopPortal.caption}
              aspectClass="aspect-[16/10]"
            />
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.adminReview.src}
              alt={CAMPUS_PHOTOS.adminReview.alt}
              caption={CAMPUS_PHOTOS.adminReview.caption}
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* SECTION 5: PROJECT OBJECTIVES */}
      <section
        id="objectives"
        className="bg-gradient-to-b from-[#EFF6FF]/65 to-[#EFF6FF]/35 py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 05 · Project Objectives"
            title="Core Institutional Objectives of Digital Campus"
            subtitle="Eight targeted goals guiding the design of a clear, accountable complaint and feedback platform."
          />

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECT_OBJECTIVES.map((obj, idx) => {
              const Icon = OBJECTIVE_ICONS[idx % OBJECTIVE_ICONS.length];
              return (
                <TiltCard
                  key={obj.id}
                  inStaggerGrid
                  className="group rounded-2xl border border-[#102A43]/10 bg-white p-6 transition-all duration-200 hover:border-[#2563EB]/40 hover:shadow-[0_18px_40px_-18px_rgba(37,99,235,0.28)]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] transition-all duration-200 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#102A43]">
                    {obj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {obj.detail}
                  </p>
                </TiltCard>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION 6: KEY FEATURES OF DIGITAL CAMPUS */}
      <section
        id="features"
        className="relative overflow-hidden bg-[#102A43] py-20 text-white lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 animate-gradient-slow bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.14),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(37,99,235,0.22),transparent_50%)]"
        />

        <div className="relative mx-auto max-w-[1280px] px-6">
          <SectionHeading
            kicker="Section 06 · Key System Capabilities"
            title="Nine Essential Features of the Digital Campus Platform"
            subtitle="Designed specifically for structured student complaint resolution, constructive feedback, and department-level coordination."
            dark
          />

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {KEY_FEATURES.map((feature, idx) => {
              const Icon = FEATURE_ICONS[feature.id] ?? Sparkles;
              return (
                <TiltCard
                  key={feature.id}
                  inStaggerGrid
                  glowColor="rgba(34, 211, 238, 0.14)"
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.045] p-6 backdrop-blur-sm transition-colors duration-200 hover:border-[#22D3EE]/50 hover:bg-white/[0.08]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#22D3EE]/30 bg-[#2563EB]/20 text-[#22D3EE] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-white/45 tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                      {feature.description}
                    </p>

                    {feature.categories && (
                      <ul className="mt-4 grid grid-cols-1 gap-1.5 border-t border-white/10 pt-4 text-xs text-[#22D3EE]">
                        {feature.categories.map((cat) => (
                          <li key={cat} className="flex items-center gap-2">
                            <span aria-hidden="true" className="text-white/40">
                              —
                            </span>
                            <span className="text-white/85">{cat}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </TiltCard>
              );
            })}
          </StaggerGrid>

          {/* Campus Environments Supported by Digital Campus Features */}
          <div className="mt-14 border-t border-white/15 pt-12">
            <div className="mb-6 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#22D3EE]">
                Campus Environment Coverage
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Teacher &amp; Course Feedback, Laboratories, and Administrative Review
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.smartClassroomLecture.src}
                alt={CAMPUS_PHOTOS.smartClassroomLecture.alt}
                caption={CAMPUS_PHOTOS.smartClassroomLecture.caption}
                aspectClass="aspect-[4/3]"
                dark
              />
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.computerLab.src}
                alt={CAMPUS_PHOTOS.computerLab.alt}
                caption="Lab & IT Facilities: Representative university computer lab and student project collaboration."
                aspectClass="aspect-[4/3]"
                dark
              />
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.departmentCoordinatorDesk.src}
                alt={CAMPUS_PHOTOS.departmentCoordinatorDesk.alt}
                caption={CAMPUS_PHOTOS.departmentCoordinatorDesk.caption}
                aspectClass="aspect-[4/3]"
                dark
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
