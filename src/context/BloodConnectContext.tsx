import React, { createContext, useContext, useState } from 'react';
import {
  BloodGroup,
  BloodInventoryItem,
  BloodRequest,
  DonorRecord,
  NotificationEntry,
  RequestStatus,
  SystemActor,
  UrgencyLevel,
} from '../types/bloodconnect';
import {
  INITIAL_DONORS,
  INITIAL_INVENTORY,
  INITIAL_NOTIFICATIONS,
  INITIAL_REQUESTS,
} from '../data/prototypeData';

export interface FacilityAccount {
  id: string;
  name: string;
  type: 'Hospital' | 'Blood Bank';
  city: string;
  licenseNumber: string;
  status: 'Approved' | 'Pending Approval' | 'Suspended';
  submittedAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actor: SystemActor;
  action: string;
  target: string;
}

const INITIAL_FACILITIES: FacilityAccount[] = [
  {
    id: 'FAC-301',
    name: 'St. Martha Medical Centre',
    type: 'Hospital',
    city: 'Bengaluru',
    licenseNumber: 'KA-MED-2026-881',
    status: 'Approved',
    submittedAt: '2026-11-12',
  },
  {
    id: 'FAC-302',
    name: 'Central Red Cross Blood Centre',
    type: 'Blood Bank',
    city: 'Bengaluru',
    licenseNumber: 'KA-BB-2026-104',
    status: 'Approved',
    submittedAt: '2026-11-10',
  },
  {
    id: 'FAC-303',
    name: 'Narayana Trauma Institute',
    type: 'Hospital',
    city: 'Bengaluru',
    licenseNumber: 'KA-MED-2026-942',
    status: 'Pending Approval',
    submittedAt: '2026-12-06',
  },
  {
    id: 'FAC-304',
    name: 'Sahyadri Regional Blood Bank',
    type: 'Blood Bank',
    city: 'Pune',
    licenseNumber: 'MH-BB-2026-319',
    status: 'Approved',
    submittedAt: '2026-11-18',
  },
];

const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: 'AUD-701',
    timestamp: '2026-12-07 00:42',
    actor: 'Hospital',
    action: 'Clinically verified emergency request and cleared for matching',
    target: 'REQ-4091',
  },
  {
    id: 'AUD-702',
    timestamp: '2026-12-07 00:43',
    actor: 'Blood Bank',
    action: 'Reserved 2 units O- Packed RBC pending cross-match',
    target: 'INV-201',
  },
  {
    id: 'AUD-703',
    timestamp: '2026-12-06 19:20',
    actor: 'Hospital',
    action: 'Confirmed cross-match and fulfilled blood requisition',
    target: 'REQ-4088',
  },
];

interface NewRequestInput {
  patientRef: string;
  hospitalName: string;
  city: string;
  bloodGroup: BloodGroup;
  component: BloodInventoryItem['component'];
  unitsRequired: number;
  urgency: UrgencyLevel;
}

interface NewDonorInput {
  fullName: string;
  bloodGroup: BloodGroup;
  city: string;
  district: string;
}

interface DonationLogInput {
  donorId: string;
  bloodBankName: string;
  city: string;
  component: BloodInventoryItem['component'];
  units: number;
}

interface BloodConnectContextValue {
  activeActor: SystemActor;
  setActiveActor: (actor: SystemActor) => void;
  donors: DonorRecord[];
  inventory: BloodInventoryItem[];
  requests: BloodRequest[];
  notifications: NotificationEntry[];
  facilities: FacilityAccount[];
  auditLogs: AuditLogEntry[];
  feedbackBanner: string | null;
  dismissFeedback: () => void;
  createRequest: (input: NewRequestInput) => void;
  transitionRequest: (req: BloodRequest, nextStatus: RequestStatus) => void;
  registerDonor: (input: NewDonorInput) => void;
  toggleDonorAvailability: (donorId: string) => void;
  releaseQuarantineLot: (lotId: string) => void;
  addInventoryUnit: (lotId: string) => void;
  logCompletedDonation: (input: DonationLogInput) => void;
  updateFacilityStatus: (facilityId: string, status: FacilityAccount['status']) => void;
}

const BloodConnectContext = createContext<BloodConnectContextValue | null>(null);

export const BloodConnectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeActor, setActiveActor] = useState<SystemActor>('Hospital');
  const [donors, setDonors] = useState<DonorRecord[]>(INITIAL_DONORS);
  const [inventory, setInventory] = useState<BloodInventoryItem[]>(INITIAL_INVENTORY);
  const [requests, setRequests] = useState<BloodRequest[]>(INITIAL_REQUESTS);
  const [notifications, setNotifications] = useState<NotificationEntry[]>(INITIAL_NOTIFICATIONS);
  const [facilities, setFacilities] = useState<FacilityAccount[]>(INITIAL_FACILITIES);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const appendAudit = (actor: SystemActor, action: string, target: string) => {
    setAuditLogs((prev) => [
      {
        id: `AUD-${704 + prev.length}`,
        timestamp: '2026-12-07 01:25',
        actor,
        action,
        target,
      },
      ...prev,
    ]);
  };

  const appendNotification = (
    channel: NotificationEntry['channel'],
    recipientRole: SystemActor,
    recipientLabel: string,
    requestId: string,
    message: string
  ) => {
    setNotifications((prev) => [
      {
        id: `NTF-${904 + prev.length}`,
        timestamp: '2026-12-07 01:25',
        channel,
        recipientRole,
        recipientLabel,
        requestId,
        message,
      },
      ...prev,
    ]);
  };

  const createRequest = (input: NewRequestInput) => {
    const reqId = `REQ-${4094 + requests.length}`;
    const isHospitalVerified = activeActor === 'Hospital';
    const created: BloodRequest = {
      id: reqId,
      patientRef: input.patientRef.trim(),
      hospitalName: input.hospitalName.trim(),
      city: input.city.trim(),
      bloodGroup: input.bloodGroup,
      component: input.component,
      unitsRequired: Math.max(1, input.unitsRequired),
      urgency: input.urgency,
      status: isHospitalVerified ? 'Verified' : 'Pending',
      createdAt: '2026-12-07 01:25',
      verifiedByMedicalOfficer: isHospitalVerified,
      notes: isHospitalVerified
        ? 'Submitted & clinically verified by Hospital Duty Medical Officer.'
        : 'Submitted by Patient attendant; awaiting medical officer verification.',
    };

    setRequests((prev) => [created, ...prev]);
    appendAudit(activeActor, `Created blood request (${created.status})`, reqId);
    appendNotification(
      'In-App Push',
      'Hospital',
      input.hospitalName.trim(),
      reqId,
      `New ${input.urgency} requisition (${input.unitsRequired}u ${input.bloodGroup} ${input.component}) registered in ${created.status} state.`
    );
    setFeedbackBanner(
      `Request ${reqId} registered in ${created.status} state.${
        created.status === 'Pending'
          ? ' Requires Hospital Medical Officer verification before matching.'
          : ''
      }`
    );
  };

  const transitionRequest = (req: BloodRequest, nextStatus: RequestStatus) => {
    if (nextStatus === 'Matched' && !req.verifiedByMedicalOfficer) {
      setFeedbackBanner(
        `Blocked (${req.id}): Clinical verification by qualified medical personnel is required before matching.`
      );
      return;
    }

    let matchedDonorId = req.matchedDonorId;
    let matchedBankId = req.matchedBankId;

    if (nextStatus === 'Verified') {
      setRequests((prev) =>
        prev.map((item) =>
          item.id === req.id
            ? {
                ...item,
                status: 'Verified',
                verifiedByMedicalOfficer: true,
                notes: 'Clinically verified by Medical Officer; ready for inventory & donor matching.',
              }
            : item
        )
      );
      appendAudit(activeActor, 'Clinically verified requisition', req.id);
      appendNotification(
        'Email',
        'Hospital',
        req.hospitalName,
        req.id,
        `Requisition ${req.id} clinically verified and cleared for matching.`
      );
      setFeedbackBanner(`${req.id} transitioned to Verified.`);
      return;
    }

    if (nextStatus === 'Matched') {
      const bankMatch = inventory.find(
        (u) =>
          u.bloodGroup === req.bloodGroup &&
          u.city.toLowerCase() === req.city.toLowerCase() &&
          u.screeningStatus === 'Screened & Released' &&
          u.unitsAvailable >= req.unitsRequired
      );
      const donorMatch = donors.find(
        (d) =>
          d.bloodGroup === req.bloodGroup &&
          d.city.toLowerCase() === req.city.toLowerCase() &&
          d.available
      );

      if (!bankMatch && !donorMatch) {
        setFeedbackBanner(
          `No local screened inventory or available ${req.bloodGroup} donor found in ${req.city}. Escalate regionally.`
        );
        return;
      }

      matchedBankId = bankMatch?.id;
      matchedDonorId = donorMatch?.id;

      if (bankMatch) {
        setInventory((prev) =>
          prev.map((u) =>
            u.id === bankMatch.id
              ? {
                  ...u,
                  unitsAvailable: Math.max(0, u.unitsAvailable - req.unitsRequired),
                  unitsReserved: u.unitsReserved + req.unitsRequired,
                }
              : u
          )
        );
        appendNotification(
          'In-App Push',
          'Blood Bank',
          bankMatch.bloodBankName,
          req.id,
          `Reserved ${req.unitsRequired}u ${req.bloodGroup} ${bankMatch.component} for ${req.id}.`
        );
      }

      if (donorMatch) {
        appendNotification(
          'SMS',
          'Donor',
          `${donorMatch.fullName} (${donorMatch.id})`,
          req.id,
          `Urgent ${req.bloodGroup} emergency alert from ${req.hospitalName}, ${req.city}.`
        );
      }
    }

    if (nextStatus === 'Fulfilled' && req.matchedBankId) {
      setInventory((prev) =>
        prev.map((u) =>
          u.id === req.matchedBankId
            ? { ...u, unitsReserved: Math.max(0, u.unitsReserved - req.unitsRequired) }
            : u
        )
      );
    }

    if ((nextStatus === 'Cancelled' || nextStatus === 'Rejected') && req.matchedBankId) {
      setInventory((prev) =>
        prev.map((u) =>
          u.id === req.matchedBankId
            ? {
                ...u,
                unitsAvailable: u.unitsAvailable + req.unitsRequired,
                unitsReserved: Math.max(0, u.unitsReserved - req.unitsRequired),
              }
            : u
        )
      );
    }

    setRequests((prev) =>
      prev.map((item) =>
        item.id === req.id
          ? {
              ...item,
              status: nextStatus,
              matchedDonorId,
              matchedBankId,
            }
          : item
      )
    );
    appendAudit(activeActor, `Transitioned request to ${nextStatus}`, req.id);
    setFeedbackBanner(`${req.id} transitioned to ${nextStatus}.`);
  };

  const registerDonor = (input: NewDonorInput) => {
    const newDonor: DonorRecord = {
      id: `DNR-${108 + donors.length}`,
      fullName: input.fullName.trim(),
      bloodGroup: input.bloodGroup,
      city: input.city.trim(),
      district: input.district.trim() || 'Central',
      phoneMasked: '+91 98*** **301',
      available: true,
      lastDonationDate: 'Never',
      totalDonations: 0,
      clinicalClearanceStatus: 'Pending Clinical Screening',
    };
    setDonors((prev) => [newDonor, ...prev]);
    appendAudit(activeActor, `Registered donor (${newDonor.bloodGroup})`, newDonor.id);
    setFeedbackBanner(
      `Donor ${newDonor.fullName} (${newDonor.id}) registered as Pending Clinical Screening.`
    );
  };

  const toggleDonorAvailability = (donorId: string) => {
    setDonors((prev) =>
      prev.map((d) => (d.id === donorId ? { ...d, available: !d.available } : d))
    );
    appendAudit(activeActor, 'Toggled donor availability status', donorId);
  };

  const releaseQuarantineLot = (lotId: string) => {
    setInventory((prev) =>
      prev.map((u) =>
        u.id === lotId ? { ...u, screeningStatus: 'Screened & Released' } : u
      )
    );
    appendAudit(activeActor, 'Cleared serology screening and released lot', lotId);
    setFeedbackBanner(`Blood lot ${lotId} cleared screening and is now reservable.`);
  };

  const addInventoryUnit = (lotId: string) => {
    setInventory((prev) =>
      prev.map((u) => (u.id === lotId ? { ...u, unitsAvailable: u.unitsAvailable + 1 } : u))
    );
    appendAudit(activeActor, 'Logged +1 screened blood unit', lotId);
  };

  const logCompletedDonation = (input: DonationLogInput) => {
    const donor = donors.find((d) => d.id === input.donorId);
    if (!donor) return;

    const lotId = `INV-${207 + inventory.length}`;
    const newLot: BloodInventoryItem = {
      id: lotId,
      bloodBankName: input.bloodBankName,
      city: input.city,
      bloodGroup: donor.bloodGroup,
      component: input.component,
      unitsAvailable: Math.max(1, input.units),
      unitsReserved: 0,
      expiryDate: '2027-01-18',
      screeningStatus: 'Quarantine / Testing',
    };

    setInventory((prev) => [newLot, ...prev]);
    setDonors((prev) =>
      prev.map((d) =>
        d.id === donor.id
          ? {
              ...d,
              totalDonations: d.totalDonations + 1,
              lastDonationDate: '2026-12-07',
              clinicalClearanceStatus: 'Verified by Medical Officer',
            }
          : d
      )
    );
    appendAudit(
      'Blood Bank',
      `Logged donation from ${donor.fullName} (+${input.units}u ${donor.bloodGroup} ${input.component} to Quarantine)`,
      lotId
    );
    setFeedbackBanner(
      `Donation logged for ${donor.fullName}. Lot ${lotId} added in Quarantine / Testing until lab screening clears.`
    );
  };

  const updateFacilityStatus = (facilityId: string, status: FacilityAccount['status']) => {
    setFacilities((prev) =>
      prev.map((f) => (f.id === facilityId ? { ...f, status } : f))
    );
    appendAudit('Administrator', `Updated facility status to ${status}`, facilityId);
    setFeedbackBanner(`Facility ${facilityId} status updated to ${status}.`);
  };

  return (
    <BloodConnectContext.Provider
      value={{
        activeActor,
        setActiveActor,
        donors,
        inventory,
        requests,
        notifications,
        facilities,
        auditLogs,
        feedbackBanner,
        dismissFeedback: () => setFeedbackBanner(null),
        createRequest,
        transitionRequest,
        registerDonor,
        toggleDonorAvailability,
        releaseQuarantineLot,
        addInventoryUnit,
        logCompletedDonation,
        updateFacilityStatus,
      }}
    >
      {children}
    </BloodConnectContext.Provider>
  );
};

export const useBloodConnect = (): BloodConnectContextValue => {
  const ctx = useContext(BloodConnectContext);
  if (!ctx) throw new Error('useBloodConnect must be used within BloodConnectProvider');
  return ctx;
};
