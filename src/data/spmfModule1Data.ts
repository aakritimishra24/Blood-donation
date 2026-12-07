export interface RequirementSpec {
  id: string;
  category: string;
  actor: string;
  statement: string;
  priority: 'Mandatory' | 'High' | 'Medium';
  verificationMethod: string;
  sprintTarget: string;
}

export interface NonFunctionalSpec {
  id: string;
  qualityAttribute: string;
  targetMetric: string;
  specification: string;
}

export interface StakeholderRow {
  stakeholder: string;
  role: string;
  interest: 'High' | 'Medium';
  influence: 'High' | 'Medium';
  expectations: string;
  engagementStrategy: string;
}

export const EXECUTIVE_DELIVERABLES = {
  title: 'BloodConnect – Emergency Blood Donor & Blood Bank Coordination System',
  subject: 'Emergency Healthcare Coordination Platform',
  abstract:
    'BloodConnect is a centralized emergency blood donor and blood bank coordination platform engineered to eliminate fragmentation between hospitals, blood banks, patients, and voluntary blood donors. Traditional emergency blood sourcing relies on uncoordinated phone trees, manual ledgers, and outdated donor lists, introducing critical delays during trauma, obstetric hemorrhage, and oncology interventions. BloodConnect unifies real-time blood component inventory tracking, location-indexed donor discovery, state-tracked emergency requisitions, automated multi-channel alerts, and administrative demand analytics. Critically, the platform enforces clinical safety governance: automated matching surfaces candidate donors and inventory, while final blood group compatibility, cross-matching, and donor medical eligibility remain strictly gated behind verification by qualified medical personnel.',
  introduction:
    'Access to safe, compatible blood components within the golden hour is a foundational requirement of modern emergency medicine. Across regional healthcare networks, blood banks frequently operate isolated inventory spreadsheets while hospitals contact ad-hoc donor groups on messaging apps without knowing whether donors have donated recently, remain geographically nearby, or meet clinical screening criteria. BloodConnect bridges this operational gap through a role-based coordination hub connecting five primary actors: Donors, Patients, Hospitals, Blood Banks, and System Administrators.',
  problemDefinition:
    'Hospitals and patients face acute coordination bottlenecks during medical emergencies due to: (1) disconnected donor registries with stale contact and availability records, (2) lack of real-time visibility into component-level blood bank stock (Whole Blood, Packed RBC, Platelets, Fresh Frozen Plasma) and expiry dates, (3) manual, unverified requisition handoffs lacking audit trails, and (4) absence of centralized demand-supply analytics to forecast regional shortages.',
  objectives: [
    'Build a unified, role-based coordination platform connecting Donors, Patients, Hospitals, Blood Banks, and Administrators.',
    'Implement end-to-end emergency blood request registration, medical officer verification, and deterministic lifecycle tracking.',
    'Enable location- and blood-group-indexed donor discovery with explicit clinical screening gates.',
    'Maintain accurate, expiry-aware blood bank inventory and donation logs with quarantine-to-release controls.',
    'Deliver automated multi-channel emergency notifications (SMS, Email, In-App) upon verified request matching.',
    'Provide administrative dashboards for regional inventory levels, fulfillment turnaround times, and demand trends.',
    'Maintain strict requirements traceability, StarUML architecture models, Scrum delivery tracking, and EVM financial control.',
  ],
  scopeIn: [
    'Role-based authentication and profile management for 5 actors (Donor, Patient, Hospital, Blood Bank, Administrator).',
    'Emergency blood requisition workflow with medical officer verification and 7-state lifecycle tracking.',
    'Donor availability toggling, location/blood-group search, and donation history recording.',
    'Blood bank component inventory ledger, unit reservation, and expiry/quarantine status tracking.',
    'Automated dispatch notifications and administrative inventory/demand analytics reports.',
  ],
  scopeOut: [
    'Automated clinical lab diagnostics (ELISA/NAT serology instruments) and physical barcode printer hardware drivers.',
    'Autonomous medical eligibility approval or cross-match clearance without qualified medical personnel sign-off.',
    'Direct financial payment processing or hospital insurance billing integration.',
  ],
  existingVsProposed: [
    {
      dimension: 'Donor Identification',
      existing: 'Static spreadsheets and informal social media broadcasts with outdated availability.',
      proposed: 'Centralized, opt-in availability registry searchable by city, district, and blood group.',
    },
    {
      dimension: 'Inventory Visibility',
      existing: 'Phone calls to individual blood banks; no component-level or expiry visibility.',
      proposed: 'Real-time Blood Bank inventory ledger separating Whole Blood, PRBC, Platelets, and FFP.',
    },
    {
      dimension: 'Request Tracking',
      existing: 'Paper slips and verbal handoffs without status audit trails.',
      proposed: 'Deterministic 7-state workflow (Pending → Verified → Matched → Accepted → Fulfilled / Rejected / Cancelled).',
    },
    {
      dimension: 'Clinical Safety Gate',
      existing: 'Informal assumptions about compatibility or donor readiness.',
      proposed: 'Explicit mandatory verification gate requiring qualified medical personnel sign-off before release.',
    },
    {
      dimension: 'Analytics & Forecasting',
      existing: 'Post-hoc monthly manual tallies.',
      proposed: 'Live administrative demand, fulfillment rate, and near-expiry unit reporting.',
    },
  ],
};

export const WATERFALL_VS_AGILE = [
  {
    criterion: 'Requirements Volatility',
    waterfall: 'Assumes requirements are frozen upfront before design; costly to revise later.',
    agile: 'Welcomes evolving hospital and blood-bank workflow refinements across sprints.',
  },
  {
    criterion: 'Delivery Cadence',
    waterfall: 'Single big-bang delivery at project end; stakeholders cannot test until Week 15.',
    agile: 'Potentially shippable increment delivered every 2–3 weeks across 5 structured sprints.',
  },
  {
    criterion: 'Risk Discovery',
    waterfall: 'Integration and usability defects surface late during system testing.',
    agile: 'Early validation of critical workflows (Auth, Matching, Inventory) in Sprints 1–4.',
  },
  {
    criterion: 'Stakeholder Feedback',
    waterfall: 'Limited to formal phase sign-off gates.',
    agile: 'Continuous feedback from blood bank officers and clinicians at every Sprint Review.',
  },
  {
    criterion: 'Documentation Discipline',
    waterfall: 'Heavy upfront documentation.',
    agile: 'Balanced Hybrid/Scrum: IEEE 830 SRS & StarUML core baseline upfront, living backlog during sprints.',
  },
];

export const FEASIBILITY_STUDY = [
  {
    dimension: 'Technical Feasibility',
    status: 'Feasible',
    assessment:
      'Built on mature, widely supported web technologies (React, TypeScript, Node.js/Express, PostgreSQL, REST/JSON APIs, SMS/Email gateways). No specialized proprietary hardware is required.',
    evidence: 'Standard cloud deployment, indexed SQL queries (<150ms), and responsive browser access for hospitals and donors.',
  },
  {
    dimension: 'Economic Feasibility',
    status: 'Feasible',
    assessment:
      'Estimated total development budget (BAC) is $48,000 over 16 weeks using open-source frameworks and managed cloud tiers (~$380/month OpEx).',
    evidence: 'Eliminates manual dispatch overhead, reduces expired blood wastage via FEFO alerts, and avoids proprietary licensing fees.',
  },
  {
    dimension: 'Operational Feasibility',
    status: 'Feasible',
    assessment:
      'Aligns directly with existing hospital duty medical officer workflows and blood bank component stock ledgers without replacing laboratory analyzers.',
    evidence: 'Role-tailored views reduce training time to under 2 hours per hospital/blood bank coordinator.',
  },
  {
    dimension: 'Legal & Medical Governance',
    status: 'Feasible with Guardrails',
    assessment:
      'Complies with data privacy principles (masked donor contact details until verified acceptance) and healthcare safety rules.',
    evidence: 'System explicitly prohibits automated medical clearance; compatibility and donor screening require qualified medical personnel verification.',
  },
  {
    dimension: 'Schedule Feasibility',
    status: 'Feasible',
    assessment:
      'A 16-week academic & engineering schedule structured into 1 week of inception/SRS, 12 weeks across 5 Scrum sprints, and 3 weeks of integration/UAT/hardening fits comfortably.',
    evidence: 'Critical path analysis confirms 1.5 weeks of schedule buffer before final deployment.',
  },
];

export const STAKEHOLDERS: StakeholderRow[] = [
  {
    stakeholder: 'Voluntary Blood Donors',
    role: 'Primary Actor',
    interest: 'High',
    influence: 'Medium',
    expectations: 'Simple availability toggles, privacy of phone/address until consent, accurate donation history.',
    engagementStrategy: 'Usability testing in Sprint 2; opt-in notification preferences.',
  },
  {
    stakeholder: 'Patients & Attendants',
    role: 'Primary Actor',
    interest: 'High',
    influence: 'Medium',
    expectations: 'Transparent real-time request status tracking without opaque phone waiting.',
    engagementStrategy: 'Clear status timeline and SMS updates upon hospital verification.',
  },
  {
    stakeholder: 'Hospital Duty Medical Officers & Coordinators',
    role: 'Primary Actor & Clinical Verifier',
    interest: 'High',
    influence: 'High',
    expectations: 'Fast requisition entry, clinical verification controls, reliable blood bank unit reservation.',
    engagementStrategy: 'Co-design emergency request form and Sprint 3 Sprint Review validation.',
  },
  {
    stakeholder: 'Blood Bank Managers & Technicians',
    role: 'Primary Actor',
    interest: 'High',
    influence: 'High',
    expectations: 'Accurate component inventory (PRBC/Platelets/FFP), quarantine gates, expiry alerts.',
    engagementStrategy: 'Dedicated Sprint 4 validation and FEFO (First-Expired-First-Out) stock workflow.',
  },
  {
    stakeholder: 'System Administrators & Health Authorities',
    role: 'Governance Actor',
    interest: 'Medium',
    influence: 'High',
    expectations: 'Audit logs, role-based access enforcement, demand/supply analytics reports.',
    engagementStrategy: 'Sprint 5 analytics review and monthly governance reporting.',
  },
];

export const FUNCTIONAL_REQUIREMENTS: RequirementSpec[] = [
  {
    id: 'FR-01',
    category: 'Authentication & RBAC',
    actor: 'All Actors',
    statement: 'The system shall authenticate users via unique credentials and enforce Role-Based Access Control (Donor, Patient, Hospital, Blood Bank, Administrator).',
    priority: 'Mandatory',
    verificationMethod: 'Unit & Security Test (TC-01)',
    sprintTarget: 'Sprint 1',
  },
  {
    id: 'FR-02',
    category: 'User Governance',
    actor: 'Administrator',
    statement: 'The Administrator shall approve, suspend, or audit Hospital and Blood Bank institutional accounts before granting operational privileges.',
    priority: 'Mandatory',
    verificationMethod: 'Integration Test (TC-02)',
    sprintTarget: 'Sprint 1',
  },
  {
    id: 'FR-03',
    category: 'Donor Profile & Availability',
    actor: 'Donor',
    statement: 'The Donor shall register demographic/location details, record blood group, and toggle availability status.',
    priority: 'Mandatory',
    verificationMethod: 'System Test (TC-03)',
    sprintTarget: 'Sprint 2',
  },
  {
    id: 'FR-04',
    category: 'Donor Discovery',
    actor: 'Hospital / Blood Bank',
    statement: 'The system shall filter registered donors by blood group, city/district, and active availability while masking sensitive contact details prior to acceptance.',
    priority: 'Mandatory',
    verificationMethod: 'Integration Test (TC-04)',
    sprintTarget: 'Sprint 2',
  },
  {
    id: 'FR-05',
    category: 'Emergency Request Submission',
    actor: 'Patient / Hospital',
    statement: 'The system shall allow Patients and Hospitals to submit blood requests specifying blood group, component type, units required, hospital location, and urgency level.',
    priority: 'Mandatory',
    verificationMethod: 'System Test (TC-05)',
    sprintTarget: 'Sprint 3',
  },
  {
    id: 'FR-06',
    category: 'Clinical Verification Gate',
    actor: 'Hospital / Medical Officer',
    statement: 'Every request shall enter the Pending state and transition to Verified only after confirmation by qualified hospital or blood bank medical personnel.',
    priority: 'Mandatory',
    verificationMethod: 'System Test (TC-06)',
    sprintTarget: 'Sprint 3',
  },
  {
    id: 'FR-07',
    category: 'Inventory & Donor Matching',
    actor: 'BloodConnect System / Hospital',
    statement: 'Upon clinical verification, the system shall check matching screened blood bank inventory first and identify candidate donors in the target locality.',
    priority: 'Mandatory',
    verificationMethod: 'Integration Test (TC-07)',
    sprintTarget: 'Sprint 3',
  },
  {
    id: 'FR-08',
    category: 'Donor Response Handling',
    actor: 'Donor',
    statement: 'A matched Donor shall be able to Accept or Decline an emergency donation request, updating the request state to Accepted or triggering re-matching.',
    priority: 'Mandatory',
    verificationMethod: 'System Test (TC-08)',
    sprintTarget: 'Sprint 3',
  },
  {
    id: 'FR-09',
    category: 'Request Lifecycle Control',
    actor: 'Hospital / Patient / Blood Bank',
    statement: 'The system shall track all state transitions across Pending, Verified, Matched, Accepted, Fulfilled, Rejected, and Cancelled with immutable timestamps.',
    priority: 'Mandatory',
    verificationMethod: 'State Transition Test (TC-09)',
    sprintTarget: 'Sprint 3',
  },
  {
    id: 'FR-10',
    category: 'Inventory Management',
    actor: 'Blood Bank',
    statement: 'The Blood Bank shall add, update, reserve, release, and retire blood component units (Whole Blood, PRBC, Platelets, FFP) with expiry dates and screening statuses.',
    priority: 'Mandatory',
    verificationMethod: 'System Test (TC-10)',
    sprintTarget: 'Sprint 4',
  },
  {
    id: 'FR-11',
    category: 'Donation Record Logging',
    actor: 'Blood Bank',
    statement: 'The Blood Bank shall log completed donations linked to a donor profile and medical clearance record, updating donation count and last donation date.',
    priority: 'High',
    verificationMethod: 'Integration Test (TC-11)',
    sprintTarget: 'Sprint 4',
  },
  {
    id: 'FR-12',
    category: 'Automated Notifications',
    actor: 'Notification Service',
    statement: 'The system shall dispatch SMS, Email, and In-App notifications to matched donors, blood banks, and requesting hospitals when state transitions occur.',
    priority: 'High',
    verificationMethod: 'Integration Test (TC-12)',
    sprintTarget: 'Sprint 5',
  },
  {
    id: 'FR-13',
    category: 'Analytics & Reporting',
    actor: 'Administrator',
    statement: 'The Administrator shall generate inventory stock distribution, regional demand vs. fulfillment, and near-expiry unit reports.',
    priority: 'High',
    verificationMethod: 'System Test (TC-13)',
    sprintTarget: 'Sprint 5',
  },
];

export const NON_FUNCTIONAL_REQUIREMENTS: NonFunctionalSpec[] = [
  {
    id: 'NFR-01',
    qualityAttribute: 'Performance & Latency',
    targetMetric: 'p95 API response <= 300 ms; Donor/Inventory search <= 500 ms',
    specification: 'Indexed queries on (blood_group, city, availability) ensure sub-second emergency matching under 500 concurrent requests.',
  },
  {
    id: 'NFR-02',
    qualityAttribute: 'Availability & Reliability',
    targetMetric: '99.9% uptime (< 8.76 hours/year unplanned downtime)',
    specification: 'Stateless application servers behind a health-checked load balancer with automated PostgreSQL daily snapshots.',
  },
  {
    id: 'NFR-03',
    qualityAttribute: 'Security & Privacy',
    targetMetric: 'TLS 1.3 in transit, AES-256 at rest, RBAC enforced on 100% of endpoints',
    specification: 'Donor phone numbers remain masked until explicit request acceptance; passwords hashed with bcrypt/Argon2.',
  },
  {
    id: 'NFR-04',
    qualityAttribute: 'Clinical Safety & Auditability',
    targetMetric: '100% of request approvals & inventory releases logged with verifier ID',
    specification: 'No automated medical compatibility override; qualified medical officer verification required before cross-match or issuance.',
  },
  {
    id: 'NFR-05',
    qualityAttribute: 'Usability & Accessibility',
    targetMetric: 'WCAG 2.1 AA contrast (>= 4.5:1); <= 3 clicks to raise emergency request',
    specification: 'Responsive layout operable on desktop hospital consoles and mobile donor browsers.',
  },
  {
    id: 'NFR-06',
    qualityAttribute: 'Maintainability & Modularity',
    targetMetric: 'TypeScript strict mode, >= 80% unit test coverage on core services',
    specification: 'Modular service boundaries separating Auth, Request Lifecycle, Inventory, Notification, and Analytics.',
  },
];
