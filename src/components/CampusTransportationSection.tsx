import {type ChangeEvent, type FormEvent, useMemo, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  AlertTriangle,
  Bus,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSearch,
  Filter,
  Gauge,
  Lock,
  MapPinOff,
  Navigation,
  PhoneOff,
  Radar,
  Route,
  RotateCcw,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  Upload,
  UserCheck,
  UserCog,
  Wrench,
} from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  INITIAL_TRANSPORT_RECORDS,
  TRANSPORT_ACCOUNTABILITY_PILLARS,
  TRANSPORT_BUS_OPTIONS,
  TRANSPORT_COMPLAINT_GROUPS,
  TRANSPORT_EXPECTED_BENEFITS,
  TRANSPORT_IMPROVEMENT_MEASURES,
  TRANSPORT_PRIORITY_LEVELS,
  TRANSPORT_PRIVACY_SAFEGUARDS,
  TRANSPORT_ROUTE_OPTIONS,
  TRANSPORT_SCENARIOS,
  TRANSPORT_TRACKING_STATUSES,
  TRANSPORT_UNIFIED_CATEGORIES,
  TRANSPORT_WORKFLOW_STEPS,
  type TransportAdminRecord,
  type TransportPriorityLevel,
  type TransportScenarioPreset,
  type TransportUnifiedCategory,
} from '../data/digitalCampusData';
import {
  AnimatedCounter,
  CampusPhotoFrame,
  LUXURY_EASE,
  SectionHeading,
  StaggerGrid,
  TiltCard,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

type TransportTab = 'submit' | 'track' | 'admin-dashboard';
type TimeWindowFilter = 'All' | 'Morning' | 'Midday' | 'Evening';

const CATEGORY_GROUP_ICONS = [Gauge, MapPinOff, Clock, ShieldAlert] as const;
const PILLAR_ICONS = [Radar, UserCog, PhoneOff] as const;

function matchesTimeWindow(timeStr: string, windowFilter: TimeWindowFilter): boolean {
  if (windowFilter === 'All') return true;
  const hour = Number(timeStr.split(':')[0]);
  if (Number.isNaN(hour)) return false;
  if (windowFilter === 'Morning') return hour >= 6 && hour < 12;
  if (windowFilter === 'Midday') return hour >= 12 && hour < 17;
  return hour >= 17 && hour <= 22;
}

export function CampusTransportationSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<TransportTab>('submit');
  const [activeWorkflowIndex, setActiveWorkflowIndex] = useState(0);

  // Complaint Submission Form State
  const [busRoute, setBusRoute] = useState<string>(TRANSPORT_ROUTE_OPTIONS[0]);
  const [selectedBusUnit, setSelectedBusUnit] = useState<string>(
    TRANSPORT_BUS_OPTIONS[1],
  );
  const [customVehicleNumber, setCustomVehicleNumber] = useState('');
  const [driverName, setDriverName] = useState('');
  const [staffName, setStaffName] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [incidentTime, setIncidentTime] = useState('');
  const [stopLocation, setStopLocation] = useState('');
  const [category, setCategory] = useState<TransportUnifiedCategory>(
    TRANSPORT_UNIFIED_CATEGORIES[0],
  );
  const [priority, setPriority] =
    useState<TransportPriorityLevel>('High Priority');
  const [repeatedGpsFailure, setRepeatedGpsFailure] = useState(false);
  const [driverChangeDate, setDriverChangeDate] = useState('');
  const [unsuccessfulAttempts, setUnsuccessfulAttempts] = useState('');
  const [description, setDescription] = useState('');
  const [mediaFileName, setMediaFileName] = useState('');
  const [witnessInfo, setWitnessInfo] = useState('');
  const [contactMethod, setContactMethod] = useState(
    'In-System Confidential Messaging',
  );
  const [formError, setFormError] = useState('');
  const [generatedReference, setGeneratedReference] = useState<string | null>(
    null,
  );
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);

  // Tracking & Conceptual Admin Dashboard Records
  const [records, setRecords] = useState<TransportAdminRecord[]>(
    INITIAL_TRANSPORT_RECORDS,
  );
  const [lookupInput, setLookupInput] = useState('TRN-2026-304');

  // Admin Dashboard Filters (Bus number, Route name, Driver assignment, Category, Date & Time, Priority, Status)
  const [filterBusNumber, setFilterBusNumber] = useState('All');
  const [filterRoute, setFilterRoute] = useState('All');
  const [filterDriverAssignment, setFilterDriverAssignment] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterDate, setFilterDate] = useState('');
  const [filterTimeWindow, setFilterTimeWindow] =
    useState<TimeWindowFilter>('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const matchedTrackedCase = records.find(
    (item) => item.referenceId.toUpperCase() === lookupInput.trim().toUpperCase(),
  );

  // Aggregated Dashboard Counts (no public student identities exposed)
  const metrics = useMemo(() => {
    const total = records.length;
    const unsafeDriving = records.filter(
      (r) =>
        r.category === '1. Reckless or Unsafe Driving' ||
        r.category === '2. Dangerous Overtaking and Sudden Braking',
    ).length;
    const gpsFailures = records.filter(
      (r) =>
        r.category === '7. GPS Tracking and Location Accuracy Problems' ||
        r.repeatedGpsFailure,
    ).length;
    const driverReplacements = records.filter(
      (r) =>
        r.category === '5. Frequent Driver Changes' ||
        r.category === '6. Inexperienced or Unfamiliar Driver Concerns',
    ).length;
    const driverCommunication = records.filter(
      (r) => r.category === '8. Driver Communication and Responsiveness',
    ).length;
    const missedPickups = records.filter(
      (r) =>
        r.category === '3. Failure to Follow Designated Bus Stops' ||
        r.category === '4. Missed Student Pickup Points',
    ).length;
    const routeComplaints = records.filter(
      (r) =>
        r.category === '9. Transportation Service Negligence' ||
        r.category === '10. Route Changes and Unexpected Delays',
    ).length;
    const highPriority = records.filter(
      (r) => r.priority === 'High Priority',
    ).length;
    const pending = records.filter(
      (r) => r.status !== 'Resolved' && r.status !== 'Closed',
    ).length;
    const resolved = records.filter(
      (r) => r.status === 'Resolved' || r.status === 'Closed',
    ).length;

    return {
      total,
      unsafeDriving,
      gpsFailures,
      driverReplacements,
      driverCommunication,
      missedPickups,
      routeComplaints,
      highPriority,
      pending,
      resolved,
    };
  }, [records]);

  const filteredRecords = useMemo(() => {
    return records.filter((rec) => {
      if (filterBusNumber !== 'All' && rec.vehicleNumber !== filterBusNumber) {
        return false;
      }
      if (filterRoute !== 'All' && rec.busRoute !== filterRoute) return false;
      if (
        filterDriverAssignment.trim() &&
        !rec.driverAssignment
          .toLowerCase()
          .includes(filterDriverAssignment.trim().toLowerCase())
      ) {
        return false;
      }
      if (filterCategory !== 'All' && rec.category !== filterCategory) {
        return false;
      }
      if (filterDate && rec.incidentDate !== filterDate) return false;
      if (!matchesTimeWindow(rec.incidentTime, filterTimeWindow)) return false;
      if (filterPriority !== 'All' && rec.priority !== filterPriority) {
        return false;
      }
      if (filterStatus !== 'All' && rec.status !== filterStatus) return false;
      return true;
    });
  }, [
    records,
    filterBusNumber,
    filterRoute,
    filterDriverAssignment,
    filterCategory,
    filterDate,
    filterTimeWindow,
    filterPriority,
    filterStatus,
  ]);

  const hasActiveFilters =
    filterBusNumber !== 'All' ||
    filterRoute !== 'All' ||
    filterDriverAssignment.trim() !== '' ||
    filterCategory !== 'All' ||
    filterDate !== '' ||
    filterTimeWindow !== 'All' ||
    filterPriority !== 'All' ||
    filterStatus !== 'All';

  const resetDashboardFilters = () => {
    setFilterBusNumber('All');
    setFilterRoute('All');
    setFilterDriverAssignment('');
    setFilterCategory('All');
    setFilterDate('');
    setFilterTimeWindow('All');
    setFilterPriority('All');
    setFilterStatus('All');
  };

  const handleLoadScenario = (scenario: TransportScenarioPreset) => {
    setActiveScenarioId(scenario.id);
    setBusRoute(scenario.route);
    setSelectedBusUnit(scenario.busNumber);
    setCustomVehicleNumber('');
    setStopLocation(scenario.stopLocation);
    setCategory(scenario.category);
    setPriority(scenario.priority);
    setDescription(scenario.sampleDescription);
    setRepeatedGpsFailure(Boolean(scenario.repeatedGpsFailure));
    setDriverChangeDate(scenario.driverChangeDate ?? '');
    setUnsuccessfulAttempts(scenario.contactAttempts ?? '');
    if (!incidentDate) {
      setIncidentDate('2026-11-30');
    }
    if (!incidentTime) {
      setIncidentTime('08:20');
    }
    setFormError('');
    setActiveTab('submit');
  };

  const handleMediaChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFileName(
        `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`,
      );
    } else {
      setMediaFileName('');
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (!incidentDate || !stopLocation.trim() || description.trim().length < 12) {
      setFormError(
        'Please provide the incident date, bus stop or location, and a brief objective description (at least 12 characters). Bus registration number, driver name, and personal contact logs remain optional.',
      );
      return;
    }

    const refId = `TRN-2026-${Math.floor(400 + Math.random() * 599)}`;
    const resolvedBusUnit =
      selectedBusUnit === 'Other / Unknown'
        ? customVehicleNumber.trim() || 'Not Specified (Optional)'
        : selectedBusUnit;
    const parsedAttempts = unsuccessfulAttempts.trim()
      ? Number.parseInt(unsuccessfulAttempts, 10)
      : undefined;

    const newRecord: TransportAdminRecord = {
      referenceId: refId,
      busRoute,
      vehicleNumber: resolvedBusUnit,
      driverAssignment: driverName.trim()
        ? 'Driver Assignment Logged (Restricted)'
        : 'Not Provided (Optional)',
      incidentDate,
      incidentTime: incidentTime || '08:00',
      stopLocation: stopLocation.trim(),
      category,
      detailSummary: description.trim().slice(0, 88),
      priority,
      status: 'Submitted',
      statusIndex: 0,
      repeatedGpsFailure,
      driverChangeDate: driverChangeDate || undefined,
      unsuccessfulContactAttempts:
        parsedAttempts && !Number.isNaN(parsedAttempts)
          ? parsedAttempts
          : undefined,
    };

    setRecords((prev) => [newRecord, ...prev]);
    setGeneratedReference(refId);
    setLookupInput(refId);
    setDescription('');
    setCustomVehicleNumber('');
    setDriverName('');
    setStaffName('');
    setWitnessInfo('');
    setMediaFileName('');
    setRepeatedGpsFailure(false);
    setDriverChangeDate('');
    setUnsuccessfulAttempts('');
    setActiveScenarioId(null);
  };

  return (
    <section
      id="transportation"
      aria-labelledby="transportation-heading"
      className="border-t border-[#102A43]/10 bg-gradient-to-b from-white via-[#EFF6FF]/55 to-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header & Fair Review Principle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Dedicated Transit Module · Campus Transportation Complaint & Safety Management System"
            title="Campus Transportation Safety, GPS Tracking & Driver Accountability"
            subtitle="A proposed institutional module enabling students to report unsafe driving, missed pickup points, GPS tracking inaccuracies, frequent driver rotations, and communication gaps—supporting evidence-based review and reliable campus transit."
          />

          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.5, ease: LUXURY_EASE}}
            className="max-w-md rounded-2xl border border-[#2563EB]/25 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-bold text-[#102A43]">
              Proposed Governance &amp; Fair Review Standard
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
              Submitted reports trigger an objective verification process by authorized
              Transportation Department personnel—never an automatic label of
              inexperience, fault, or misconduct against any driver or staff member.
            </p>
          </motion.div>
        </div>

        {/* Visual Storytelling (Bus & Pickup Point Photos) + Road Emergency Advisory + Animated Route & GPS Concept */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.universityBus.src}
                alt={CAMPUS_PHOTOS.universityBus.alt}
                caption={CAMPUS_PHOTOS.universityBus.caption}
                aspectClass="aspect-[16/10]"
              />
              <CampusPhotoFrame
                src={CAMPUS_PHOTOS.busPickupPoint.src}
                alt={CAMPUS_PHOTOS.busPickupPoint.alt}
                caption={CAMPUS_PHOTOS.busPickupPoint.caption}
                aspectClass="aspect-[16/10]"
              />
            </div>

            {/* Immediate Road Emergency Notice */}
            <motion.div
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, ease: LUXURY_EASE}}
              className="rounded-2xl border border-[#2563EB]/30 bg-[#102A43] p-6 text-white shadow-sm"
            >
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#22D3EE]/15 text-[#22D3EE]">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Immediate Road Emergency Advisory
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    Online complaint submission is designed for structured review and
                    service accountability—not real-time emergency dispatch.{' '}
                    <strong>
                      Immediate road emergencies, collisions, or urgent transit hazards
                      should be reported directly to appropriate emergency or university
                      transport authorities without waiting for the online complaint
                      process.
                    </strong>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Bus Route & GPS Monitoring Illustration + 3 Priority Levels */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{opacity: 0, y: 14}}
              whileInView={{opacity: 1, y: 0}}
              viewport={VIEWPORT_ONCE}
              transition={{duration: 0.5, ease: LUXURY_EASE}}
              className="rounded-2xl border border-[#102A43]/10 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-[#2563EB]">
                  <Route className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#102A43]">
                    Route, GPS Telemetry &amp; Official Contact Concept
                  </h3>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                  Illustrative Diagram
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[#102A43]/10 bg-[#EFF6FF]/60 p-4">
                <svg
                  viewBox="0 0 420 118"
                  className="w-full"
                  role="img"
                  aria-label="Illustrative university bus route diagram showing designated pickup stops, GPS telemetry verification, official helpdesk channel, and campus arrival"
                >
                  <line
                    x1="34"
                    y1="52"
                    x2="386"
                    y2="52"
                    stroke="#CBD5E1"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <motion.line
                    x1="34"
                    y1="52"
                    x2="386"
                    y2="52"
                    stroke="#2563EB"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="6 6"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {strokeDashoffset: [0, -24]}
                    }
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: 'linear',
                    }}
                  />

                  <circle
                    cx="38"
                    cy="52"
                    r="8"
                    fill="#102A43"
                    stroke="#22D3EE"
                    strokeWidth="3"
                  />
                  <text
                    x="38"
                    y="24"
                    textAnchor="middle"
                    className="fill-[#102A43] text-[10px] font-semibold"
                  >
                    Stop A
                  </text>
                  <text
                    x="38"
                    y="82"
                    textAnchor="middle"
                    className="fill-[#64748B] text-[9px]"
                  >
                    Pickup Check
                  </text>

                  <circle
                    cx="155"
                    cy="52"
                    r="8"
                    fill="#102A43"
                    stroke="#22D3EE"
                    strokeWidth="3"
                  />
                  <text
                    x="155"
                    y="24"
                    textAnchor="middle"
                    className="fill-[#102A43] text-[10px] font-semibold"
                  >
                    GPS Sync
                  </text>
                  <text
                    x="155"
                    y="82"
                    textAnchor="middle"
                    className="fill-[#64748B] text-[9px]"
                  >
                    Location Feed
                  </text>

                  <rect
                    x="236"
                    y="40"
                    width="64"
                    height="24"
                    rx="6"
                    fill="#2563EB"
                  />
                  <text
                    x="268"
                    y="55"
                    textAnchor="middle"
                    className="fill-white text-[9px] font-bold"
                  >
                    HELPDESK
                  </text>
                  <text
                    x="268"
                    y="82"
                    textAnchor="middle"
                    className="fill-[#64748B] text-[9px]"
                  >
                    Backup Channel
                  </text>

                  <circle
                    cx="382"
                    cy="52"
                    r="9"
                    fill="#22D3EE"
                    stroke="#102A43"
                    strokeWidth="3"
                  />
                  <text
                    x="382"
                    y="24"
                    textAnchor="middle"
                    className="fill-[#102A43] text-[10px] font-semibold"
                  >
                    Campus
                  </text>
                  <text
                    x="382"
                    y="82"
                    textAnchor="middle"
                    className="fill-[#64748B] text-[9px]"
                  >
                    Main Gate
                  </text>

                  {!shouldReduceMotion && (
                    <motion.g
                      animate={{x: [0, 290, 0]}}
                      transition={{
                        repeat: Infinity,
                        duration: 9,
                        ease: 'easeInOut',
                      }}
                    >
                      <rect
                        x="48"
                        y="42"
                        width="24"
                        height="14"
                        rx="4"
                        fill="#102A43"
                      />
                      <circle cx="54" cy="57" r="2.5" fill="#22D3EE" />
                      <circle cx="66" cy="57" r="2.5" fill="#22D3EE" />
                    </motion.g>
                  )}
                </svg>
                <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                  Integrates pickup compliance, live GPS accuracy monitoring, driver
                  orientation tracking, and a backup university transport helpdesk.
                </p>
              </div>
            </motion.div>

            {/* 3 Priority Classification Levels */}
            <div className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
              <h3 className="font-display text-base font-bold text-[#102A43]">
                Transportation Complaint Priority Levels
              </h3>
              <div className="mt-4 space-y-3">
                {TRANSPORT_PRIORITY_LEVELS.map((level, idx) => (
                  <div
                    key={level.id}
                    className="rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-[#102A43]">
                        {level.label}
                      </span>
                      <span className="font-mono text-[11px] font-semibold text-[#2563EB] tabular-nums">
                        Level 0{idx + 1}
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

        {/* Dedicated Expansion Pillars: GPS Tracking, Driver Assignment & Driver Communication */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Expanded Operational Accountability
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#102A43]">
                GPS Reliability, Driver Continuity &amp; Official Transit Communication
              </h3>
            </div>
            <p className="text-xs text-[#64748B]">
              Proposed system standards addressing real-time tracking, route orientation,
              and unreachable driver contacts
            </p>
          </div>

          <StaggerGrid className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {TRANSPORT_ACCOUNTABILITY_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <TiltCard
                  key={pillar.id}
                  inStaggerGrid
                  className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                        Pillar 0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-[11px] font-semibold text-[#2563EB]">
                      {pillar.unifiedReference}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-[#102A43]">
                      {pillar.categoryTitle}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      {pillar.summary}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#102A43]/10 pt-4">
                      {pillar.issues.map((issue) => (
                        <li
                          key={issue}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/85"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                            aria-hidden="true"
                          />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 rounded-xl border border-[#102A43]/10 bg-[#EFF6FF]/60 p-3.5">
                    <p className="text-[11px] font-bold text-[#102A43]">
                      Proposed System Capabilities
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {pillar.systemRecommendations.map((rec) => (
                        <li
                          key={rec}
                          className="flex items-start gap-2 text-[11px] leading-relaxed text-[#1E293B]/85"
                        >
                          <span aria-hidden="true" className="text-[#2563EB]">
                            ·
                          </span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              );
            })}
          </StaggerGrid>
        </div>

        {/* Core Operational Sub-Groups (A–D) + Unified 12-Category Matrix */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Unified 12 Transportation Complaint Categories */}
          <div className="rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-6 text-white sm:p-7 lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#22D3EE]">
              Unified Complaint Directory
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-white">
              12 Integrated Transportation Complaint Categories
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              Combines road safety, pickup compliance, GPS reliability, driver
              assignments, communication, and service quality into one intake system.
            </p>
            <ol className="mt-5 grid grid-cols-1 gap-2 border-t border-white/15 pt-5">
              {TRANSPORT_UNIFIED_CATEGORIES.map((cat) => (
                <li
                  key={cat}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/90"
                >
                  {cat}
                </li>
              ))}
            </ol>
          </div>

          {/* 4 Foundational Operational Categories (A–D) */}
          <div className="lg:col-span-7">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                  Road Safety &amp; Passenger Conduct Details
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#102A43]">
                  Detailed Road Safety, Stop &amp; Service Failure Breakdown
                </h3>
              </div>
            </div>

            <StaggerGrid className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TRANSPORT_COMPLAINT_GROUPS.map((group, idx) => {
                const Icon =
                  CATEGORY_GROUP_ICONS[idx % CATEGORY_GROUP_ICONS.length];
                return (
                  <TiltCard
                    key={group.id}
                    inStaggerGrid
                    className="rounded-2xl border border-[#102A43]/10 bg-white p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-[#64748B] tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-sm font-bold text-[#102A43]">
                      {group.group}
                    </h4>
                    <ul className="mt-3 space-y-2 border-t border-[#102A43]/10 pt-3">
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
                );
              })}
            </StaggerGrid>
          </div>
        </div>

        {/* Specific Illustrative Complaint Scenarios (1–5) */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Illustrative Use Cases · Proposed Feature Walkthrough
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#102A43]">
                Supported Transportation Complaint Scenarios
              </h3>
            </div>
            <p className="text-xs text-[#64748B]">
              Select any scenario to preview how it populates the intake form below
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {TRANSPORT_SCENARIOS.map((scenario) => {
              const isSelected = activeScenarioId === scenario.id;
              return (
                <motion.div
                  key={scenario.id}
                  whileHover={shouldReduceMotion ? undefined : {y: -3}}
                  transition={{duration: 0.18, ease: LUXURY_EASE}}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#EFF6FF]/70 shadow-sm'
                      : 'border-[#102A43]/10 bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#64748B]">
                      <span>{scenario.label}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#2563EB]">{scenario.priority}</span>
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold text-[#102A43]">
                      {scenario.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                      {scenario.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLoadScenario(scenario)}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-lg border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-2 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white cursor-pointer"
                  >
                    Load Scenario in Form
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Transportation Portal Prototype (Submit · Track & Workflow · Admin Dashboard) */}
        <div className="mt-14 rounded-3xl border border-[#102A43]/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(16,42,67,0.16)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#102A43]/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Proposed Transportation Interface Mockup
              </p>
              <h3
                id="transportation-heading"
                className="mt-1 font-display text-2xl font-bold text-[#102A43]"
              >
                {activeTab === 'submit' && 'Transportation Complaint Submission Form'}
                {activeTab === 'track' && 'Complaint Tracking & 6-Step Resolution Workflow'}
                {activeTab === 'admin-dashboard' &&
                  'Transportation Administration Dashboard (Conceptual View)'}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Interactive proposal demonstration · Uses illustrative route codes
                without transmitting personal student data or alleging real misconduct
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Campus Transportation module views"
              className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-1 lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'submit'}
                onClick={() => setActiveTab('submit')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'submit'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <Bus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Submit Complaint</span>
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
                <span>Track &amp; Workflow</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'admin-dashboard'}
                onClick={() => setActiveTab('admin-dashboard')}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'admin-dashboard'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transport Admin Dashboard</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* TAB 1: TRANSPORTATION COMPLAINT SUBMISSION FORM */}
            {activeTab === 'submit' && (
              <motion.form
                key="transport-submit-form"
                onSubmit={handleSubmit}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-6"
              >
                {/* Row 1: Route, Bus Number, Driver Name (Optional), Staff Name (Optional) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label
                      htmlFor="trn-route"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Bus Route or Route Name
                    </label>
                    <select
                      id="trn-route"
                      value={busRoute}
                      onChange={(e) => setBusRoute(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {TRANSPORT_ROUTE_OPTIONS.map((rt) => (
                        <option key={rt} value={rt}>
                          {rt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trn-bus-select"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Bus Number / Vehicle Reg. (Optional)
                    </label>
                    <select
                      id="trn-bus-select"
                      value={selectedBusUnit}
                      onChange={(e) => setSelectedBusUnit(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {TRANSPORT_BUS_OPTIONS.map((bus) => (
                        <option key={bus} value={bus}>
                          {bus}
                        </option>
                      ))}
                      <option value="Other / Unknown">
                        Other / Enter Registration or Unknown
                      </option>
                    </select>
                    {selectedBusUnit === 'Other / Unknown' && (
                      <input
                        type="text"
                        aria-label="Custom bus or registration number"
                        value={customVehicleNumber}
                        onChange={(e) => setCustomVehicleNumber(e.target.value)}
                        placeholder="Optional — leave blank if unknown"
                        className="mt-2 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="trn-driver"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Driver Name (If Known)
                    </label>
                    <input
                      id="trn-driver"
                      type="text"
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      placeholder="Optional — leave blank if unknown"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-staff"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Transportation Staff Name (If Applicable)
                    </label>
                    <input
                      id="trn-staff"
                      type="text"
                      value={staffName}
                      onChange={(e) => setStaffName(e.target.value)}
                      placeholder="Optional helper / supervisor name"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Row 2: Incident Date, Approximate Time, Location/Bus Stop, Unified 12 Complaint Categories */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label
                      htmlFor="trn-date"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Incident Date
                    </label>
                    <input
                      id="trn-date"
                      type="date"
                      value={incidentDate}
                      onChange={(e) => setIncidentDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-time"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Approximate Incident Time
                    </label>
                    <input
                      id="trn-time"
                      type="time"
                      value={incidentTime}
                      onChange={(e) => setIncidentTime(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-location"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Location or Bus Stop
                    </label>
                    <input
                      id="trn-location"
                      type="text"
                      value={stopLocation}
                      onChange={(e) => setStopLocation(e.target.value)}
                      placeholder="e.g., Designated Pickup Stop / Junction"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-category"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Complaint Category (12 Options)
                    </label>
                    <select
                      id="trn-category"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as TransportUnifiedCategory)
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {TRANSPORT_UNIFIED_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Specialized Optional Context: Repeated GPS Failures, Driver Change Date, Unsuccessful Contact Attempts */}
                <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/45 p-4 sm:grid-cols-3">
                  <div className="flex items-center">
                    <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs font-medium text-[#102A43]">
                      <input
                        type="checkbox"
                        checked={repeatedGpsFailure}
                        onChange={(e) => setRepeatedGpsFailure(e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#2563EB]"
                      />
                      <span>
                        Flag as <strong>repeated GPS tracking failure</strong> for
                        technical maintenance review
                      </span>
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="trn-driver-change-date"
                      className="block text-[11px] font-semibold text-[#102A43]"
                    >
                      Date of Driver Change (Optional)
                    </label>
                    <input
                      id="trn-driver-change-date"
                      type="date"
                      value={driverChangeDate}
                      onChange={(e) => setDriverChangeDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-contact-attempts"
                      className="block text-[11px] font-semibold text-[#102A43]"
                    >
                      Unsuccessful Contact Attempts (Optional)
                    </label>
                    <input
                      id="trn-contact-attempts"
                      type="number"
                      min={0}
                      max={20}
                      value={unsuccessfulAttempts}
                      onChange={(e) => setUnsuccessfulAttempts(e.target.value)}
                      placeholder="e.g., 2 or 3 call attempts"
                      className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                {/* Priority Selector */}
                <div>
                  <span className="block text-xs font-semibold text-[#102A43]">
                    Complaint Priority Level
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-3 md:grid-cols-3">
                    {TRANSPORT_PRIORITY_LEVELS.map((lvl) => {
                      const active = priority === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setPriority(lvl.id)}
                          className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#2563EB] bg-[#EFF6FF]'
                              : 'border-[#102A43]/10 bg-[#F8FAFC] hover:border-[#2563EB]/35'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <p className="font-display text-xs font-bold text-[#102A43]">
                              {lvl.label}
                            </p>
                            {active && (
                              <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                                Selected
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#64748B]">
                            {lvl.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Detailed Description */}
                <div>
                  <label
                    htmlFor="trn-description"
                    className="block text-xs font-semibold text-[#102A43]"
                  >
                    Detailed Incident Description
                  </label>
                  <textarea
                    id="trn-description"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what happened objectively (unsafe driving, missed stop, GPS mismatch, frequent driver change, or unreachable transit contact). Never share private phone conversation logs or unnecessary personal info."
                    className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* Optional Screenshot/Photo/Video, Witness Info, Preferred Contact Method */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="trn-media"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Optional Screenshot, Photo or Video
                    </label>
                    <label
                      htmlFor="trn-media"
                      className="mt-1.5 flex w-full cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#2563EB]/40 bg-[#EFF6FF]/45 px-3 py-2.5 text-xs font-medium text-[#102A43] hover:bg-[#EFF6FF]"
                    >
                      <Upload className="h-4 w-4 shrink-0 text-[#2563EB]" aria-hidden="true" />
                      <span className="truncate">
                        {mediaFileName || 'Attach GPS screenshot / photo / video'}
                      </span>
                    </label>
                    <input
                      id="trn-media"
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleMediaChange}
                      className="sr-only"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-witness"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Optional Witness Information
                    </label>
                    <input
                      id="trn-witness"
                      type="text"
                      value={witnessInfo}
                      onChange={(e) => setWitnessInfo(e.target.value)}
                      placeholder="Optional — e.g., commuters at same stop"
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="trn-contact"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Preferred Contact Method
                    </label>
                    <select
                      id="trn-contact"
                      value={contactMethod}
                      onChange={(e) => setContactMethod(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      <option value="In-System Confidential Messaging">
                        In-System Confidential Messaging
                      </option>
                      <option value="Official Transport Helpdesk Callback">
                        Official Transport Helpdesk Callback
                      </option>
                      <option value="Institutional Email (Optional)">
                        Institutional Email (Optional)
                      </option>
                      <option value="Status Reference Only (No Direct Contact)">
                        Status Reference Only (No Direct Contact)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="rounded-xl border border-[#102A43]/10 bg-[#EFF6FF]/45 px-4 py-3 text-xs text-[#102A43]/85">
                  <strong>Privacy &amp; Fair Review:</strong> You can submit even if
                  driver name or vehicle registration is unknown. Students are never
                  required to share private phone conversations or unnecessary personal
                  details, and every report triggers fair review—not automatic fault.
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
                          Transportation Complaint Reference Generated:{' '}
                          <span className="font-mono text-[#2563EB]">
                            {generatedReference}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#64748B]">
                          Added to the Transportation Department review queue in this
                          interactive mockup. Check progress in Track &amp; Workflow or
                          Transport Admin Dashboard.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('track')}
                      className="self-start rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#102A43] sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Track Complaint Status
                    </button>
                  </motion.div>
                )}

                <div className="flex flex-col justify-between gap-3 border-t border-[#102A43]/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#64748B]">
                    Prototype intake · Supports GPS, driver rotation, communication,
                    and road safety reporting
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : {scale: 1.02}}
                    whileTap={shouldReduceMotion ? undefined : {scale: 0.98}}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Transportation Report (Demo)</span>
                  </motion.button>
                </div>
              </motion.form>
            )}

            {/* TAB 2: TRACKING & 6-STEP ANIMATED WORKFLOW */}
            {activeTab === 'track' && (
              <motion.div
                key="transport-track-view"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12"
              >
                <div className="space-y-5 lg:col-span-7">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
                    <div className="flex-1">
                      <label
                        htmlFor="trn-lookup-id"
                        className="block text-xs font-semibold text-[#102A43]"
                      >
                        Enter Transportation Complaint Reference Number
                      </label>
                      <input
                        id="trn-lookup-id"
                        type="text"
                        value={lookupInput}
                        onChange={(e) => setLookupInput(e.target.value)}
                        placeholder="e.g., TRN-2026-304"
                        className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {records.slice(0, 4).map((rec) => (
                        <button
                          key={rec.referenceId}
                          type="button"
                          onClick={() => setLookupInput(rec.referenceId)}
                          className={`rounded-lg border px-2.5 py-2 font-mono text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            lookupInput.trim().toUpperCase() === rec.referenceId
                              ? 'border-[#2563EB] bg-[#EFF6FF] text-[#2563EB]'
                              : 'border-[#102A43]/15 bg-white text-[#64748B] hover:text-[#102A43]'
                          }`}
                        >
                          {rec.referenceId}
                        </button>
                      ))}
                    </div>
                  </div>

                  {matchedTrackedCase ? (
                    <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#102A43]/10 pb-4">
                        <div>
                          <p className="font-mono text-xs font-bold text-[#2563EB]">
                            {matchedTrackedCase.referenceId}
                          </p>
                          <p className="mt-1 font-display text-base font-bold text-[#102A43]">
                            {matchedTrackedCase.busRoute} ·{' '}
                            {matchedTrackedCase.vehicleNumber}
                          </p>
                          <p className="mt-0.5 text-xs text-[#64748B]">
                            {matchedTrackedCase.category} ·{' '}
                            {matchedTrackedCase.stopLocation}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs font-semibold text-[#102A43]">
                            {matchedTrackedCase.priority}
                          </p>
                          <p className="mt-0.5 font-mono text-xs font-bold text-[#2563EB]">
                            {matchedTrackedCase.status}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#102A43]">
                          <span>Resolution Progress</span>
                          <span className="font-mono text-[#2563EB] tabular-nums">
                            Stage {matchedTrackedCase.statusIndex + 1} of{' '}
                            {TRANSPORT_TRACKING_STATUSES.length}
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#102A43]/10">
                          <motion.div
                            initial={{width: 0}}
                            animate={{
                              width: `${
                                ((matchedTrackedCase.statusIndex + 1) /
                                  TRANSPORT_TRACKING_STATUSES.length) *
                                100
                              }%`,
                            }}
                            transition={{duration: 0.45, ease: LUXURY_EASE}}
                            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
                          />
                        </div>

                        <ol className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {TRANSPORT_TRACKING_STATUSES.map((statusLabel, sIdx) => {
                            const done = sIdx <= matchedTrackedCase.statusIndex;
                            const current = sIdx === matchedTrackedCase.statusIndex;
                            return (
                              <li
                                key={statusLabel}
                                className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs ${
                                  current
                                    ? 'border-[#2563EB] bg-[#EFF6FF] font-bold text-[#102A43]'
                                    : done
                                      ? 'border-[#102A43]/10 bg-white font-medium text-[#102A43]'
                                      : 'border-[#102A43]/10 bg-white/60 text-[#64748B]'
                                }`}
                              >
                                <span
                                  className={`font-mono text-[11px] font-bold tabular-nums ${
                                    done ? 'text-[#2563EB]' : 'text-[#64748B]'
                                  }`}
                                >
                                  0{sIdx + 1}
                                </span>
                                <span>{statusLabel}</span>
                              </li>
                            );
                          })}
                        </ol>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-6 text-center text-xs text-[#64748B]">
                      No sample complaint matched that reference ID. Select one of the
                      reference buttons above or submit a new demonstration report.
                    </div>
                  )}
                </div>

                {/* 6-Step Animated Post-Submission Workflow */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-6 text-white lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-[#22D3EE]">
                        <Navigation className="h-4 w-4" aria-hidden="true" />
                        <h4 className="font-display text-base font-bold text-white">
                          6-Step Resolution Workflow
                        </h4>
                      </div>
                      <span className="font-mono text-xs text-[#22D3EE] tabular-nums">
                        {activeWorkflowIndex + 1} / {TRANSPORT_WORKFLOW_STEPS.length}
                      </span>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {TRANSPORT_WORKFLOW_STEPS.map((item, idx) => {
                        const active = idx === activeWorkflowIndex;
                        return (
                          <button
                            key={item.step}
                            type="button"
                            onClick={() => setActiveWorkflowIndex(idx)}
                            className={`w-full rounded-xl border p-3 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#22D3EE] bg-white/12'
                                : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <span className="font-mono text-xs font-bold text-[#22D3EE] tabular-nums">
                                {item.step}
                              </span>
                              <div>
                                <p className="font-display text-xs font-bold text-white">
                                  {item.title}
                                </p>
                                {active && (
                                  <motion.p
                                    initial={{opacity: 0, y: 4}}
                                    animate={{opacity: 1, y: 0}}
                                    className="mt-1 text-[11px] leading-relaxed text-white/80"
                                  >
                                    {item.detail}
                                  </motion.p>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/15 pt-4">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWorkflowIndex((prev) =>
                          prev === 0 ? TRANSPORT_WORKFLOW_STEPS.length - 1 : prev - 1,
                        )
                      }
                      className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveWorkflowIndex(
                          (prev) => (prev + 1) % TRANSPORT_WORKFLOW_STEPS.length,
                        )
                      }
                      className="rounded-lg bg-[#22D3EE] px-3.5 py-1.5 text-xs font-bold text-[#102A43] hover:bg-white cursor-pointer"
                    >
                      Next Step
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 3: ENHANCED CONCEPTUAL TRANSPORTATION ADMINISTRATION DASHBOARD */}
            {activeTab === 'admin-dashboard' && (
              <motion.div
                key="transport-admin-dashboard"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-6"
              >
                {/* Privacy & Fairness Notice */}
                <div className="rounded-2xl border border-[#2563EB]/25 bg-[#102A43] p-4 text-xs leading-relaxed text-white/90">
                  <strong className="text-[#22D3EE]">
                    Restricted Transportation Administration View (Illustrative Proposal
                    Mockup):
                  </strong>{' '}
                  Student identities are protected, unverified allegations are never
                  published or ranked, and every operational, GPS, or driver-assignment
                  record is treated as an intake report requiring objective verification
                  and staff explanation.
                </div>

                {/* 10 Dashboard Monitoring KPIs */}
                <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-5">
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Total Transportation Complaints
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.total} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Unsafe Driving Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={metrics.unsafeDriving} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      GPS Tracking Failure Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.gpsFailures} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Frequent Driver Replacements
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.driverReplacements} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Communication &amp; Unavailability
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.driverCommunication} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Missed Pickup Point Reports
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.missedPickups} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Route-Related Complaints
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.routeComplaints} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      High-Priority Safety Incidents
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={metrics.highPriority} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Pending Complaints
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={metrics.pending} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-4">
                    <p className="text-[11px] font-medium text-[#64748B]">
                      Resolved &amp; Closed
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={metrics.resolved} />
                    </p>
                  </div>
                </div>

                {/* Working Administrative Filters (Bus number, Route name, Driver assignment, Category, Date & Time, Priority, Status) */}
                <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                    <div className="flex items-center gap-2 text-[#102A43]">
                      <Filter className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                      <h4 className="font-display text-sm font-bold">
                        Filter Transportation Reports &amp; Recurring Pattern Analysis
                      </h4>
                    </div>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={resetDashboardFilters}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#102A43]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-[#EFF6FF] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset Filters</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <label
                        htmlFor="flt-bus-number"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Bus Number
                      </label>
                      <select
                        id="flt-bus-number"
                        value={filterBusNumber}
                        onChange={(e) => setFilterBusNumber(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All Buses</option>
                        {TRANSPORT_BUS_OPTIONS.map((bus) => (
                          <option key={bus} value={bus}>
                            {bus}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flt-route"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Route Name
                      </label>
                      <select
                        id="flt-route"
                        value={filterRoute}
                        onChange={(e) => setFilterRoute(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All Routes</option>
                        {TRANSPORT_ROUTE_OPTIONS.map((rt) => (
                          <option key={rt} value={rt}>
                            {rt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flt-driver-assignment"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Driver Assignment
                      </label>
                      <input
                        id="flt-driver-assignment"
                        type="text"
                        value={filterDriverAssignment}
                        onChange={(e) => setFilterDriverAssignment(e.target.value)}
                        placeholder="e.g., Slot R1-A or Rotated"
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="flt-category"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Complaint Category
                      </label>
                      <select
                        id="flt-category"
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All 12 Categories</option>
                        {TRANSPORT_UNIFIED_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flt-date"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Incident Date
                      </label>
                      <input
                        id="flt-date"
                        type="date"
                        value={filterDate}
                        onChange={(e) => setFilterDate(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="flt-time-window"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Time Window
                      </label>
                      <select
                        id="flt-time-window"
                        value={filterTimeWindow}
                        onChange={(e) =>
                          setFilterTimeWindow(e.target.value as TimeWindowFilter)
                        }
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All Times</option>
                        <option value="Morning">Morning (06:00–11:59)</option>
                        <option value="Midday">Midday (12:00–16:59)</option>
                        <option value="Evening">Evening (17:00–22:00)</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flt-priority"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Priority Level
                      </label>
                      <select
                        id="flt-priority"
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All Priority Levels</option>
                        {TRANSPORT_PRIORITY_LEVELS.map((lvl) => (
                          <option key={lvl.id} value={lvl.id}>
                            {lvl.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="flt-status"
                        className="block text-[11px] font-semibold text-[#64748B]"
                      >
                        Complaint Status
                      </label>
                      <select
                        id="flt-status"
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#102A43]/15 bg-white px-2.5 py-2 text-xs text-[#102A43] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="All">All Statuses</option>
                        {TRANSPORT_TRACKING_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Filtered Conceptual Queue Table */}
                <div className="overflow-x-auto rounded-2xl border border-[#102A43]/10 bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#102A43]/10 bg-[#102A43] text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Reference
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Bus &amp; Route
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Driver Assignment
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Category, Date &amp; Time
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Priority
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          Status
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#102A43]/10">
                      {filteredRecords.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-8 text-center text-xs text-[#64748B]"
                          >
                            No transportation reports match the selected filter criteria.
                          </td>
                        </tr>
                      ) : (
                        filteredRecords.map((rec) => (
                          <tr
                            key={rec.referenceId}
                            className="transition-colors hover:bg-[#EFF6FF]/60"
                          >
                            <td className="px-4 py-3 font-mono font-semibold text-[#2563EB] whitespace-nowrap">
                              {rec.referenceId}
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-semibold text-[#102A43]">
                                {rec.vehicleNumber} · {rec.busRoute}
                              </p>
                              <p className="text-[11px] text-[#64748B]">
                                {rec.stopLocation}
                              </p>
                            </td>
                            <td className="px-4 py-3 text-[#1E293B]">
                              <p>{rec.driverAssignment}</p>
                              {rec.driverChangeDate && (
                                <p className="font-mono text-[11px] text-[#64748B] tabular-nums">
                                  Rotated: {rec.driverChangeDate}
                                </p>
                              )}
                              {rec.unsuccessfulContactAttempts !== undefined && (
                                <p className="font-mono text-[11px] text-[#64748B] tabular-nums">
                                  Missed Calls Logged: {rec.unsuccessfulContactAttempts}
                                </p>
                              )}
                            </td>
                            <td className="px-4 py-3">
                              <p className="font-medium text-[#102A43]">
                                {rec.category}
                              </p>
                              <p className="text-[11px] text-[#64748B]">
                                {rec.detailSummary}
                              </p>
                              <p className="mt-0.5 font-mono text-[11px] text-[#64748B] tabular-nums">
                                {rec.incidentDate} · {rec.incidentTime}
                                {rec.repeatedGpsFailure ? ' · Repeated GPS Flag' : ''}
                              </p>
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#102A43] whitespace-nowrap">
                              {rec.priority}
                            </td>
                            <td className="px-4 py-3 font-semibold text-[#2563EB] whitespace-nowrap">
                              {rec.status}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* 6. Proposed Transportation Service Improvement Measures */}
        <div className="mt-14 rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-2 border-b border-[#102A43]/10 pb-5 sm:flex-row sm:items-end">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                  Continuous Operational Improvement
                </p>
                <h3 className="mt-0.5 font-display text-xl font-bold text-[#102A43]">
                  Proposed Transportation Service Improvement Measures
                </h3>
              </div>
            </div>
            <p className="text-xs text-[#64748B]">
              Evidence-based institutional recommendations informed by verified feedback
            </p>
          </div>

          <ol className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {TRANSPORT_IMPROVEMENT_MEASURES.map((measure, idx) => (
              <li
                key={measure}
                className="flex items-start gap-3 rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#1E293B]"
              >
                <span className="font-mono font-bold text-[#2563EB] tabular-nums">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </span>
                <span>{measure}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* 7. Privacy & Fairness Requirements + 8. Expected Benefits */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Privacy, Fairness & Accountability */}
          <div className="rounded-2xl border border-[#102A43]/10 bg-white p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-center gap-2.5 text-[#2563EB]">
              <Scale className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold text-[#102A43]">
                Privacy, Fairness &amp; Personnel Accountability
              </h3>
            </div>
            <p className="mt-2.5 rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF]/65 p-3.5 text-xs leading-relaxed text-[#102A43]/85">
              <strong>Core Governance Principle:</strong> All transportation complaints—whether
              about driving conduct, GPS malfunctions, driver rotations, or communication—are
              treated as reports requiring objective verification, never as established
              facts or automatic fault.
            </p>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TRANSPORT_PRIVACY_SAFEGUARDS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[#1E293B]/85"
                >
                  <ShieldCheck
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Expected Benefits */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-6 text-white sm:p-7 lg:col-span-6">
            <div>
              <div className="flex items-center gap-2.5 text-[#22D3EE]">
                <UserCheck className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-white">
                  Expected Benefits for Campus Transportation
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                How the expanded transportation accountability module strengthens daily
                commuting, GPS reliability, and student–transport communication:
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/15 pt-5 sm:grid-cols-2">
                {TRANSPORT_EXPECTED_BENEFITS.map((benefit, idx) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90"
                  >
                    <span className="font-mono font-bold text-[#22D3EE] tabular-nums">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-6 rounded-xl border border-white/15 bg-white/[0.06] p-3.5 text-xs leading-relaxed text-white/85">
              <strong>Proposed Module Scope:</strong> Presented as a constructive
              recommendation within the Digital Campus Business Proposal to promote
              reliable transit operations without assuming pre-existing institutional
              fault.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
