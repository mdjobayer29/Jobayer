import {type ChangeEvent, type FormEvent, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  Info,
  LifeBuoy,
  Lock,
  Scale,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  SAFETY_ADMIN_WORKFLOW_STEPS,
  SAFETY_COMPLAINT_GROUPS,
  SAFETY_CONTACT_PLACEHOLDERS,
  SAFETY_GUIDANCE_ITEMS,
  SAFETY_PROTECTION_SAFEGUARDS,
  SAFETY_TRACKING_STATUSES,
  type SafetyTrackingStatus,
  SAFETY_URGENCY_LEVELS,
  type SafetyUrgencyLevel,
} from '../data/digitalCampusData';
import {
  AnimatedCounter,
  CampusPhotoFrame,
  LUXURY_EASE,
  SectionHeading,
  StaggerGrid,
  staggerItemVariants,
  TiltCard,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

type SafetyTab = 'report' | 'track' | 'restricted-dashboard';

interface TrackedCaseRecord {
  referenceId: string;
  urgency: SafetyUrgencyLevel;
  statusIndex: number;
  categoryGroup: string;
}

const INITIAL_TRACKED_CASES: TrackedCaseRecord[] = [
  {
    referenceId: 'SAFE-2026-104',
    urgency: 'Medium Priority',
    statusIndex: 3, // Under Investigation
    categoryGroup: 'B. Harassment and Intimidation',
  },
  {
    referenceId: 'SAFE-2026-089',
    urgency: 'Standard Priority',
    statusIndex: 5, // Resolved
    categoryGroup: 'C. Campus Safety Concerns',
  },
  {
    referenceId: 'SAFE-2026-112',
    urgency: 'High Priority',
    statusIndex: 1, // Under Initial Review
    categoryGroup: 'A. Physical Assault',
  },
];

export function StudentSafetyReportingSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<SafetyTab>('report');

  // Confidential Reporting Form State (Prototype Only)
  const [category, setCategory] = useState<string>(
    SAFETY_COMPLAINT_GROUPS[0].items[0],
  );
  const [incidentDate, setIncidentDate] = useState('');
  const [incidentTime, setIncidentTime] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [personInvolved, setPersonInvolved] = useState('');
  const [witnessInfo, setWitnessInfo] = useState('');
  const [evidenceFileName, setEvidenceFileName] = useState<string>('');
  const [contactMethod, setContactMethod] = useState(
    'In-System Confidential Messaging',
  );
  const [urgency, setUrgency] = useState<SafetyUrgencyLevel>('Medium Priority');
  const [isRetaliationReport, setIsRetaliationReport] = useState(false);
  const [requestConfidentialFollowUp, setRequestConfidentialFollowUp] =
    useState(true);
  const [formError, setFormError] = useState('');
  const [generatedReference, setGeneratedReference] = useState<string | null>(
    null,
  );

  // Tracking & Aggregated Dashboard State
  const [trackedCases, setTrackedCases] =
    useState<TrackedCaseRecord[]>(INITIAL_TRACKED_CASES);
  const [lookupInput, setLookupInput] = useState('SAFE-2026-104');

  // Aggregated Counts (no sensitive records exposed)
  const totalReports = 18 + (trackedCases.length - INITIAL_TRACKED_CASES.length);
  const awaitingInitialReview =
    3 +
    trackedCases.filter(
      (c) =>
        c.statusIndex <= 1 &&
        !INITIAL_TRACKED_CASES.some((init) => init.referenceId === c.referenceId),
    ).length;
  const highPriorityCount =
    4 +
    trackedCases.filter(
      (c) =>
        c.urgency === 'High Priority' &&
        !INITIAL_TRACKED_CASES.some((init) => init.referenceId === c.referenceId),
    ).length;
  const underReviewCount = 6;
  const resolvedReportsCount = 9;

  const matchedCase = trackedCases.find(
    (c) => c.referenceId.toUpperCase() === lookupInput.trim().toUpperCase(),
  );

  const handleEvidenceChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEvidenceFileName(
        `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`,
      );
    } else {
      setEvidenceFileName('');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (!incidentDate || !location.trim() || description.trim().length < 12) {
      setFormError(
        'Please specify the incident date, location, and a brief incident description (at least 12 characters). Person involved and witness information remain optional.',
      );
      return;
    }

    const refId = `SAFE-2026-${Math.floor(200 + Math.random() * 799)}`;
    const matchedGroup =
      SAFETY_COMPLAINT_GROUPS.find((g) =>
        (g.items as readonly string[]).includes(category),
      )?.group ?? 'Safety Report';

    setTrackedCases((prev) => [
      {
        referenceId: refId,
        urgency,
        statusIndex: 0, // Submitted
        categoryGroup: matchedGroup,
      },
      ...prev,
    ]);

    setGeneratedReference(refId);
    setLookupInput(refId);
    setDescription('');
    setPersonInvolved('');
    setWitnessInfo('');
    setEvidenceFileName('');
    setIsRetaliationReport(false);
  };

  return (
    <section
      id="student-safety"
      aria-labelledby="student-safety-heading"
      className="border-t border-[#102A43]/10 bg-gradient-to-b from-[#F8FAFC] via-[#EFF6FF]/65 to-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header + Ethical Principle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Dedicated Safety Module · Student Safety & Incident Reporting System"
            title="Confidential Safety, Physical Assault & Harassment Reporting"
            subtitle="A privacy-focused institutional reporting workflow enabling students to report physical assault, harassment, threats, intimidation, and campus safety concerns with dignity and structured due process."
          />

          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.5, ease: LUXURY_EASE}}
            className="max-w-md rounded-2xl border border-[#2563EB]/25 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-bold text-[#102A43]">
              Ethical Scope &amp; Institutional Boundaries
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
              Digital Campus is proposed as a structured reporting and case-management
              platform—not a replacement for emergency services, law enforcement, or
              formal university disciplinary procedures.
            </p>
          </motion.div>
        </div>

        {/* Immediate Danger Notice + Student Support & Safety Guidance */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {/* Calm Immediate Danger Advisory */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, ease: LUXURY_EASE}}
              className="rounded-2xl border border-[#2563EB]/30 bg-[#102A43] p-6 text-white shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/15 text-[#22D3EE]">
                  <Info className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Important Notice: Not an Emergency Response Service
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    An online submission is <strong>not</strong> an emergency response
                    service. If you or someone else is in immediate danger, please seek
                    immediate help from appropriate campus authorities or local emergency
                    services rather than waiting for an online review.
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-white/15 pt-4 sm:grid-cols-3">
                {SAFETY_CONTACT_PLACEHOLDERS.map((contact) => (
                  <div
                    key={contact.label}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                  >
                    <dt className="text-[11px] font-semibold text-[#22D3EE]">
                      {contact.label}
                    </dt>
                    <dd className="mt-1 text-xs leading-snug text-white/85">
                      {contact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            {/* Student Support & Safety Guidance Panel */}
            <div className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#2563EB]">
                <LifeBuoy className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#102A43]">
                  Student Support &amp; Safety Guidance
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {SAFETY_GUIDANCE_ITEMS.map((item, idx) => (
                  <div
                    key={item.title}
                    className={`rounded-xl border border-[#102A43]/10 bg-[#EFF6FF]/45 p-4 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <p className="font-display text-xs font-bold text-[#102A43]">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Respectful Consultation Visual + 3 Urgency Levels */}
          <div className="space-y-6 lg:col-span-5">
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.supportConsultation.src}
              alt={CAMPUS_PHOTOS.supportConsultation.alt}
              caption={CAMPUS_PHOTOS.supportConsultation.caption}
              aspectClass="aspect-[16/10]"
            />

            <div className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#102A43]">
                Urgency Classification Levels
              </h3>
              <div className="mt-4 space-y-3">
                {SAFETY_URGENCY_LEVELS.map((level, idx) => (
                  <div
                    key={level.id}
                    className="rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-[#102A43]">
                        {level.label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                        Tier 0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                      {level.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 1. Types of Safety Complaints (A, B, C) */}
        <div className="mt-12">
          <h3 className="font-display text-xl font-bold text-[#102A43]">
            Types of Safety Complaints Supported
          </h3>
          <StaggerGrid className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {SAFETY_COMPLAINT_GROUPS.map((group) => (
              <TiltCard
                key={group.group}
                inStaggerGrid
                className="rounded-2xl border border-[#102A43]/10 bg-white p-6"
              >
                <div className="flex items-center gap-2.5 text-[#2563EB]">
                  <Shield className="h-4 w-4" aria-hidden="true" />
                  <h4 className="font-display text-base font-bold text-[#102A43]">
                    {group.group}
                  </h4>
                </div>
                <ul className="mt-4 space-y-2.5 border-t border-[#102A43]/10 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            ))}
          </StaggerGrid>
        </div>

        {/* Confidentiality Safeguards & 7-Step Restricted Admin Review Process */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* 10 Safeguards + Honest Confidentiality Disclosure */}
          <div className="rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-7 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[#2563EB]">
              <Lock className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#102A43]">
                Confidentiality &amp; Student Protection Safeguards
              </h3>
            </div>
            <p className="mt-2.5 rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF]/65 p-3.5 text-xs leading-relaxed text-[#102A43]/85">
              <strong>Transparency Notice:</strong> Digital Campus does not promise
              absolute anonymity or guaranteed confidentiality in all circumstances, as
              essential details may need to be shared with authorized personnel for
              appropriate investigation, student protection, and safety compliance.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SAFETY_PROTECTION_SAFEGUARDS.map((guard) => (
                <li
                  key={guard}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/85"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{guard}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 7-Step Restricted Administrative Review Process */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-6 text-white sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 text-[#22D3EE]">
                <Scale className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  Restricted Administrative Review Process
                </h3>
              </div>
              <ol className="mt-5 space-y-3 border-t border-white/15 pt-5">
                {SAFETY_ADMIN_WORKFLOW_STEPS.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-xs leading-relaxed text-white/90"
                  >
                    <span className="font-mono font-bold text-[#22D3EE] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <p className="mt-6 rounded-xl border border-white/15 bg-white/[0.06] p-3.5 text-xs leading-relaxed text-white/85">
              <strong>Due Process &amp; Impartiality:</strong> Submitting a report does
              not automatically declare any accused person guilty. The proposed workflow
              maintains fairness, impartiality, and due process for everyone involved.
            </p>
          </div>
        </div>

        {/* Interactive Proposed Safety System Prototype */}
        <div className="mt-14 rounded-3xl border border-[#102A43]/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(16,42,67,0.16)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#102A43]/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Proposed Safety Module Interface Prototype
              </p>
              <h3
                id="student-safety-heading"
                className="mt-1 font-display text-2xl font-bold text-[#102A43]"
              >
                {activeTab === 'report' && 'Confidential Incident Reporting Form'}
                {activeTab === 'track' && 'Secure Incident Status Lookup'}
                {activeTab === 'restricted-dashboard' &&
                  'Restricted Safety Dashboard (Conceptual Authorized View)'}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Illustrative interface demonstration · Does not transmit data to
                external servers or replace campus emergency procedures
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Student Safety system prototype views"
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-1 lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'report'}
                onClick={() => setActiveTab('report')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'report'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Report Incident</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'track'}
                onClick={() => setActiveTab('track')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'track'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Track Reference</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'restricted-dashboard'}
                onClick={() => setActiveTab('restricted-dashboard')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'restricted-dashboard'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restricted Dashboard</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'report' && (
              <motion.form
                key="safety-report-form"
                onSubmit={handleSubmit}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-6"
              >
                {/* Category + Date + Time + Location */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="sm:col-span-2 lg:col-span-1">
                    <label
                      htmlFor="safe-category"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Incident Category
                    </label>
                    <select
                      id="safe-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {SAFETY_COMPLAINT_GROUPS.map((grp) => (
                        <optgroup key={grp.group} label={grp.group}>
                          {grp.items.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="safe-date"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Incident Date
                    </label>
                    <input
                      id="safe-date"
                      type="date"
                      value={incidentDate}
                      onChange={(e) => setIncidentDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="safe-time"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Approximate Incident Time
                    </label>
                    <input
                      id="safe-time"
                      type="time"
                      value={incidentTime}
                      onChange={(e) => setIncidentTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="safe-location"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Incident Location
                    </label>
                    <input
                      id="safe-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Corridor / Stairwell / Lab Building"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Urgency Classification Selector */}
                <div>
                  <span className="block text-xs font-semibold text-[#102A43]">
                    Urgency Level
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {SAFETY_URGENCY_LEVELS.map((lvl) => {
                      const active = urgency === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setUrgency(lvl.id)}
                          className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2563EB] bg-[#EFF6FF]'
                              : 'border-[#102A43]/10 bg-[#F8FAFC] hover:border-[#2563EB]/35'
                          }`}
                        >
                          <p className="font-display text-xs font-bold text-[#102A43]">
                            {lvl.label}
                          </p>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                            {lvl.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label
                    htmlFor="safe-description"
                    className="block text-xs font-semibold text-[#102A43]"
                  >
                    Description of the Incident
                  </label>
                  <textarea
                    id="safe-description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide objective details about what occurred, sequence of events, or any immediate safety concerns..."
                    className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Optional Person Involved, Witness, Evidence, Preferred Contact */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label
                      htmlFor="safe-person"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Person or Group Involved (Optional)
                    </label>
                    <input
                      id="safe-person"
                      type="text"
                      value={personInvolved}
                      onChange={(e) => setPersonInvolved(e.target.value)}
                      placeholder="Leave blank if unknown"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="safe-witness"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Witness Information (Optional)
                    </label>
                    <input
                      id="safe-witness"
                      type="text"
                      value={witnessInfo}
                      onChange={(e) => setWitnessInfo(e.target.value)}
                      placeholder="Optional witness context"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="safe-evidence"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Supporting Evidence (Optional)
                    </label>
                    <label
                      htmlFor="safe-evidence"
                      className="mt-1.5 flex w-full cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#2563EB]/40 bg-[#EFF6FF]/45 px-3 py-2.5 text-xs font-medium text-[#102A43] hover:bg-[#EFF6FF]"
                    >
                      <Upload className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span className="truncate">
                        {evidenceFileName || 'Attach optional file (prototype)'}
                      </span>
                    </label>
                    <input
                      id="safe-evidence"
                      type="file"
                      onChange={handleEvidenceChange}
                      className="sr-only"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="safe-contact"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="safe-contact"
                      value={contactMethod}
                      onChange={(e) => setContactMethod(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      <option value="In-System Confidential Messaging">
                        In-System Confidential Messaging
                      </option>
                      <option value="Scheduled Private Office Consultation">
                        Scheduled Private Office Consultation
                      </option>
                      <option value="Institutional Email (Optional)">
                        Institutional Email (Optional)
                      </option>
                      <option value="Status Tracking Only (No Direct Contact)">
                        Status Tracking Only (No Direct Contact)
                      </option>
                    </select>
                  </div>
                </div>

                {/* Retaliation & Confidential Follow-Up Options */}
                <div className="flex flex-col gap-3 rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/45 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#102A43]">
                    <input
                      type="checkbox"
                      checked={isRetaliationReport}
                      onChange={(e) => setIsRetaliationReport(e.target.checked)}
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                    <span>
                      Flag as a report of retaliation or further intimidation following
                      a prior submission
                    </span>
                  </label>
                  <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#102A43]">
                    <input
                      type="checkbox"
                      checked={requestConfidentialFollowUp}
                      onChange={(e) =>
                        setRequestConfidentialFollowUp(e.target.checked)
                      }
                      className="h-4 w-4 accent-[#2563EB]"
                    />
                    <span>Request confidential follow-up communication</span>
                  </label>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900"
                  >
                    {formError}
                  </p>
                )}

                {generatedReference && (
                  <motion.div
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-2.5">
                      <ClipboardCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <div className="text-xs text-[#102A43]">
                        <p className="font-bold">
                          Incident Reference Generated:{' '}
                          <span className="font-mono text-[#2563EB]">
                            {generatedReference}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#64748B]">
                          Use this reference number in the Track Reference tab to view
                          high-level status milestones without exposing sensitive case
                          details.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('track')}
                      className="self-start rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#102A43] sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Track Reference Status
                    </button>
                  </motion.div>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#102A43]/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#64748B]">
                    You can submit even without knowing the identity of the person
                    involved. Unnecessary personal details are never required.
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : {scale: 1.02}}
                    whileTap={shouldReduceMotion ? undefined : {scale: 0.97}}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#102A43] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Preview Confidential Report</span>
                  </motion.button>
                </div>
              </motion.form>
            )}

            {activeTab === 'track' && (
              <motion.div
                key="safety-track-view"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-6"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="safe-lookup-input"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Incident Reference Number
                    </label>
                    <input
                      id="safe-lookup-input"
                      type="text"
                      value={lookupInput}
                      onChange={(e) => setLookupInput(e.target.value)}
                      placeholder="Enter reference (e.g., SAFE-2026-104)"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-4 py-2.5 font-mono text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {trackedCases.slice(0, 3).map((sample) => (
                      <button
                        key={sample.referenceId}
                        type="button"
                        onClick={() => setLookupInput(sample.referenceId)}
                        className={`rounded-lg border px-3 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                          lookupInput.trim().toUpperCase() === sample.referenceId
                            ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                            : 'border-[#102A43]/15 bg-white text-[#64748B] hover:text-[#102A43]'
                        }`}
                      >
                        {sample.referenceId}
                      </button>
                    ))}
                  </div>
                </div>

                {matchedCase ? (
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/45 p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#102A43]/10 pb-4">
                      <div>
                        <p className="font-mono text-xs font-bold text-[#2563EB]">
                          Reference: {matchedCase.referenceId}
                        </p>
                        <p className="mt-1 text-sm font-semibold text-[#102A43]">
                          {matchedCase.categoryGroup} · {matchedCase.urgency}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#102A43]">
                        Current Status:{' '}
                        {SAFETY_TRACKING_STATUSES[matchedCase.statusIndex]}
                      </span>
                    </div>

                    {/* 7-Status Progression */}
                    <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-7">
                      {SAFETY_TRACKING_STATUSES.map(
                        (status: SafetyTrackingStatus, idx: number) => {
                          const completed = idx <= matchedCase.statusIndex;
                          const isCurrent = idx === matchedCase.statusIndex;
                          return (
                            <div
                              key={status}
                              className={`rounded-xl border p-3 transition-colors ${
                                isCurrent
                                  ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                  : completed
                                    ? 'border-[#2563EB]/30 bg-white text-[#102A43]'
                                    : 'border-[#102A43]/10 bg-[#F8FAFC] text-[#64748B]'
                              }`}
                            >
                              <p
                                className={`font-mono text-[10px] font-semibold tabular-nums ${
                                  isCurrent ? 'text-[#22D3EE]' : 'text-[#2563EB]'
                                }`}
                              >
                                0{idx + 1}
                              </p>
                              <p className="mt-1 text-xs font-semibold leading-snug">
                                {status}
                              </p>
                            </div>
                          );
                        },
                      )}
                    </div>

                    <p className="mt-5 text-xs leading-relaxed text-[#64748B]">
                      Privacy Guard: Ordinary status lookups display procedural
                      milestones only and never expose sensitive investigation notes,
                      witness names, or evidence files.
                    </p>
                  </div>
                ) : (
                  <p className="rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-5 text-xs text-[#64748B]">
                    No illustrative reference matched &ldquo;{lookupInput}&rdquo;. Try
                    selecting one of the sample reference buttons above or submit a
                    prototype report first.
                  </p>
                )}
              </motion.div>
            )}

            {activeTab === 'restricted-dashboard' && (
              <motion.div
                key="safety-restricted-dashboard"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-6"
              >
                <div className="rounded-xl border border-[#2563EB]/25 bg-[#EFF6FF] px-4 py-3 text-xs text-[#102A43]">
                  <strong>Restricted Access Notice:</strong> Only specifically
                  authorized personnel may access individual case records. Student names,
                  incident descriptions, photographs, and evidence are never displayed
                  in aggregated statistical views.
                </div>

                {/* 5 Aggregated KPI Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Total Safety Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={totalReports} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Awaiting Initial Review
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={awaitingInitialReview} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-5 text-white">
                    <p className="text-xs font-medium text-[#22D3EE]">
                      High-Priority Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-white tabular-nums">
                      <AnimatedCounter target={highPriorityCount} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Reports Under Review
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={underReviewCount} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF] p-5">
                    <p className="text-xs font-medium text-[#2563EB]">
                      Resolved Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={resolvedReportsCount} />
                    </p>
                  </div>
                </div>

                {/* Aggregated Category Overview (No Individual Records) */}
                <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-6">
                  <h4 className="font-display text-sm font-bold text-[#102A43]">
                    Case Access &amp; Audit Governance Summary
                  </h4>
                  <div className="mt-4 grid grid-cols-1 gap-4 text-xs text-[#64748B] md:grid-cols-3">
                    <div className="rounded-xl border border-[#102A43]/10 bg-white p-4">
                      <p className="font-semibold text-[#102A43]">
                        Role-Locked Case Queue
                      </p>
                      <p className="mt-1 leading-relaxed">
                        Individual case files are encrypted and accessible solely to
                        designated safety committee reviewers.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#102A43]/10 bg-white p-4">
                      <p className="font-semibold text-[#102A43]">
                        Immutable Audit Trail
                      </p>
                      <p className="mt-1 leading-relaxed">
                        Every authorized view or status update logs a timestamped
                        accountability entry without exposing complainant identity.
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#102A43]/10 bg-white p-4">
                      <p className="font-semibold text-[#102A43]">
                        Impartial Review Protocol
                      </p>
                      <p className="mt-1 leading-relaxed">
                        Cases progress through structured institutional verification
                        respecting fairness and due process for all parties.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
