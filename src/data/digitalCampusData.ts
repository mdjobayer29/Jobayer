/**
 * Central structured content for DIGITAL CAMPUS — Business Proposal Portfolio.
 * To replace the author's portrait photograph later, update AUTHOR_PROFILE_IMAGE
 * or set it to "" to display the "MJ" initials placeholder.
 */
export const AUTHOR_PROFILE_IMAGE =
  '/assets/aistudio/e42ceb57-345a-4498-a923-1e3bacc5e8b4_3552237b.jfif';

export const CAMPUS_PHOTOS = {
  lectureDiscussion: {
    src: '/src/assets/images/campus_lecture_discussion_1796035784314.jpg',
    alt: 'University lecturer guiding an interactive classroom discussion while students take notes on laptops',
    caption:
      'Illustrative classroom lecture and student–teacher academic discussion (representative environment).',
  },
  digitalFeedback: {
    src: '/src/assets/images/campus_digital_feedback_1796035784923.jpg',
    alt: 'University students in a campus lounge submitting digital feedback using a smartphone and laptop',
    caption:
      'Illustrative student digital feedback submission via laptop and mobile device.',
  },
  computerLab: {
    src: '/src/assets/images/campus_computer_lab_1796035785954.jpg',
    alt: 'University students collaborating on academic software projects inside a modern computer laboratory',
    caption:
      'Illustrative university computer laboratory supporting collaborative academic work.',
  },
  adminReview: {
    src: '/src/assets/images/campus_admin_review_1796035785692.jpg',
    alt: 'University administrative coordinator reviewing structured digital complaint analytics on dual monitors',
    caption:
      'Illustrative administrative review of categorized complaint records and trends.',
  },
  supportConsultation: {
    src: '/src/assets/images/campus_support_consultation_1796035785707.jpg',
    alt: 'Respectful student-support consultation meeting between an advisor and a student in a bright campus office',
    caption:
      'Illustrative student-support consultation environment emphasizing respectful guidance and privacy.',
  },
  courtyardWalkway: {
    src: '/src/assets/images/campus_courtyard_walkway_1796035786169.jpg',
    alt: 'Contemporary university campus buildings and sunlit courtyard walkway with students collaborating outdoors',
    caption:
      'Illustrative university campus common areas and outdoor student collaboration.',
  },
  teacherInteraction: {
    src: '/src/assets/images/campus_teacher_student_interaction_1796035933380.jpg',
    alt: 'University professor beside a classroom desk engaging in constructive discussion with two students',
    caption:
      'Illustrative classroom mentoring and constructive teacher–student interaction (representative environment).',
  },
  universityBus: {
    src: '/src/assets/images/campus_university_bus_1796037577098.jpg',
    alt: 'Modern white and navy university shuttle bus arriving along a sunlit campus road as students walk toward boarding',
    caption:
      'Representative illustrative photograph of a university transit shuttle (general stock-style visual, not an actual Presidency University bus).',
  },
  busPickupPoint: {
    src: '/src/assets/images/campus_bus_pickup_point_1796037578515.jpg',
    alt: 'Students waiting safely at a covered campus bus pickup shelter along a tree-lined academic walkway',
    caption:
      'Representative illustrative photograph of a student bus pickup point (representative environment, not an actual Presidency University facility).',
  },
  heroLobby: {
    src: '/src/assets/images/proposal_hero_lobby_1796034883913.jpg',
    alt: 'Bright modern university student services atrium with digital self-service kiosks and campus reception desk',
    caption:
      'Illustrative contemporary university student services atrium.',
  },
  studentLaptopPortal: {
    src: '/src/assets/images/campus_student_laptop_portal_1796038294585.jpg',
    alt: 'University student typing a digital complaint submission on a laptop inside a naturally lit campus study lounge',
    caption:
      'Illustrative student portal submission from a laptop in a quiet campus study lounge.',
  },
  smartClassroomLecture: {
    src: '/src/assets/images/campus_smart_classroom_lecture_1796038294320.jpg',
    alt: 'Professor lecturing near a whiteboard and podium while students follow along with notebooks and laptops in a bright classroom',
    caption:
      'Teacher & Course Feedback: Representative classroom lecture environment.',
  },
  departmentCoordinatorDesk: {
    src: '/src/assets/images/campus_department_coordinator_desk_1796038295717.jpg',
    alt: 'University department coordinator working at an organized wooden desk reviewing academic records beside a sunlit campus window',
    caption:
      'Department Coordination: Representative administrative coordinator reviewing records.',
  },
  studentTeamCommons: {
    src: '/src/assets/images/campus_student_team_commons_1796038296592.jpg',
    alt: 'Four university students collaborating around laptops and notebooks in a sunlit campus student commons',
    caption:
      'Illustrative student collaboration inside an improved, responsive campus environment.',
  },
  libraryReadingHall: {
    src: '/src/assets/images/campus_library_reading_hall_1796038295993.jpg',
    alt: 'Students studying calmly at wooden tables inside a sunlit modern university library hall',
    caption:
      'Illustrative quiet academic library supporting uninterrupted student focus.',
  },
  itServiceHelpdesk: {
    src: '/src/assets/images/campus_it_service_helpdesk_1796038295317.jpg',
    alt: 'University IT and student services specialist assisting a student at a campus helpdesk workstation',
    caption:
      'Illustrative campus helpdesk and authorized personnel support desk.',
  },
} as const;

export const RATING_LEVELS = [
  'Excellent',
  'Very Good',
  'Good',
  'Average',
  'Needs Improvement',
] as const;

export type RatingLevel = (typeof RATING_LEVELS)[number];

export const TEACHING_QUALITY_CRITERIA = [
  {
    id: 'subject-knowledge',
    label: 'Subject Knowledge',
    prompt: 'How effectively does the teacher demonstrate knowledge of the subject?',
  },
  {
    id: 'explanation-quality',
    label: 'Explanation Quality',
    prompt: 'Does the teacher explain difficult topics clearly?',
  },
  {
    id: 'classroom-engagement',
    label: 'Classroom Engagement',
    prompt: 'Does the teacher encourage student participation?',
  },
  {
    id: 'teaching-method',
    label: 'Teaching Method',
    prompt: 'Are teaching methods effective and understandable?',
  },
  {
    id: 'time-management',
    label: 'Time Management',
    prompt: 'Does the teacher use class time effectively?',
  },
  {
    id: 'student-interaction',
    label: 'Student Interaction',
    prompt: 'Does the teacher respond respectfully to student questions?',
  },
  {
    id: 'learning-support',
    label: 'Learning Support',
    prompt: 'Does the teacher provide sufficient academic guidance?',
  },
] as const;

export const COURSE_FEEDBACK_DIMENSIONS = [
  {id: 'course-content', label: 'Course Content'},
  {id: 'course-difficulty', label: 'Course Difficulty'},
  {id: 'class-organization', label: 'Class Organization'},
  {id: 'learning-materials', label: 'Learning Materials'},
  {id: 'assessment-methods', label: 'Assessment Methods'},
  {id: 'laboratory-activities', label: 'Laboratory Activities'},
  {id: 'overall-experience', label: 'Overall Learning Experience'},
] as const;

export const FEEDBACK_PRIVACY_PRINCIPLES = [
  {
    title: 'Confidential Handling',
    detail: 'Feedback submissions are handled confidentially without exposing individual student identities publicly.',
  },
  {
    title: 'No Public Teacher Rankings',
    detail: 'Does not operate as an unrestricted public teacher-ranking or public negative-review board.',
  },
  {
    title: 'Authorized Academic Review',
    detail: 'Only authorized academic administrators and department chairs review moderated feedback summaries.',
  },
  {
    title: 'Constructive Moderation & Fairness',
    detail: 'Moderation filters abusive, discriminatory, threatening, or irrelevant remarks, ensuring fair institutional review without treating unverified claims as established facts.',
  },
];

export const SAMPLE_TEACHER_OPTIONS = [
  'Course Instructor (Illustrative Role A)',
  'Laboratory Instructor (Illustrative Role B)',
  'Tutorial & Academic Advisor (Illustrative Role C)',
];

export interface IllustrativeCourseFeedbackSummary {
  courseCode: string;
  courseName: string;
  section: string;
  submissions: number;
  dominantRating: RatingLevel;
  reviewStatus: 'Reviewed by Chair' | 'Pending Moderation' | 'Action Planned';
  commonSuggestion: string;
  improvementArea: string;
}

export const INITIAL_COURSE_SUMMARIES: IllustrativeCourseFeedbackSummary[] = [
  {
    courseCode: 'ENG215',
    courseName: 'Professional English Communication',
    section: 'Section A',
    submissions: 28,
    dominantRating: 'Excellent',
    reviewStatus: 'Reviewed by Chair',
    commonSuggestion: 'Include additional real-world business proposal case examples in workshops.',
    improvementArea: 'More peer-review feedback time during oral presentation prep',
  },
  {
    courseCode: 'CSE204',
    courseName: 'Data Structures & Algorithms',
    section: 'Section B',
    submissions: 34,
    dominantRating: 'Very Good',
    reviewStatus: 'Action Planned',
    commonSuggestion: 'Upload annotated step-by-step lab walkthrough guides before weekly sessions.',
    improvementArea: 'Pacing of advanced tree-traversal laboratory exercises',
  },
  {
    courseCode: 'CSE112',
    courseName: 'Structured Programming Laboratory',
    section: 'Section A',
    submissions: 24,
    dominantRating: 'Good',
    reviewStatus: 'Pending Moderation',
    commonSuggestion: 'Provide extra debugging consultation slots ahead of mid-semester evaluations.',
    improvementArea: 'Lab workstation software environment consistency',
  },
];

export const TEACHING_EVALUATION_DISTRIBUTION: {
  criterion: string;
  scorePct: number;
  label: RatingLevel;
}[] = [
  {criterion: 'Subject Knowledge', scorePct: 92, label: 'Excellent'},
  {criterion: 'Explanation Quality', scorePct: 86, label: 'Very Good'},
  {criterion: 'Classroom Engagement', scorePct: 81, label: 'Very Good'},
  {criterion: 'Teaching Method', scorePct: 84, label: 'Very Good'},
  {criterion: 'Time Management', scorePct: 78, label: 'Good'},
  {criterion: 'Student Interaction', scorePct: 90, label: 'Excellent'},
  {criterion: 'Learning Support', scorePct: 83, label: 'Very Good'},
];

export const SAFETY_COMPLAINT_GROUPS = [
  {
    group: 'A. Physical Assault',
    items: [
      'Physical violence by another student',
      'Physical assault involving a teacher or faculty member',
      'Physical assault involving university staff',
      'Other physical safety incidents',
    ],
  },
  {
    group: 'B. Harassment and Intimidation',
    items: [
      'Verbal harassment',
      'Bullying',
      'Threats or intimidation',
      'Repeated unwanted behavior',
      'Discriminatory or abusive conduct',
    ],
  },
  {
    group: 'C. Campus Safety Concerns',
    items: [
      'Unsafe campus locations',
      'Threatening behavior',
      'Security-related concerns',
      'Other incidents affecting student safety',
    ],
  },
] as const;

export const SAFETY_URGENCY_LEVELS = [
  {
    id: 'High Priority',
    label: 'High Priority',
    description:
      'Physical assault, immediate safety threats, serious intimidation, or incidents requiring urgent attention.',
  },
  {
    id: 'Medium Priority',
    label: 'Medium Priority',
    description:
      'Harassment, repeated bullying, or other serious concerns requiring timely review.',
  },
  {
    id: 'Standard Priority',
    label: 'Standard Priority',
    description:
      'General campus safety concerns and non-urgent incident reports.',
  },
] as const;

export type SafetyUrgencyLevel = (typeof SAFETY_URGENCY_LEVELS)[number]['id'];

export const SAFETY_PROTECTION_SAFEGUARDS = [
  'Restrict incident reports exclusively to specifically authorized personnel',
  'Never publish incident details on public dashboards',
  'Protect the complainant’s identity from unauthorized users',
  'Enforce strict role-based access controls (RBAC)',
  'Protect uploaded supporting evidence with restricted encrypted storage',
  'Maintain immutable, auditable access logs for administrative actions',
  'Prevent unauthorized sharing, forwarding, or downloading of records',
  'Establish clear confidentiality and institutional data-retention policies',
  'Provide a dedicated mechanism to report retaliation or further intimidation',
  'Allow students to request confidential follow-up communication',
];

export const SAFETY_TRACKING_STATUSES = [
  'Submitted',
  'Under Initial Review',
  'Assigned to Authorized Personnel',
  'Under Investigation',
  'Action in Progress',
  'Resolved',
  'Closed',
] as const;

export type SafetyTrackingStatus = (typeof SAFETY_TRACKING_STATUSES)[number];

export const SAFETY_ADMIN_WORKFLOW_STEPS = [
  'Incident report received',
  'Initial safety and urgency assessment',
  'Assignment to authorized personnel',
  'Appropriate institutional review or investigation',
  'Documentation of relevant actions',
  'Follow-up with the affected student when appropriate',
  'Resolution or referral to the relevant institutional authority',
];

export const SAFETY_GUIDANCE_ITEMS = [
  {
    title: 'How to Submit a Safety Complaint',
    detail:
      'Select the relevant incident category, date, approximate time, location, and description. You may submit a report even if the person involved is unknown.',
  },
  {
    title: 'How Confidential Reporting Works',
    detail:
      'Reports are routed only to specifically authorized personnel. Complete anonymity cannot be guaranteed if disclosure to authorized investigators is required for safety or due process.',
  },
  {
    title: 'How to Provide Supporting Information',
    detail:
      'Optional witness details or supporting files can be attached during submission or added later through authorized follow-up channels.',
  },
  {
    title: 'How to Request Follow-Up',
    detail:
      'Choose your preferred confidential contact method—such as in-system messaging or a scheduled consultation—and use your reference number to check high-level status.',
  },
  {
    title: 'What to Do in an Immediate Emergency',
    detail:
      'Online submission is not an emergency response service. If you or someone else is in immediate danger, contact campus authorities or local emergency services right away.',
  },
];

export const SAFETY_CONTACT_PLACEHOLDERS = [
  {
    label: 'Campus Security & Urgent Response Desk',
    value: '[Verified Campus Security Contact — Placeholder Pending Institutional Integration]',
  },
  {
    label: 'Student Support & Confidential Guidance Office',
    value: '[Authorized Student Support Office — Placeholder Pending Institutional Integration]',
  },
  {
    label: 'External Emergency Services',
    value: '[Local Emergency Services — Use Verified National/Local Emergency Number]',
  },
];

export const PROJECT_IDENTITY = {
  name: 'DIGITAL CAMPUS',
  title: 'A Smart Complaint & Feedback Management System',
  topic: 'Topic 3: Introducing a Digital Complaint and Feedback Management System',
  institution: 'Presidency University, Bangladesh',
  course: 'ENG215 – Professional English Communication',
  tagline: 'Transforming Campus Communication Through Digital Innovation.',
  description:
    'An innovative institutional proposal designed to simplify student complaints, centralize feedback, improve administrative coordination, and create a more responsive campus environment.',
};

export const EXECUTIVE_HIGHLIGHTS = [
  {
    id: 'centralized',
    title: 'Centralized Complaint Management',
    detail:
      'Consolidates academic, facility, IT, and administrative submissions into one unified institutional portal.',
  },
  {
    id: 'feedback',
    title: 'Digital Feedback Collection',
    detail:
      'Enables constructive campus suggestions alongside issue reporting so continuous service improvements are captured.',
  },
  {
    id: 'tracking',
    title: 'Complaint Status Tracking',
    detail:
      'Provides every submission with a unique tracking ID so students can monitor progress transparently from intake to closure.',
  },
  {
    id: 'routing',
    title: 'Department-Based Management',
    detail:
      'Routes each submission directly to the relevant authorized department, eliminating misdirected paperwork.',
  },
  {
    id: 'accountability',
    title: 'Improved Communication & Accountability',
    detail:
      'Creates timestamped review trails and clear status updates that strengthen trust between students and administration.',
  },
  {
    id: 'coordination',
    title: 'Better Administrative Coordination',
    detail:
      'Supports structured categorization, prioritization, and workload visibility across administrative units.',
  },
];

export const PROBLEM_CHALLENGES = [
  {
    number: '01',
    title: 'Unclear Submission Channels',
    description:
      'Students may not know where or how to submit complaints for specific academic, facility, or IT concerns.',
  },
  {
    number: '02',
    title: 'Slow Paper-Based Processing',
    description:
      'Paper-based complaints can take considerable time to physically route, review, and process across offices.',
  },
  {
    number: '03',
    title: 'Limited Progress Visibility',
    description:
      'Students may have difficulty tracking complaint progress once a form or letter is handed in.',
  },
  {
    number: '04',
    title: 'Inefficient Department Routing',
    description:
      'Feedback may not reach the appropriate department efficiently when handled through informal or manual channels.',
  },
  {
    number: '05',
    title: 'Prioritization & Sorting Friction',
    description:
      'Administrative staff may struggle to organize, categorize, and prioritize incoming submissions manually.',
  },
  {
    number: '06',
    title: 'Fragmented Record Keeping',
    description:
      'Lack of centralized records can make structured follow-up, auditing, and recurring issue analysis difficult.',
  },
  {
    number: '07',
    title: 'Reporting Hesitation',
    description:
      'Students may hesitate to report legitimate campus issues if the submission process appears unclear or unresponsive.',
  },
];

export const PROCESS_COMPARISON = [
  {
    dimension: 'Submission Access',
    traditional: 'Physical forms, office visits, or scattered emails during office hours',
    digital: 'Unified online submission portal accessible anytime with guided categories',
  },
  {
    dimension: 'Status Visibility',
    traditional: 'Repeated in-person follow-ups with uncertain turnaround',
    digital: 'Unique tracking ID with transparent stage-by-stage progress updates',
  },
  {
    dimension: 'Department Routing',
    traditional: 'Manual forwarding between desks with risk of misplacement',
    digital: 'Structured category selection directing issues to the authorized unit',
  },
  {
    dimension: 'Institutional Insights',
    traditional: 'Dispersed paper files with minimal trend visibility',
    digital: 'Centralized records enabling category analytics and recurring-issue reports',
  },
];

export const PROPOSED_WORKFLOW_STEPS = [
  {step: 1, title: 'Open Platform', detail: 'A student opens the Digital Campus platform.'},
  {step: 2, title: 'Submit Form', detail: 'The student submits a complaint or feedback form.'},
  {
    step: 3,
    title: 'Select Category',
    detail: 'The student selects an appropriate category and department.',
  },
  {step: 4, title: 'Generate Tracking ID', detail: 'The system generates a unique submission ID.'},
  {
    step: 5,
    title: 'Department Receipt',
    detail: 'The relevant authorized department receives the submission.',
  },
  {step: 6, title: 'Review & Assign', detail: 'An administrator reviews and assigns the issue.'},
  {step: 7, title: 'Status Update', detail: 'The complaint status is updated in the system.'},
  {
    step: 8,
    title: 'Track Progress',
    detail: 'The student can track progress and receive updates.',
  },
  {
    step: 9,
    title: 'Resolution',
    detail: 'The issue is marked resolved after appropriate action.',
  },
];

export const PROJECT_OBJECTIVES = [
  {
    id: 'simplify',
    title: 'Simplify Complaint Submission',
    detail: 'Offer an intuitive digital entry point so students can report issues without procedural confusion.',
  },
  {
    id: 'centralize',
    title: 'Establish Centralized Feedback Management',
    detail: 'Bring complaints and constructive campus suggestions together inside one organized repository.',
  },
  {
    id: 'communication',
    title: 'Improve Student–Admin Communication',
    detail: 'Create structured, timely dialogue between students and responsible university offices.',
  },
  {
    id: 'tracking',
    title: 'Enable Complaint Tracking',
    detail: 'Allow submitters to check real-time status milestones using a dedicated reference ID.',
  },
  {
    id: 'paperwork',
    title: 'Reduce Manual Paperwork',
    detail: 'Minimize physical filing, manual logbooks, and repetitive document handoffs.',
  },
  {
    id: 'accountability',
    title: 'Improve Administrative Accountability',
    detail: 'Clarify ownership by assigning each ticket to an authorized staff member or department.',
  },
  {
    id: 'responses',
    title: 'Support Faster & Organized Responses',
    detail: 'Help teams triage, prioritize, and address campus issues systematically.',
  },
  {
    id: 'reports',
    title: 'Generate Actionable Institutional Reports',
    detail: 'Compile category trends and resolution metrics to guide evidence-based campus improvements.',
  },
];

export const COMPLAINT_CATEGORIES = [
  'Academic Issues',
  'Classroom and Laboratory Facilities',
  'IT and Internet Services',
  'Administrative Services',
  'Campus Facilities',
  'Other Suggestions',
];

export const KEY_FEATURES = [
  {
    id: 'submission',
    title: 'Student Complaint Submission',
    description:
      'Students can submit complaints through a clean, guided online form with structured fields and optional supporting details.',
  },
  {
    id: 'feedback',
    title: 'Digital Feedback System',
    description:
      'Students can share constructive suggestions and service feedback regarding campus facilities and academic support.',
  },
  {
    id: 'tracking',
    title: 'Complaint Tracking',
    description:
      'Students can check the current status of their submissions anytime using a unique system-generated tracking ID.',
  },
  {
    id: 'routing',
    title: 'Department-Based Routing',
    description:
      'Complaints are automatically organized and directed to the appropriate university department for timely review.',
  },
  {
    id: 'dashboard',
    title: 'Admin Dashboard',
    description:
      'Authorized administrators can review, categorize, assign, prioritize, and manage submissions from one workspace.',
  },
  {
    id: 'notifications',
    title: 'Status Notifications',
    description:
      'Students receive timely status updates when a complaint is submitted, reviewed, assigned, or marked resolved.',
  },
  {
    id: 'categories',
    title: 'Complaint Categories',
    description:
      'Pre-structured taxonomy covering Academic Issues, Classroom and Laboratory Facilities, IT and Internet Services, Administrative Services, Campus Facilities, and Other Suggestions.',
    categories: COMPLAINT_CATEGORIES,
  },
  {
    id: 'analytics',
    title: 'Reports and Analytics',
    description:
      'Administrators can view complaint statistics, category breakdowns, response progress, and recurring campus issues.',
  },
  {
    id: 'privacy',
    title: 'Privacy and Security',
    description:
      'Employs role-based access control, secure authentication, and responsible protection of student records without overpromising absolute security.',
  },
];

export const SYSTEM_WORKFLOW_STAGES = [
  {
    id: 'submit',
    label: 'Submit',
    summary: 'Student submits complaint or feedback online and receives a unique ID.',
  },
  {
    id: 'categorize',
    label: 'Categorize',
    summary: 'Issue is tagged by topic and routed to the appropriate department.',
  },
  {
    id: 'review',
    label: 'Review',
    summary: 'Authorized coordinator validates details and assesses priority.',
  },
  {
    id: 'assign',
    label: 'Assign',
    summary: 'Ticket is assigned to responsible department staff for action.',
  },
  {
    id: 'resolve',
    label: 'Resolve',
    summary: 'Corrective action is completed and recorded with a clear response.',
  },
  {
    id: 'feedback',
    label: 'Feedback',
    summary: 'Student receives closure update and can share resolution feedback.',
  },
];

export const USER_ROLES = [
  {
    id: 'students',
    role: 'Students',
    subtitle: 'Primary Submitters & Trackers',
    capabilities: [
      'Submit complaints through a guided form',
      'Share constructive campus feedback',
      'Track complaint status via tracking ID',
      'Receive timely progress updates',
    ],
  },
  {
    id: 'staff',
    role: 'Department Staff',
    subtitle: 'Operational Responders',
    capabilities: [
      'Review complaints assigned to their unit',
      'Update progress milestones transparently',
      'Provide official responses and clarifications',
      'Mark completed issues as resolved',
    ],
  },
  {
    id: 'admin',
    role: 'System Administrator',
    subtitle: 'Governance & Oversight',
    capabilities: [
      'Manage authorized users and departments',
      'Assign and oversee routed complaints',
      'Monitor overall system activity and SLAs',
      'Generate reports and maintain settings',
    ],
  },
];

export const IMPLEMENTATION_PHASES = [
  {
    phase: 'Phase 1',
    activities: 'Requirement Analysis and Planning',
    duration: 'Weeks 1–2',
    detail:
      'Gather institutional workflow requirements, finalize complaint categories, and define role permissions.',
  },
  {
    phase: 'Phase 2',
    activities: 'UI/UX and Database Design',
    duration: 'Weeks 3–4',
    detail:
      'Design accessible student/staff interfaces and structure the relational complaint and status tracking schema.',
  },
  {
    phase: 'Phase 3',
    activities: 'Frontend and Backend Development',
    duration: 'Weeks 5–7',
    detail:
      'Build submission forms, tracking lookup, department routing logic, and administrative management views.',
  },
  {
    phase: 'Phase 4',
    activities: 'System Integration and Testing',
    duration: 'Week 8',
    detail:
      'Verify end-to-end ticket workflows, role-based access rules, and notification triggers.',
  },
  {
    phase: 'Phase 5',
    activities: 'User Testing and Improvements',
    duration: 'Week 9',
    detail:
      'Conduct usability reviews with sample student and staff workflows to refine clarity and responsiveness.',
  },
  {
    phase: 'Phase 6',
    activities: 'Deployment and Initial Launch',
    duration: 'Week 10',
    detail:
      'Deploy to production hosting, onboard initial departments, and establish ongoing maintenance guidelines.',
  },
];

export const BUDGET_ITEMS = [
  {category: 'UI/UX Design', cost: 8000, formatted: 'BDT 8,000'},
  {category: 'Website Development', cost: 25000, formatted: 'BDT 25,000'},
  {category: 'Database Setup', cost: 8000, formatted: 'BDT 8,000'},
  {category: 'Hosting and Domain', cost: 5000, formatted: 'BDT 5,000'},
  {category: 'Testing and Security', cost: 7000, formatted: 'BDT 7,000'},
  {category: 'Maintenance and Miscellaneous', cost: 7000, formatted: 'BDT 7,000'},
];

export const TOTAL_BUDGET = 60000;

export const EXPECTED_BENEFITS = [
  {
    id: 'students',
    audience: 'For Students',
    points: [
      'Easier complaint submission',
      'Convenient progress tracking',
      'Better communication',
      'Greater transparency',
    ],
  },
  {
    id: 'administration',
    audience: 'For University Administration',
    points: [
      'Centralized complaint records',
      'Organized department-based management',
      'Better monitoring and reporting',
      'Reduced manual paperwork',
      'Improved administrative coordination',
    ],
  },
  {
    id: 'institution',
    audience: 'For the Institution',
    points: [
      'A more responsive campus environment',
      'Better understanding of student concerns',
      'Data-supported institutional improvements',
      'Stronger communication between students and administration',
    ],
  },
];

export const SECURITY_PRINCIPLES = [
  {
    title: 'Secure Login',
    detail: 'Authenticated access ensures only verified campus users and staff interact with ticket records.',
  },
  {
    title: 'Role-Based Access Control',
    detail: 'Separates student, department staff, and administrator permissions strictly by responsibility.',
  },
  {
    title: 'Protection of Personal Information',
    detail: 'Applies prudent safeguards to student contact details and submission contents.',
  },
  {
    title: 'Restricted Administrative Access',
    detail: 'Limits sensitive complaint logs exclusively to authorized personnel handling the assigned case.',
  },
  {
    title: 'Regular Backups',
    detail: 'Maintains scheduled backups to prevent accidental loss of institutional records.',
  },
  {
    title: 'Responsible Data Handling',
    detail: 'Follows clear retention and privacy policies rather than making unrealistic promises of absolute security.',
  },
];

export const PRACTICAL_REQUIREMENTS = [
  'Formal university approval and governance alignment',
  'Dedicated technical infrastructure and hosting resources',
  'Structured training for administrative and department staff',
  'Ongoing system maintenance and periodic security reviews',
  'Clear institutional complaint-handling policies and response timelines',
];

export const HERO_PREVIEW_TICKETS = [
  {
    id: 'DC-2026-0418',
    category: 'IT and Internet Services',
    department: 'Campus IT Support',
    title: 'Wi-Fi connectivity drop on 4th floor lab',
    status: 'Assigned',
    updated: 'Illustrative Example · Stage 4 of 6',
  },
  {
    id: 'DC-2026-0419',
    category: 'Classroom and Laboratory Facilities',
    department: 'Facilities Management',
    title: 'Projector calibration needed in Room 502',
    status: 'In Review',
    updated: 'Illustrative Example · Stage 3 of 6',
  },
  {
    id: 'DC-2026-0420',
    category: 'Administrative Services',
    department: 'Student Affairs Office',
    title: 'Clarification on semester clearance schedule',
    status: 'Resolved',
    updated: 'Illustrative Example · Stage 5 of 6',
  },
];

export const AUTHOR_PROFILE = {
  fullName: 'Md Jobayer',
  initials: 'MJ',
  title: 'Aspiring Software Engineer',
  academicBackground: 'Undergraduate Student, Computer Science & Engineering',
  institution: 'Presidency University, Bangladesh',
  studentId: '251455038',
  course: 'ENG215 – Professional English Communication',
  aboutParagraphs: [
    'I am a Computer Science and Engineering undergraduate student with a strong interest in software development, problem-solving, and technology-driven innovation.',
    'I enjoy exploring how technology can address real-world challenges and improve everyday experiences through practical digital solutions.',
  ],
  careerGoalParagraphs: [
    'My long-term goal is to become a skilled software engineer, strengthen my technical expertise, and develop innovative software solutions that address real-world problems.',
    'I aspire to continuously learn emerging technologies, work on meaningful projects, and contribute to the development of useful digital products.',
  ],
  interests: [
    {
      id: 'software-engineering',
      title: 'Software Engineering',
      caption: 'Clean architecture, modular systems, and reliable engineering practices.',
    },
    {
      id: 'web-development',
      title: 'Web Development',
      caption: 'Accessible, responsive, and intuitive modern web applications.',
    },
    {
      id: 'problem-solving',
      title: 'Programming and Problem-Solving',
      caption: 'Structured algorithmic thinking and practical issue resolution.',
    },
    {
      id: 'technology-innovation',
      title: 'Technology and Innovation',
      caption: 'Applying modern digital tools to elevate institutional workflows.',
    },
    {
      id: 'digital-solutions',
      title: 'Digital Solutions',
      caption: 'Purpose-built software products that improve everyday campus life.',
    },
  ],
};

export const PROPOSAL_ATTRIBUTION = {
  preparedBy: 'Md Jobayer',
  studentId: '251455038',
  department: 'Computer Science & Engineering',
  institution: 'Presidency University, Bangladesh',
  course: 'ENG215 – Professional English Communication',
  submissionDate: '30 November 2026',
};

/* ============================================================================
   CAMPUS TRANSPORTATION COMPLAINT & SAFETY MANAGEMENT SYSTEM (EXPANDED MODULE)
   ============================================================================ */

export const TRANSPORT_UNIFIED_CATEGORIES = [
  '1. Reckless or Unsafe Driving',
  '2. Dangerous Overtaking and Sudden Braking',
  '3. Failure to Follow Designated Bus Stops',
  '4. Missed Student Pickup Points',
  '5. Frequent Driver Changes',
  '6. Inexperienced or Unfamiliar Driver Concerns',
  '7. GPS Tracking and Location Accuracy Problems',
  '8. Driver Communication and Responsiveness',
  '9. Transportation Service Negligence',
  '10. Route Changes and Unexpected Delays',
  '11. Student Safety and Unprofessional Conduct',
  '12. Other Transportation-Related Issues',
] as const;

export type TransportUnifiedCategory =
  (typeof TRANSPORT_UNIFIED_CATEGORIES)[number];

export const TRANSPORT_COMPLAINT_GROUPS = [
  {
    id: 'reckless-driving',
    group: 'A. Reckless and Unsafe Driving',
    items: [
      'Excessive driving speed',
      'Dangerous overtaking',
      'Sudden braking or unsafe driving maneuvers',
      'Aggressive or irresponsible driving',
      'Driving behavior that puts students and other road users at risk',
    ],
  },
  {
    id: 'missed-stops',
    group: 'B. Failure to Follow Designated Bus Stops',
    items: [
      'Not stopping at officially designated pickup points',
      'Passing a scheduled student pickup location without stopping',
      'Leaving a designated stop before the scheduled pickup time',
      'Failing to collect students despite available pickup arrangements',
      'Repeatedly skipping assigned stops',
    ],
  },
  {
    id: 'service-negligence',
    group: 'C. Transportation Service Negligence',
    items: [
      'Unreasonable delays',
      'Failure to follow the assigned bus route',
      'Unexpected route changes without proper communication',
      'Poor driver or staff behavior',
      'Lack of communication about transportation disruptions',
      'Other transportation-related service failures',
    ],
  },
  {
    id: 'passenger-safety',
    group: 'D. Student Safety and Conduct',
    items: [
      'Rude or inappropriate behavior toward students',
      'Verbal intimidation',
      'Unsafe passenger handling',
      'Overcrowding or unsafe transportation conditions',
      'Other incidents affecting passenger safety',
    ],
  },
] as const;

export const TRANSPORT_ACCOUNTABILITY_PILLARS = [
  {
    id: 'gps-tracking',
    categoryTitle: 'GPS Tracking & Location Accuracy Issues',
    unifiedReference: 'Category 7 · GPS Tracking and Location Accuracy Problems',
    summary:
      'Proposed structured intake and technical review mechanism for inaccurate, delayed, unavailable, or malfunctioning bus GPS location feeds.',
    issues: [
      'Bus GPS location not updating in real time',
      'Incorrect bus location displayed on the tracking system',
      'GPS tracker showing the bus at an entirely different location',
      'Bus location disappearing or becoming unavailable',
      'Significant delays in GPS location updates',
      'GPS tracking system repeatedly malfunctioning',
      'Difference between the displayed bus location and its actual location',
    ],
    systemRecommendations: [
      'Option to flag repeated GPS failures with optional screenshot evidence',
      'Authorized technical monitoring to identify recurring device or signal issues',
      'Scheduled GPS hardware inspection, calibration, and maintenance review',
    ],
  },
  {
    id: 'driver-assignment',
    categoryTitle: 'Driver Assignment & Driving Standards',
    unifiedReference:
      'Categories 5 & 6 · Frequent Driver Changes & Unfamiliar Driver Concerns',
    summary:
      'Proposed coordination workflow for reporting repeated mid-semester driver rotations, unfamiliarity with routes or stops, and sudden driving standard changes.',
    issues: [
      'Frequent replacement of assigned bus drivers (e.g., multiple times within a semester)',
      'Newly assigned drivers unfamiliar with established routes',
      'Lack of familiarity with designated student pickup and drop-off points',
      'Concerns about insufficient experience with the assigned bus or route',
      'Rough, aggressive, or unsafe driving by newly assigned drivers',
      'Sudden changes in driving practices affecting student safety and comfort',
      'Lack of proper communication when a driver is replaced',
    ],
    systemRecommendations: [
      'Maintain an updated internal driver assignment and route-history log',
      'Provide route orientation, vehicle familiarization, and safety training before new assignments',
      'Encourage consistent route assignments and fair periodic driving-standard reviews',
    ],
  },
  {
    id: 'driver-communication',
    categoryTitle: 'Driver Communication & Responsiveness',
    unifiedReference: 'Category 8 · Driver Communication and Responsiveness',
    summary:
      'Proposed official communication standards when assigned drivers are unreachable during scheduled morning or campus transit hours.',
    issues: [
      'Driver phone switched off during scheduled transportation hours',
      'Driver phone repeatedly unreachable',
      'Calls not answered when students need essential bus-related information',
      'No response regarding bus location or estimated arrival time',
      'Failure to communicate unexpected delays or route changes',
      'Lack of advance notice when the assigned driver is replaced',
      'No alternative communication channel when the driver cannot be reached',
    ],
    systemRecommendations: [
      'Establish an official university-managed transportation contact channel and backup helpdesk',
      'Provide proactive delay, route-change, and driver-replacement notifications to students',
      'Never require students to disclose private phone conversations or unnecessary personal details',
    ],
  },
] as const;

export const TRANSPORT_PRIORITY_LEVELS = [
  {
    id: 'High Priority',
    label: 'High Priority',
    description:
      'Reckless driving, dangerous overtaking, serious safety risks, or incidents that may cause immediate harm.',
  },
  {
    id: 'Medium Priority',
    label: 'Medium Priority',
    description:
      'Repeated missed pickup points, recurring route violations, repeated GPS malfunctions, and significant transportation service negligence.',
  },
  {
    id: 'Standard Priority',
    label: 'Standard Priority',
    description:
      'General delays, communication issues, driver change notices, and non-urgent service complaints.',
  },
] as const;

export type TransportPriorityLevel =
  (typeof TRANSPORT_PRIORITY_LEVELS)[number]['id'];

export const TRANSPORT_TRACKING_STATUSES = [
  'Submitted',
  'Under Initial Review',
  'Assigned to Transportation Department',
  'Under Investigation',
  'Action in Progress',
  'Resolved',
  'Closed',
] as const;

export type TransportTrackingStatus =
  (typeof TRANSPORT_TRACKING_STATUSES)[number];

export const TRANSPORT_WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Generate Unique Reference Number',
    detail:
      'Immediately issues a confidential tracking ID so the complainant can monitor case milestones.',
  },
  {
    step: '02',
    title: 'Forward to Transportation Department',
    detail:
      'Routes the intake report directly to the authorized Transportation Department or designated university authority.',
  },
  {
    step: '03',
    title: 'Authorized Personnel Review',
    detail:
      'Designated transport officers evaluate priority level, GPS telemetry logs, driver assignment records, and safety implications.',
  },
  {
    step: '04',
    title: 'Record Findings & Follow-Up Actions',
    detail:
      'Documents verified route data, driver or staff explanations, GPS maintenance checks, and corrective measures objectively.',
  },
  {
    step: '05',
    title: 'Update Complaint Status',
    detail:
      'Advances the official status transparently from Under Initial Review through Resolved or Closed.',
  },
  {
    step: '06',
    title: 'Notify Student When Appropriate',
    detail:
      'Delivers status updates or confidential follow-up responses via the student’s chosen contact preference.',
  },
] as const;

export interface TransportScenarioPreset {
  id: string;
  label: string;
  title: string;
  summary: string;
  route: string;
  busNumber: string;
  stopLocation: string;
  category: TransportUnifiedCategory;
  priority: TransportPriorityLevel;
  sampleDescription: string;
  repeatedGpsFailure?: boolean;
  driverChangeDate?: string;
  contactAttempts?: string;
}

export const TRANSPORT_SCENARIOS: TransportScenarioPreset[] = [
  {
    id: 'scenario-1',
    label: 'Scenario 1',
    title: 'Excessive Speed',
    summary:
      'A student reports that a university bus driver was driving at an excessively high speed, creating an unsafe environment for passengers.',
    route: 'Route 01 · Uttara – Campus Corridor',
    busNumber: 'Bus Unit 04',
    stopLocation: 'Airport Road Express Segment',
    category: '1. Reckless or Unsafe Driving',
    priority: 'High Priority',
    sampleDescription:
      'Illustrative scenario: During the morning commute, the shuttle appeared to travel noticeably above safe urban road speed along the express stretch, causing passenger discomfort.',
  },
  {
    id: 'scenario-2',
    label: 'Scenario 2',
    title: 'Dangerous Overtaking',
    summary:
      'A student reports repeated or dangerous overtaking maneuvers by a university bus driver.',
    route: 'Route 02 · Mirpur – Campus Corridor',
    busNumber: 'Bus Unit 07',
    stopLocation: 'Rokeya Sarani Intersection',
    category: '2. Dangerous Overtaking and Sudden Braking',
    priority: 'High Priority',
    sampleDescription:
      'Illustrative scenario: Multiple abrupt lane changes and close-clearance overtaking maneuvers occurred near the intersection during heavy morning traffic.',
  },
  {
    id: 'scenario-3',
    label: 'Scenario 3',
    title: 'Missed Pickup Point',
    summary:
      'A bus driver passes a designated pickup location without stopping to collect waiting students.',
    route: 'Route 03 · Dhanmondi – Campus Corridor',
    busNumber: 'Bus Unit 02',
    stopLocation: 'Designated Pickup Point B',
    category: '4. Missed Student Pickup Points',
    priority: 'Medium Priority',
    sampleDescription:
      'Illustrative scenario: Five students were waiting at the designated stop five minutes prior to schedule, but the shuttle drove past without stopping.',
  },
  {
    id: 'scenario-4',
    label: 'Scenario 4',
    title: 'GPS Tracking Failure',
    summary:
      'A student reports that the live GPS tracker showed the bus at an entirely different location and repeatedly stopped updating.',
    route: 'Route 04 · Badda – Campus Corridor',
    busNumber: 'Bus Unit 09',
    stopLocation: 'Link Road Designated Stop',
    category: '7. GPS Tracking and Location Accuracy Problems',
    priority: 'Medium Priority',
    sampleDescription:
      'Illustrative scenario: The bus tracker froze at an earlier junction for 25 minutes while the vehicle had already moved several kilometers along the route.',
    repeatedGpsFailure: true,
  },
  {
    id: 'scenario-5',
    label: 'Scenario 5',
    title: 'Driver Change & Unreachable Contact',
    summary:
      'A student reports an unannounced driver change combined with an unreachable morning contact number when verifying pickup timing.',
    route: 'Route 05 · Motijheel – Campus Corridor',
    busNumber: 'Bus Unit 05',
    stopLocation: 'South Avenue Junction',
    category: '8. Driver Communication and Responsiveness',
    priority: 'Standard Priority',
    sampleDescription:
      'Illustrative scenario: A newly rotated driver was unfamiliar with the South Avenue stop, and students had no backup helpdesk channel when calls went unanswered.',
    driverChangeDate: '2026-11-28',
    contactAttempts: '3',
  },
];

export const TRANSPORT_IMPROVEMENT_MEASURES = [
  'Regular inspection and maintenance of university bus GPS tracking devices',
  'More reliable GPS location updates and accurate real-time tracking information',
  'Periodic technical review of GPS system performance across all bus corridors',
  'Better scheduling, advance planning, and student communication for driver replacements',
  'Proper route orientation and pickup-point briefings for newly assigned drivers',
  'Structured driver safety training and ongoing road-safety awareness sessions',
  'Clear institutional driving standards and periodic performance reviews',
  'An official university-managed communication channel for transportation inquiries',
  'A designated backup contact person or transport helpdesk when drivers are unreachable',
  'Timely notifications regarding delays, route adjustments, and driver replacements',
  'Regular review of moderated student feedback to improve transit reliability',
];

export const TRANSPORT_PRIVACY_SAFEGUARDS = [
  'Treat every complaint as a report requiring verification—never as an established fact or automatic guilt',
  'Protect students’ personal contact information and never require private phone conversation logs',
  'Restrict complaint records, GPS logs, and driver-assignment files exclusively to authorized personnel',
  'Do not publish unverified allegations or publicly rank individual drivers or transportation staff',
  'Give concerned drivers and staff a fair opportunity to explain reported incidents and route context',
  'Maintain structured records of investigation findings, maintenance checks, and follow-up actions',
  'Protect complainants from unauthorized identity disclosure or retaliation for good-faith reporting',
  'Enforce strict role-based access controls for uploaded screenshots, photographs, and video files',
];

export const TRANSPORT_EXPECTED_BENEFITS = [
  'Improve the reliability and real-time accuracy of university bus GPS tracking',
  'Reduce student uncertainty regarding bus locations and estimated arrival times',
  'Improve accountability and continuity in driver assignment and replacement planning',
  'Encourage proper route orientation, vehicle familiarization, and training for new drivers',
  'Promote safer, smoother, and more consistent driving practices across campus corridors',
  'Strengthen communication between commuting students and the Transportation Department',
  'Reduce inconvenience caused when an assigned driver phone is unreachable or switched off',
  'Improve compliance with officially designated pickup points and departure schedules',
  'Help university authorities identify recurring technical, route, or staffing bottlenecks',
  'Build a safer, more transparent, and student-friendly campus transportation service',
];

export const TRANSPORT_ROUTE_OPTIONS = [
  'Route 01 · Uttara – Campus Corridor',
  'Route 02 · Mirpur – Campus Corridor',
  'Route 03 · Dhanmondi – Campus Corridor',
  'Route 04 · Badda – Campus Corridor',
  'Route 05 · Motijheel – Campus Corridor',
] as const;

export const TRANSPORT_BUS_OPTIONS = [
  'Bus Unit 02',
  'Bus Unit 04',
  'Bus Unit 05',
  'Bus Unit 07',
  'Bus Unit 09',
] as const;

export interface TransportAdminRecord {
  referenceId: string;
  busRoute: string;
  vehicleNumber: string;
  driverAssignment: string;
  incidentDate: string;
  incidentTime: string;
  stopLocation: string;
  category: TransportUnifiedCategory;
  detailSummary: string;
  priority: TransportPriorityLevel;
  status: TransportTrackingStatus;
  statusIndex: number;
  repeatedGpsFailure?: boolean;
  driverChangeDate?: string;
  unsuccessfulContactAttempts?: number;
}

export const INITIAL_TRANSPORT_RECORDS: TransportAdminRecord[] = [
  {
    referenceId: 'TRN-2026-301',
    busRoute: 'Route 01 · Uttara – Campus Corridor',
    vehicleNumber: 'Bus Unit 04',
    driverAssignment: 'Assignment Slot R1-A (Illustrative)',
    incidentDate: '2026-11-24',
    incidentTime: '08:15',
    stopLocation: 'Airport Road Express Segment',
    category: '1. Reckless or Unsafe Driving',
    detailSummary: 'Excessive driving speed reported along express segment',
    priority: 'High Priority',
    status: 'Under Investigation',
    statusIndex: 3,
  },
  {
    referenceId: 'TRN-2026-302',
    busRoute: 'Route 02 · Mirpur – Campus Corridor',
    vehicleNumber: 'Bus Unit 07',
    driverAssignment: 'Assignment Slot R2-B (Illustrative)',
    incidentDate: '2026-11-25',
    incidentTime: '08:40',
    stopLocation: 'Rokeya Sarani Intersection',
    category: '2. Dangerous Overtaking and Sudden Braking',
    detailSummary: 'Repeated lane changes and abrupt braking near junction',
    priority: 'High Priority',
    status: 'Assigned to Transportation Department',
    statusIndex: 2,
  },
  {
    referenceId: 'TRN-2026-303',
    busRoute: 'Route 03 · Dhanmondi – Campus Corridor',
    vehicleNumber: 'Bus Unit 02',
    driverAssignment: 'Assignment Slot R3-A (Illustrative)',
    incidentDate: '2026-11-26',
    incidentTime: '07:55',
    stopLocation: 'Designated Pickup Point B',
    category: '4. Missed Student Pickup Points',
    detailSummary: 'Shuttle passed designated pickup point without stopping',
    priority: 'Medium Priority',
    status: 'Action in Progress',
    statusIndex: 4,
  },
  {
    referenceId: 'TRN-2026-304',
    busRoute: 'Route 04 · Badda – Campus Corridor',
    vehicleNumber: 'Bus Unit 09',
    driverAssignment: 'Assignment Slot R4-C (Illustrative)',
    incidentDate: '2026-11-27',
    incidentTime: '08:05',
    stopLocation: 'Link Road Designated Stop',
    category: '7. GPS Tracking and Location Accuracy Problems',
    detailSummary: 'Live GPS pin frozen 3km behind actual shuttle position',
    priority: 'Medium Priority',
    status: 'Under Initial Review',
    statusIndex: 1,
    repeatedGpsFailure: true,
  },
  {
    referenceId: 'TRN-2026-305',
    busRoute: 'Route 01 · Uttara – Campus Corridor',
    vehicleNumber: 'Bus Unit 04',
    driverAssignment: 'Assignment Slot R1-B (Rotated)',
    incidentDate: '2026-11-28',
    incidentTime: '07:45',
    stopLocation: 'Sector 7 Pickup Bay',
    category: '5. Frequent Driver Changes',
    detailSummary: 'Third driver rotation this semester without route notice',
    priority: 'Medium Priority',
    status: 'Assigned to Transportation Department',
    statusIndex: 2,
    driverChangeDate: '2026-11-28',
  },
  {
    referenceId: 'TRN-2026-306',
    busRoute: 'Route 05 · Motijheel – Campus Corridor',
    vehicleNumber: 'Bus Unit 05',
    driverAssignment: 'Assignment Slot R5-A (Illustrative)',
    incidentDate: '2026-11-22',
    incidentTime: '07:35',
    stopLocation: 'South Avenue Junction',
    category: '8. Driver Communication and Responsiveness',
    detailSummary: 'Assigned contact phone switched off; no backup channel',
    priority: 'Standard Priority',
    status: 'Resolved',
    statusIndex: 5,
    unsuccessfulContactAttempts: 3,
  },
  {
    referenceId: 'TRN-2026-307',
    busRoute: 'Route 03 · Dhanmondi – Campus Corridor',
    vehicleNumber: 'Bus Unit 02',
    driverAssignment: 'Assignment Slot R3-B (Rotated)',
    incidentDate: '2026-11-20',
    incidentTime: '08:25',
    stopLocation: 'Science Lab Corridor',
    category: '6. Inexperienced or Unfamiliar Driver Concerns',
    detailSummary: 'Newly assigned driver unfamiliar with morning pickup turns',
    priority: 'Medium Priority',
    status: 'Action in Progress',
    statusIndex: 4,
    driverChangeDate: '2026-11-19',
  },
  {
    referenceId: 'TRN-2026-308',
    busRoute: 'Route 05 · Motijheel – Campus Corridor',
    vehicleNumber: 'Bus Unit 05',
    driverAssignment: 'Assignment Slot R5-A (Illustrative)',
    incidentDate: '2026-11-18',
    incidentTime: '16:10',
    stopLocation: 'Campus Main Transit Gate',
    category: '10. Route Changes and Unexpected Delays',
    detailSummary: 'Afternoon departure rerouted without advance student update',
    priority: 'Standard Priority',
    status: 'Closed',
    statusIndex: 6,
  },
];


