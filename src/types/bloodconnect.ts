export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type RequestStatus =
  | 'Pending'
  | 'Verified'
  | 'Matched'
  | 'Accepted'
  | 'Fulfilled'
  | 'Rejected'
  | 'Cancelled';

export type UrgencyLevel = 'Critical' | 'High' | 'Standard';

export type SystemActor = 'Donor' | 'Patient' | 'Hospital' | 'Blood Bank' | 'Administrator';

export interface DonorRecord {
  id: string;
  fullName: string;
  bloodGroup: BloodGroup;
  city: string;
  district: string;
  phoneMasked: string;
  available: boolean;
  lastDonationDate: string;
  totalDonations: number;
  clinicalClearanceStatus: 'Verified by Medical Officer' | 'Pending Clinical Screening';
}

export interface BloodInventoryItem {
  id: string;
  bloodBankName: string;
  city: string;
  bloodGroup: BloodGroup;
  component: 'Whole Blood' | 'Packed RBC' | 'Platelets' | 'Fresh Frozen Plasma';
  unitsAvailable: number;
  unitsReserved: number;
  expiryDate: string;
  screeningStatus: 'Screened & Released' | 'Quarantine / Testing';
}

export interface BloodRequest {
  id: string;
  patientRef: string;
  hospitalName: string;
  city: string;
  bloodGroup: BloodGroup;
  component: 'Whole Blood' | 'Packed RBC' | 'Platelets' | 'Fresh Frozen Plasma';
  unitsRequired: number;
  urgency: UrgencyLevel;
  status: RequestStatus;
  createdAt: string;
  verifiedByMedicalOfficer: boolean;
  matchedDonorId?: string;
  matchedBankId?: string;
  notes: string;
}

export interface NotificationEntry {
  id: string;
  timestamp: string;
  channel: 'SMS' | 'Email' | 'In-App Push';
  recipientRole: SystemActor;
  recipientLabel: string;
  requestId: string;
  message: string;
}

export interface TestCase {
  id: string;
  module: string;
  title: string;
  testType: 'Unit' | 'Integration' | 'System' | 'Security';
  precondition: string;
  steps: string;
  expectedResult: string;
  actualResult: string;
  status: 'Pass' | 'Fail' | 'Blocked';
}

export interface UserStory {
  id: string;
  sprint: number;
  actor: SystemActor;
  title: string;
  story: string;
  storyPoints: number;
  priority: 'Must Have' | 'Should Have' | 'Could Have';
  status: 'Done' | 'In Progress' | 'To Do';
  acceptanceCriteria: string[];
}

export interface RiskItem {
  id: string;
  title: string;
  category: 'Technical' | 'Clinical & Compliance' | 'Schedule' | 'Operational' | 'Financial';
  probability: number; // 1-5
  impact: number; // 1-5
  mitigation: string;
  contingency: string;
  owner: string;
}

export interface GanttTask {
  id: string;
  wbsCode: string;
  name: string;
  phase: string;
  startWeek: number;
  durationWeeks: number;
  dependency: string;
  assignee: string;
  critical: boolean;
  progress: number;
}
