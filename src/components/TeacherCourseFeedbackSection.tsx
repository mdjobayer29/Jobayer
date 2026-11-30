import {type FormEvent, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardEdit,
  EyeOff,
  GraduationCap,
  Lock,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  CAMPUS_PHOTOS,
  COURSE_FEEDBACK_DIMENSIONS,
  FEEDBACK_PRIVACY_PRINCIPLES,
  INITIAL_COURSE_SUMMARIES,
  type IllustrativeCourseFeedbackSummary,
  RATING_LEVELS,
  type RatingLevel,
  SAMPLE_TEACHER_OPTIONS,
  TEACHING_EVALUATION_DISTRIBUTION,
  TEACHING_QUALITY_CRITERIA,
} from '../data/digitalCampusData';
import {
  AnimatedCounter,
  CampusPhotoFrame,
  CircularProgressRing,
  LUXURY_EASE,
  SectionHeading,
  StaggerGrid,
  staggerItemVariants,
  TiltCard,
  VIEWPORT_ONCE,
} from './MotionPrimitives';

type WorkspaceTab = 'form' | 'dashboard';
type ReviewStatusFilter =
  | 'All'
  | 'Reviewed by Chair'
  | 'Pending Moderation'
  | 'Action Planned';

const INITIAL_TEACHING_RATINGS: Record<string, RatingLevel> = {
  'subject-knowledge': 'Excellent',
  'explanation-quality': 'Very Good',
  'classroom-engagement': 'Very Good',
  'teaching-method': 'Good',
  'time-management': 'Very Good',
  'student-interaction': 'Excellent',
  'learning-support': 'Very Good',
};

const INITIAL_COURSE_RATINGS: Record<string, RatingLevel> = {
  'course-content': 'Excellent',
  'course-difficulty': 'Good',
  'class-organization': 'Very Good',
  'learning-materials': 'Very Good',
  'assessment-methods': 'Good',
  'laboratory-activities': 'Very Good',
  'overall-experience': 'Very Good',
};

export function TeacherCourseFeedbackSection() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('form');

  // Interactive Form State (Illustrative Proposal Interface)
  const [courseName, setCourseName] = useState('Professional English Communication');
  const [courseCode, setCourseCode] = useState('ENG215');
  const [section, setSection] = useState('Section A');
  const [teacher, setTeacher] = useState(SAMPLE_TEACHER_OPTIONS[0]);
  const [teachingRatings, setTeachingRatings] = useState<Record<string, RatingLevel>>(
    INITIAL_TEACHING_RATINGS,
  );
  const [courseRatings, setCourseRatings] = useState<Record<string, RatingLevel>>(
    INITIAL_COURSE_RATINGS,
  );
  const [writtenFeedback, setWrittenFeedback] = useState('');
  const [suggestions, setSuggestions] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);

  // Admin Dashboard Preview State
  const [courseSummaries, setCourseSummaries] =
    useState<IllustrativeCourseFeedbackSummary[]>(INITIAL_COURSE_SUMMARIES);
  const [statusFilter, setStatusFilter] = useState<ReviewStatusFilter>('All');

  const totalFeedbackCount = courseSummaries.reduce(
    (sum, item) => sum + item.submissions,
    0,
  );

  const filteredSummaries =
    statusFilter === 'All'
      ? courseSummaries
      : courseSummaries.filter((item) => item.reviewStatus === statusFilter);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (!courseName.trim() || !courseCode.trim() || !section.trim()) {
      setFormError('Please provide Course Name, Course Code, and Section.');
      return;
    }

    if (writtenFeedback.trim().length < 10) {
      setFormError(
        'Please include at least a brief constructive written comment (10+ characters).',
      );
      return;
    }

    const receiptId = `FB-2026-${Math.floor(100 + Math.random() * 899)}`;
    const normalizedCode = courseCode.trim().toUpperCase();

    setCourseSummaries((prev) => {
      const existingIndex = prev.findIndex(
        (c) =>
          c.courseCode.toUpperCase() === normalizedCode &&
          c.section.toLowerCase() === section.trim().toLowerCase(),
      );
      if (existingIndex >= 0) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? {
                ...entry,
                submissions: entry.submissions + 1,
                commonSuggestion: suggestions.trim() || entry.commonSuggestion,
              }
            : entry,
        );
      }

      return [
        {
          courseCode: normalizedCode,
          courseName: courseName.trim(),
          section: section.trim(),
          submissions: 1,
          dominantRating: teachingRatings['explanation-quality'] ?? 'Very Good',
          reviewStatus: 'Pending Moderation',
          commonSuggestion:
            suggestions.trim() ||
            'Constructive course delivery suggestion queued for academic review.',
          improvementArea: 'Awaiting initial department chair moderation review',
        },
        ...prev,
      ];
    });

    setSubmittedReceipt(receiptId);
    setWrittenFeedback('');
    setSuggestions('');
  };

  return (
    <section
      id="teacher-feedback"
      aria-labelledby="teacher-feedback-heading"
      className="border-t border-[#102A43]/10 bg-gradient-to-b from-[#EFF6FF]/65 via-white to-[#F8FAFC] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6">
        {/* Header + Constructive Academic Principle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            kicker="Dedicated Module · Teacher & Course Feedback System"
            title="Constructive Teaching Quality & Course Experience Feedback"
            subtitle="Designed as a confidential academic improvement module to strengthen teaching quality, course delivery, classroom communication, and student learning support."
          />
          <motion.div
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={VIEWPORT_ONCE}
            transition={{duration: 0.5, ease: LUXURY_EASE}}
            className="max-w-md rounded-2xl border border-[#2563EB]/20 bg-white p-4 shadow-sm"
          >
            <p className="text-xs font-bold text-[#2563EB]">
              Academic Improvement Principle
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#1E293B]/80">
              Built strictly as a constructive academic improvement tool—never a
              platform for publicly criticizing, ranking, or humiliating teachers.
            </p>
          </motion.div>
        </div>

        {/* Visual Classroom Interaction + Criteria Overview */}
        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <CampusPhotoFrame
              src={CAMPUS_PHOTOS.teacherInteraction.src}
              alt={CAMPUS_PHOTOS.teacherInteraction.alt}
              caption={CAMPUS_PHOTOS.teacherInteraction.caption}
              aspectClass="aspect-[16/10]"
            />

            {/* Course Feedback Dimensions Summary Card */}
            <TiltCard className="rounded-2xl border border-[#102A43]/10 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#2563EB]">
                <BookOpen className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-base font-bold text-[#102A43]">
                  Course Experience Dimensions
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                Alongside teaching evaluation, students provide structured feedback on
                seven core course areas:
              </p>
              <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {COURSE_FEEDBACK_DIMENSIONS.map((dim) => (
                  <li
                    key={dim.id}
                    className="flex items-center gap-2 text-xs font-medium text-[#102A43]"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{dim.label}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </div>

          {/* 7 Teaching Quality Criteria Cards */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#102A43]">
                7 Teaching Quality Evaluation Criteria
              </h3>
              <span className="font-mono text-xs text-[#2563EB]">
                5-Level Constructive Scale
              </span>
            </div>
            <StaggerGrid className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TEACHING_QUALITY_CRITERIA.map((criterion, idx) => (
                <TiltCard
                  key={criterion.id}
                  inStaggerGrid
                  className={`rounded-2xl border border-[#102A43]/10 bg-white p-5 transition-colors hover:border-[#2563EB]/35 ${
                    idx === 6 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold text-[#102A43]">
                      {criterion.label}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#2563EB] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {criterion.prompt}
                  </p>
                </TiltCard>
              ))}
            </StaggerGrid>
          </div>
        </div>

        {/* Privacy & Fairness Principles */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEEDBACK_PRIVACY_PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={staggerItemVariants}
              className="rounded-2xl border border-[#102A43]/10 bg-white p-5"
            >
              <div className="flex items-center gap-2 text-[#2563EB]">
                {idx === 0 && <EyeOff className="h-4 w-4" aria-hidden="true" />}
                {idx === 1 && <ShieldCheck className="h-4 w-4" aria-hidden="true" />}
                {idx === 2 && <Lock className="h-4 w-4" aria-hidden="true" />}
                {idx === 3 && <Award className="h-4 w-4" aria-hidden="true" />}
                <h4 className="font-display text-sm font-bold text-[#102A43]">
                  {item.title}
                </h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </StaggerGrid>

        {/* Interactive Proposed System Prototype: Form vs Academic Admin Dashboard */}
        <div className="mt-14 rounded-3xl border border-[#102A43]/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(16,42,67,0.16)] sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#102A43]/10 pb-6 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#2563EB]">
                Proposed Module Interface Prototype
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#102A43]">
                {activeTab === 'form'
                  ? 'Confidential Student Feedback Submission Form'
                  : 'Authorized Academic Feedback Dashboard'}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Interactive proposal demonstration · Illustrative interface preview (not
                connected to live university records)
              </p>
            </div>

            {/* Segmented Mode Switch */}
            <div
              role="tablist"
              aria-label="Teacher and Course Feedback views"
              className="inline-flex items-center gap-1 self-start rounded-xl border border-[#102A43]/10 bg-[#F8FAFC] p-1 md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'form'}
                onClick={() => setActiveTab('form')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'form'
                    ? 'bg-[#102A43] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <ClipboardEdit className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Feedback Form</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'dashboard'}
                onClick={() => setActiveTab('dashboard')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'dashboard'
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#64748B] hover:text-[#102A43]'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Admin Dashboard</span>
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === 'form' ? (
              <motion.form
                key="feedback-form-view"
                onSubmit={handleSubmit}
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-8"
              >
                {/* Course & Teacher Metadata Inputs (No Unnecessary Personal Data) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label
                      htmlFor="fb-course-name"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Course Name
                    </label>
                    <input
                      id="fb-course-name"
                      type="text"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      placeholder="e.g., Professional English Communication"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fb-course-code"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Course Code
                    </label>
                    <input
                      id="fb-course-code"
                      type="text"
                      value={courseCode}
                      onChange={(e) => setCourseCode(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 font-mono text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      placeholder="e.g., ENG215"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fb-section"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Section
                    </label>
                    <input
                      id="fb-section"
                      type="text"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      placeholder="e.g., Section A"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fb-teacher"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Teacher Selection
                    </label>
                    <select
                      id="fb-teacher"
                      value={teacher}
                      onChange={(e) => setTeacher(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    >
                      {SAMPLE_TEACHER_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Teaching Quality Ratings + Course Experience Ratings */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                  {/* Teaching Quality */}
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/45 p-5">
                    <div className="flex items-center gap-2">
                      <GraduationCap
                        className="h-4 w-4 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-sm font-bold text-[#102A43]">
                        Teaching Quality Ratings
                      </h4>
                    </div>
                    <div className="mt-4 space-y-4">
                      {TEACHING_QUALITY_CRITERIA.map((item) => (
                        <div key={item.id}>
                          <p className="text-xs font-semibold text-[#102A43]">
                            {item.label}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {RATING_LEVELS.map((level) => {
                              const active = teachingRatings[item.id] === level;
                              return (
                                <button
                                  key={level}
                                  type="button"
                                  onClick={() =>
                                    setTeachingRatings((prev) => ({
                                      ...prev,
                                      [item.id]: level,
                                    }))
                                  }
                                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                    active
                                      ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                      : 'border-[#102A43]/10 bg-white text-[#64748B] hover:border-[#2563EB]/40 hover:text-[#102A43]'
                                  }`}
                                >
                                  {level}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Course Experience Ratings */}
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-5">
                    <div className="flex items-center gap-2">
                      <BookOpen
                        className="h-4 w-4 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-sm font-bold text-[#102A43]">
                        Course Experience Ratings
                      </h4>
                    </div>
                    <div className="mt-4 space-y-4">
                      {COURSE_FEEDBACK_DIMENSIONS.map((item) => (
                        <div key={item.id}>
                          <p className="text-xs font-semibold text-[#102A43]">
                            {item.label}
                          </p>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {RATING_LEVELS.map((level) => {
                              const active = courseRatings[item.id] === level;
                              return (
                                <button
                                  key={level}
                                  type="button"
                                  onClick={() =>
                                    setCourseRatings((prev) => ({
                                      ...prev,
                                      [item.id]: level,
                                    }))
                                  }
                                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                                    active
                                      ? 'border-[#102A43] bg-[#102A43] text-white'
                                      : 'border-[#102A43]/10 bg-white text-[#64748B] hover:border-[#2563EB]/40 hover:text-[#102A43]'
                                  }`}
                                >
                                  {level}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Written Feedback & Suggestions */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fb-written"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Written Feedback
                    </label>
                    <textarea
                      id="fb-written"
                      rows={3}
                      value={writtenFeedback}
                      onChange={(e) => setWrittenFeedback(e.target.value)}
                      placeholder="Share constructive observations about teaching clarity, classroom interaction, and learning materials..."
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fb-suggestions"
                      className="block text-xs font-semibold text-[#102A43]"
                    >
                      Suggestions for Improvement
                    </label>
                    <textarea
                      id="fb-suggestions"
                      rows={3}
                      value={suggestions}
                      onChange={(e) => setSuggestions(e.target.value)}
                      placeholder="Suggest practical enhancements for future lectures, lab sessions, or course resources..."
                      className="mt-1.5 w-full rounded-xl border border-[#102A43]/15 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#102A43] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs font-medium text-amber-900"
                  >
                    {formError}
                  </p>
                )}

                {submittedReceipt && (
                  <motion.div
                    initial={{opacity: 0, y: 8}}
                    animate={{opacity: 1, y: 0}}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#2563EB]/30 bg-[#EFF6FF] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                        aria-hidden="true"
                      />
                      <div className="text-xs text-[#102A43]">
                        <p className="font-bold">
                          Illustrative Feedback Logged ({submittedReceipt})
                        </p>
                        <p className="mt-0.5 text-[#64748B]">
                          Your sample entry has been screened for constructive tone and
                          aggregated into the Academic Admin Dashboard preview.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('dashboard')}
                      className="self-start rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#102A43] sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inspect in Admin Dashboard
                    </button>
                  </motion.div>
                )}

                <div className="flex flex-col items-start justify-between gap-4 border-t border-[#102A43]/10 pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#64748B]">
                    Confidentiality Guard: No personal phone number, address, or public
                    student name is collected or displayed.
                  </p>
                  <motion.button
                    type="submit"
                    whileHover={shouldReduceMotion ? undefined : {scale: 1.02}}
                    whileTap={shouldReduceMotion ? undefined : {scale: 0.97}}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#102A43] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Preview Confidential Submission</span>
                  </motion.button>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="admin-dashboard-view"
                initial={{opacity: 0, y: 10}}
                animate={{opacity: 1, y: 0}}
                exit={{opacity: 0, y: -10}}
                transition={{duration: 0.25, ease: LUXURY_EASE}}
                className="mt-7 space-y-8"
              >
                {/* Top Summary KPI Cards */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/65 p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Feedback Received (Illustrative)
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#2563EB] tabular-nums">
                      <AnimatedCounter target={totalFeedbackCount} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/65 p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Courses Summarized
                    </p>
                    <p className="mt-1.5 font-display text-2xl font-bold text-[#102A43] tabular-nums">
                      <AnimatedCounter target={courseSummaries.length} />
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#EFF6FF]/65 p-5">
                    <p className="text-xs font-medium text-[#64748B]">
                      Moderation Policy
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-[#102A43]">
                      Screened &amp; Confidential
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#102A43] p-5 text-white">
                    <p className="text-xs font-medium text-[#22D3EE]">
                      Access Scope
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold">
                      Authorized Chairs Only
                    </p>
                  </div>
                </div>

                {/* Teaching Quality Evaluation Animated Summary Chart + Common Suggestions */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="rounded-2xl border border-[#102A43]/10 bg-[#F8FAFC] p-6 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#102A43]">
                          Teaching Quality Evaluation Summary
                        </h4>
                        <span className="font-mono text-[11px] text-[#2563EB]">
                          Aggregated Illustrative Index
                        </span>
                      </div>
                      <CircularProgressRing
                        percentage={Math.round(
                          TEACHING_EVALUATION_DISTRIBUTION.reduce(
                            (sum, item) => sum + item.scorePct,
                            0,
                          ) / TEACHING_EVALUATION_DISTRIBUTION.length,
                        )}
                        label="Composite Score"
                        size={74}
                        strokeWidth={6}
                      />
                    </div>
                    <div className="mt-5 space-y-3.5">
                      {TEACHING_EVALUATION_DISTRIBUTION.map((row, idx) => (
                        <div key={row.criterion}>
                          <div className="flex items-center justify-between text-xs font-semibold text-[#102A43]">
                            <span>{row.criterion}</span>
                            <span className="font-mono text-[#2563EB] tabular-nums">
                              {row.label} ·{' '}
                              <AnimatedCounter
                                target={row.scorePct}
                                suffix="%"
                                durationMs={850}
                              />
                            </span>
                          </div>
                          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-white">
                            <motion.div
                              initial={{scaleX: 0}}
                              animate={{scaleX: 1}}
                              transition={{
                                duration: 0.72,
                                delay: idx * 0.06,
                                ease: LUXURY_EASE,
                              }}
                              style={{
                                width: `${row.scorePct}%`,
                                transformOrigin: 'left',
                              }}
                              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE] shadow-[0_0_10px_rgba(34,211,238,0.45)]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Course-wise Summaries & Review Status */}
                  <div className="space-y-4 lg:col-span-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h4 className="font-display text-base font-bold text-[#102A43]">
                        Course-Wise Summaries &amp; Review Status
                      </h4>
                      <div className="flex flex-wrap gap-1">
                        {(
                          [
                            'All',
                            'Reviewed by Chair',
                            'Action Planned',
                            'Pending Moderation',
                          ] as ReviewStatusFilter[]
                        ).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setStatusFilter(status)}
                            className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                              statusFilter === status
                                ? 'bg-[#102A43] text-white'
                                : 'bg-[#F8FAFC] text-[#64748B] hover:text-[#102A43]'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      {filteredSummaries.map((item) => (
                        <div
                          key={`${item.courseCode}-${item.section}`}
                          className="rounded-2xl border border-[#102A43]/10 bg-white p-5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 text-xs font-semibold">
                              <span className="font-mono text-[#2563EB]">
                                {item.courseCode}
                              </span>
                              <span aria-hidden="true" className="text-[#102A43]/25">
                                ·
                              </span>
                              <span className="text-[#102A43]">{item.section}</span>
                              <span aria-hidden="true" className="text-[#102A43]/25">
                                ·
                              </span>
                              <span className="text-[#64748B] tabular-nums">
                                {item.submissions} submissions
                              </span>
                            </div>
                            <span className="font-mono text-[11px] font-semibold text-[#2563EB]">
                              {item.reviewStatus}
                            </span>
                          </div>
                          <p className="mt-1.5 font-display text-sm font-bold text-[#102A43]">
                            {item.courseName}
                          </p>
                          <div className="mt-3 grid grid-cols-1 gap-2 border-t border-[#102A43]/10 pt-3 text-xs sm:grid-cols-2">
                            <p className="text-[#64748B]">
                              <strong className="text-[#102A43]">
                                Common Suggestion:
                              </strong>{' '}
                              {item.commonSuggestion}
                            </p>
                            <p className="text-[#64748B]">
                              <strong className="text-[#102A43]">
                                Improvement Focus:
                              </strong>{' '}
                              {item.improvementArea}
                            </p>
                          </div>
                        </div>
                      ))}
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
