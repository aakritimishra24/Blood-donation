import { GanttTask, RiskItem, UserStory } from '../types/bloodconnect';

export const WBS_STRUCTURE = [
  {
    code: '1.0',
    title: 'Project Initiation & Requirements Engineering',
    owner: 'Project Manager & System Analyst',
    budgetUsd: 4800,
    children: [
      { code: '1.1', title: 'Problem Definition, Stakeholder & Feasibility Analysis', hours: 32 },
      { code: '1.2', title: 'IEEE 830 SRS Drafting & Requirement Validation', hours: 48 },
    ],
  },
  {
    code: '2.0',
    title: 'System Design & StarUML Modelling',
    owner: 'System Architect & UML Designer',
    budgetUsd: 6200,
    children: [
      { code: '2.1', title: 'StarUML Structural & Behavioral Diagrams (7 Diagrams)', hours: 56 },
      { code: '2.2', title: '3-Tier Architecture, DB Schema & UI Wireframes', hours: 48 },
    ],
  },
  {
    code: '3.0',
    title: 'Core Platform Development (Sprints 1–3)',
    owner: 'Full-Stack Engineering Team',
    budgetUsd: 14800,
    children: [
      { code: '3.1', title: 'Sprint 1: Authentication, RBAC & User Management', hours: 72 },
      { code: '3.2', title: 'Sprint 2: Donor Registration, Geo-Search & Availability', hours: 80 },
      { code: '3.3', title: 'Sprint 3: Emergency Request Lifecycle & Clinical Verification Gate', hours: 96 },
    ],
  },
  {
    code: '4.0',
    title: 'Inventory, Notifications & Analytics (Sprints 4–5)',
    owner: 'Backend & Frontend Engineers',
    budgetUsd: 11200,
    children: [
      { code: '4.1', title: 'Sprint 4: Blood Bank Component Inventory & Donation Records', hours: 88 },
      { code: '4.2', title: 'Sprint 5: Automated SMS/Email Notifications & Admin Analytics', hours: 88 },
    ],
  },
  {
    code: '5.0',
    title: 'Quality Assurance, Testing & Security Audit',
    owner: 'QA Lead & Security Reviewer',
    budgetUsd: 6800,
    children: [
      { code: '5.1', title: 'Unit, Integration & State-Machine Automated Test Suite', hours: 64 },
      { code: '5.2', title: 'System Testing, UAT with Hospital Coordinators & Defect Fixes', hours: 56 },
    ],
  },
  {
    code: '6.0',
    title: 'Deployment, Documentation & Project Closure',
    owner: 'DevOps & Project Manager',
    budgetUsd: 4200,
    children: [
      { code: '6.1', title: 'Production Cloud Provisioning, TLS & Monitoring Setup', hours: 40 },
      { code: '6.2', title: 'Operational Documentation, Training Guide & Handover', hours: 32 },
    ],
  },
];

export const GANTT_TASKS: GanttTask[] = [
  { id: 'T1', wbsCode: '1.1', name: 'Inception & Feasibility Study', phase: 'Initiation', startWeek: 1, durationWeeks: 1, dependency: '—', assignee: 'PM / Analyst', critical: true, progress: 100 },
  { id: 'T2', wbsCode: '1.2', name: 'IEEE 830 SRS & Stakeholder Sign-off', phase: 'Initiation', startWeek: 2, durationWeeks: 1.5, dependency: 'T1 (FS)', assignee: 'System Analyst', critical: true, progress: 100 },
  { id: 'T3', wbsCode: '2.1', name: 'StarUML 7-Diagram Suite', phase: 'Design', startWeek: 3, durationWeeks: 2, dependency: 'T2 (SS+1w)', assignee: 'UML Designer', critical: true, progress: 100 },
  { id: 'T4', wbsCode: '2.2', name: 'DB Schema & UI System Architecture', phase: 'Design', startWeek: 3.5, durationWeeks: 1.5, dependency: 'T2 (FS)', assignee: 'Tech Lead', critical: false, progress: 100 },
  { id: 'T5', wbsCode: '3.1', name: 'Sprint 1: Auth & RBAC', phase: 'Agile Build', startWeek: 5, durationWeeks: 2, dependency: 'T3, T4 (FS)', assignee: 'Dev Team', critical: true, progress: 100 },
  { id: 'T6', wbsCode: '3.2', name: 'Sprint 2: Donor Registry & Search', phase: 'Agile Build', startWeek: 7, durationWeeks: 2, dependency: 'T5 (FS)', assignee: 'Dev Team', critical: true, progress: 100 },
  { id: 'T7', wbsCode: '3.3', name: 'Sprint 3: Emergency Request Engine', phase: 'Agile Build', startWeek: 9, durationWeeks: 2, dependency: 'T6 (FS)', assignee: 'Dev Team', critical: true, progress: 85 },
  { id: 'T8', wbsCode: '4.1', name: 'Sprint 4: Blood Bank Inventory', phase: 'Agile Build', startWeek: 11, durationWeeks: 2, dependency: 'T7 (FS)', assignee: 'Dev Team', critical: true, progress: 40 },
  { id: 'T9', wbsCode: '4.2', name: 'Sprint 5: Alerts & Analytics', phase: 'Agile Build', startWeek: 13, durationWeeks: 1.5, dependency: 'T8 (FS)', assignee: 'Dev Team', critical: true, progress: 0 },
  { id: 'T10', wbsCode: '5.1', name: 'System Integration & UAT', phase: 'Testing', startWeek: 13.5, durationWeeks: 1.5, dependency: 'T8 (SS+1w)', assignee: 'QA Lead', critical: false, progress: 0 },
  { id: 'T11', wbsCode: '6.1', name: 'Production Release & Closure', phase: 'Deployment', startWeek: 15, durationWeeks: 1, dependency: 'T9, T10 (FS)', assignee: 'DevOps / PM', critical: true, progress: 0 },
];

export const RACI_TEAM = [
  { deliverable: 'SRS & Feasibility Report', pm: 'A', analyst: 'R', architect: 'C', dev: 'I', qa: 'C' },
  { deliverable: 'StarUML Diagrams & DB Schema', pm: 'I', analyst: 'C', architect: 'R/A', dev: 'C', qa: 'I' },
  { deliverable: 'Sprint Backlog & Velocity Tracking', pm: 'R/A', analyst: 'C', architect: 'C', dev: 'C', qa: 'I' },
  { deliverable: 'Core Feature Implementation', pm: 'I', analyst: 'C', architect: 'A', dev: 'R', qa: 'C' },
  { deliverable: 'Test Plan, Execution & Defect Sign-off', pm: 'A', analyst: 'C', architect: 'I', dev: 'C', qa: 'R' },
  { deliverable: 'EVM Budget & Schedule Control', pm: 'R/A', analyst: 'I', architect: 'C', dev: 'I', qa: 'I' },
];

export const RISK_REGISTER: RiskItem[] = [
  {
    id: 'RSK-01',
    title: 'Unauthorized or Unverified Emergency Blood Requests',
    category: 'Clinical & Compliance',
    probability: 3,
    impact: 5,
    mitigation: 'Enforce mandatory Medical Officer verification gate before any request transitions from Pending to Verified.',
    contingency: 'Admin audit alert and immediate suspension of unverified hospital credentials.',
    owner: 'System Architect',
  },
  {
    id: 'RSK-02',
    title: 'Stale Blood Bank Inventory Causing Failed Dispatch',
    category: 'Operational',
    probability: 4,
    impact: 4,
    mitigation: 'Atomic DB reservations on match + automated daily inventory reconciliation prompts to Blood Bank managers.',
    contingency: 'Auto-fallback to matched local Donor alert workflow when bank stock is exhausted.',
    owner: 'Backend Lead',
  },
  {
    id: 'RSK-03',
    title: 'Donor Contact Privacy Breach',
    category: 'Clinical & Compliance',
    probability: 2,
    impact: 5,
    mitigation: 'Mask phone numbers in search APIs; expose full contact only to verified hospital after explicit Donor acceptance.',
    contingency: 'Rotate API keys, revoke compromised session tokens, and execute incident disclosure protocol.',
    owner: 'Security Reviewer',
  },
  {
    id: 'RSK-04',
    title: 'SMS Gateway Latency During Peak Emergency Load',
    category: 'Technical',
    probability: 3,
    impact: 4,
    mitigation: 'Decoupled asynchronous Notification Adapter with multi-channel fallback (SMS + Email + In-App Push).',
    contingency: 'Switch to secondary SMS provider webhook within 5 minutes.',
    owner: 'DevOps Engineer',
  },
  {
    id: 'RSK-05',
    title: 'Scope Creep During Hospital Stakeholder Reviews',
    category: 'Schedule',
    probability: 4,
    impact: 3,
    mitigation: 'Strict Product Backlog prioritization (MoSCoW) and Sprint scope freeze once Sprint Planning concludes.',
    contingency: 'Defer non-critical enhancements (e.g., mobile native app) to Phase 2 backlog.',
    owner: 'Project Manager',
  },
];

export const QUALITY_METRICS = [
  { metric: 'Unit Test Line Coverage', target: '>= 80%', current: '84.2%', status: 'On Target' },
  { metric: 'Defect Density (per KLOC)', target: '<= 1.5', current: '1.12', status: 'On Target' },
  { metric: 'Sprint Defect Removal Efficiency', target: '>= 92%', current: '94.6%', status: 'Exceeds' },
  { metric: 'Mean Time to Resolve Critical Bug', target: '<= 4 hours', current: '2.8 hours', status: 'On Target' },
  { metric: 'PR Peer Review Compliance', target: '100%', current: '100%', status: 'On Target' },
];

export const SCRUM_BACKLOG: UserStory[] = [
  // Sprint 1
  {
    id: 'US-01',
    sprint: 1,
    actor: 'Administrator',
    title: 'Role-Based Authentication & Session Security',
    story: 'As any system user, I want to log in securely with role-specific permissions so that sensitive medical and donor records remain protected.',
    storyPoints: 5,
    priority: 'Must Have',
    status: 'Done',
    acceptanceCriteria: [
      'Users authenticate against hashed credentials with role claims (Donor, Patient, Hospital, Blood Bank, Admin).',
      'Unauthorized API calls return HTTP 403 and are recorded in the audit log.',
    ],
  },
  {
    id: 'US-02',
    sprint: 1,
    actor: 'Administrator',
    title: 'Institutional Account Verification',
    story: 'As an Administrator, I want to verify Hospital and Blood Bank registrations before activation so that only legitimate healthcare facilities issue requisitions.',
    storyPoints: 5,
    priority: 'Must Have',
    status: 'Done',
    acceptanceCriteria: [
      'Pending hospitals/blood banks cannot create verified requests or release units until approved.',
      'Approval action records Admin ID and timestamp.',
    ],
  },
  // Sprint 2
  {
    id: 'US-03',
    sprint: 2,
    actor: 'Donor',
    title: 'Donor Profile & Availability Toggle',
    story: 'As a Donor, I want to maintain my blood group, city, and live availability status so that hospitals only contact me when I am able to donate.',
    storyPoints: 5,
    priority: 'Must Have',
    status: 'Done',
    acceptanceCriteria: [
      'Donor can update city, district, and availability toggle in under 2 clicks.',
      'Last donation date and clinical screening status are displayed as read-only medical records.',
    ],
  },
  {
    id: 'US-04',
    sprint: 2,
    actor: 'Hospital',
    title: 'Location & Blood Group Donor Search',
    story: 'As a Hospital coordinator, I want to search available donors by blood group and city so that I can identify potential backup donors rapidly.',
    storyPoints: 8,
    priority: 'Must Have',
    status: 'Done',
    acceptanceCriteria: [
      'Search returns results within 500ms filtered by blood group, city, and available = true.',
      'Phone numbers remain masked until the donor accepts the emergency request.',
    ],
  },
  // Sprint 3
  {
    id: 'US-05',
    sprint: 3,
    actor: 'Patient',
    title: 'Emergency Blood Request Submission',
    story: 'As a Patient or Hospital, I want to register an emergency blood request with urgency level and required units so that coordinated sourcing begins immediately.',
    storyPoints: 5,
    priority: 'Must Have',
    status: 'Done',
    acceptanceCriteria: [
      'Form captures blood group, component, units, hospital, city, and urgency (Critical/High/Standard).',
      'New requests enter Pending state awaiting medical verification.',
    ],
  },
  {
    id: 'US-06',
    sprint: 3,
    actor: 'Hospital',
    title: 'Clinical Verification & 7-State Lifecycle Tracking',
    story: 'As a Hospital Medical Officer, I want to clinically verify requests and track transitions through Matched, Accepted, Fulfilled, Rejected, or Cancelled.',
    storyPoints: 8,
    priority: 'Must Have',
    status: 'In Progress',
    acceptanceCriteria: [
      'Matching is blocked until verifiedByMedicalOfficer = true.',
      'All state transitions follow the StarUML State Machine rules and disallow invalid jumps.',
    ],
  },
  // Sprint 4
  {
    id: 'US-07',
    sprint: 4,
    actor: 'Blood Bank',
    title: 'Component-Level Blood Inventory Ledger',
    story: 'As a Blood Bank manager, I want to track stock by component (Whole Blood, PRBC, Platelets, FFP), expiry date, and screening status so that safe units are reserved accurately.',
    storyPoints: 8,
    priority: 'Must Have',
    status: 'In Progress',
    acceptanceCriteria: [
      'Only units marked Screened & Released can be reserved for emergency requests.',
      'Units expiring within 7 days are flagged for FEFO prioritization.',
    ],
  },
  {
    id: 'US-08',
    sprint: 4,
    actor: 'Blood Bank',
    title: 'Donation Record Logging',
    story: 'As a Blood Bank technician, I want to record completed donations linked to a donor so that donor history and inventory counts remain synchronized.',
    storyPoints: 5,
    priority: 'Should Have',
    status: 'To Do',
    acceptanceCriteria: [
      'Logging a donation increments donor totalDonations and updates lastDonationDate.',
      'New stock unit enters Quarantine / Testing until lab screening clears.',
    ],
  },
  // Sprint 5
  {
    id: 'US-09',
    sprint: 5,
    actor: 'Donor',
    title: 'Automated Multi-Channel Emergency Notifications',
    story: 'As a Donor or Blood Bank, I want to receive automated alerts when a verified emergency request matches my profile or stock so that response time is minimized.',
    storyPoints: 5,
    priority: 'Must Have',
    status: 'To Do',
    acceptanceCriteria: [
      'Verified matches trigger SMS, Email, and In-App notification logs with request ID.',
      'Failed deliveries retry up to 3 times with exponential backoff.',
    ],
  },
  {
    id: 'US-10',
    sprint: 5,
    actor: 'Administrator',
    title: 'Inventory, Demand & Fulfillment Analytics',
    story: 'As an Administrator, I want to view regional blood stock vs. emergency demand reports so that I can identify critical shortages proactively.',
    storyPoints: 5,
    priority: 'Should Have',
    status: 'To Do',
    acceptanceCriteria: [
      'Displays blood-group breakdown of available units vs. open demand.',
      'Supports CSV/Print export for health authority reviews.',
    ],
  },
];

export const SPRINT_CEREMONIES = [
  {
    sprint: 'Sprint 1 (Weeks 5–6)',
    focus: 'Authentication & User Management',
    pointsPlanned: 10,
    pointsCompleted: 10,
    reviewOutcome: 'RBAC middleware and Admin hospital approval verified by project sponsor.',
    retrospectiveAction: 'Adopted shared TypeScript DTO schemas to prevent frontend/backend field drift.',
  },
  {
    sprint: 'Sprint 2 (Weeks 7–8)',
    focus: 'Donor Registration & Geo-Search',
    pointsPlanned: 13,
    pointsCompleted: 13,
    reviewOutcome: 'Indexed search met <200ms target; contact masking approved in privacy walkthrough.',
    retrospectiveAction: 'Added automated Playwright smoke tests to Definition of Done.',
  },
  {
    sprint: 'Sprint 3 (Weeks 9–10)',
    focus: 'Emergency Blood Request Management',
    pointsPlanned: 13,
    pointsCompleted: 11,
    reviewOutcome: '7-state lifecycle & medical verification gate demonstrated; 2 points of edge-case cancellation tests carried to Sprint 4 buffer.',
    retrospectiveAction: 'Break complex state-machine stories into <= 5 point vertical slices.',
  },
  {
    sprint: 'Sprint 4 (Weeks 11–12)',
    focus: 'Blood Bank Inventory & Donation Records',
    pointsPlanned: 13,
    pointsCompleted: 5,
    reviewOutcome: 'In progress: Component inventory ledger live; donation logging scheduled next.',
    retrospectiveAction: 'Scheduled mid-sprint pairing with QA to accelerate integration tests.',
  },
  {
    sprint: 'Sprint 5 (Weeks 13–14)',
    focus: 'Notifications, Analytics & System Testing',
    pointsPlanned: 10,
    pointsCompleted: 0,
    reviewOutcome: 'Planned upcoming sprint.',
    retrospectiveAction: 'Reserve 20% capacity for full regression and UAT.',
  },
];

export const FINANCIAL_BASELINE = {
  currency: 'USD',
  bac: 48000, // Budget at Completion (Assumed Baseline)
  plannedDurationWeeks: 16,
  checkpointWeek: 10, // Actual Measurement Point: End of Week 10 (End of Sprint 3)
  plannedValueAtW10: 30000, // PV (Assumed planned cumulative value at Week 10)
  earnedValueAtW10: 27600, // EV (Measured completed work value at Week 10)
  actualCostAtW10: 29200, // AC (Actual incurred labor + infra spend through Week 10)
  laborBreakdown: [
    { role: 'Project Manager / Scrum Master', headcount: 1, ratePerHr: 55, plannedHours: 160, assumedCost: 8800, actualToW10: 5600 },
    { role: 'System Analyst & UML Designer', headcount: 1, ratePerHr: 50, plannedHours: 140, assumedCost: 7000, actualToW10: 6800 },
    { role: 'Full-Stack Software Engineers', headcount: 2, ratePerHr: 45, plannedHours: 440, assumedCost: 19800, actualToW10: 11800 },
    { role: 'QA & Security Test Engineer', headcount: 1, ratePerHr: 40, plannedHours: 160, assumedCost: 6400, actualToW10: 2800 },
    { role: 'DevOps & Cloud Specialist', headcount: 1, ratePerHr: 50, plannedHours: 80, assumedCost: 4000, actualToW10: 1200 },
  ],
  infraOpex: [
    { item: 'Cloud App Hosting & Load Balancer (4 months)', type: 'Operational (OpEx)', assumedCost: 720, actualToW10: 450 },
    { item: 'Managed PostgreSQL & Daily Encrypted Backups', type: 'Operational (OpEx)', assumedCost: 580, actualToW10: 360 },
    { item: 'SMS / Email Alert Gateway Credits & TLS Certs', type: 'Operational (OpEx)', assumedCost: 400, actualToW10: 190 },
    { item: 'Contingency Reserve (Allocated in BAC)', type: 'Management Reserve', assumedCost: 300, actualToW10: 0 },
  ],
  weeklySCurve: [
    { week: 2, pv: 4800, ev: 4800, ac: 4700 },
    { week: 4, pv: 11000, ev: 10800, ac: 10900 },
    { week: 6, pv: 17200, ev: 16900, ac: 17400 },
    { week: 8, pv: 23600, ev: 22800, ac: 23900 },
    { week: 10, pv: 30000, ev: 27600, ac: 29200 },
    { week: 12, pv: 36500, ev: null, ac: null },
    { week: 14, pv: 43800, ev: null, ac: null },
    { week: 16, pv: 48000, ev: null, ac: null },
  ],
};
