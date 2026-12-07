import React, { useMemo, useState } from 'react';
import { Plus, Search, ShieldCheck, X } from 'lucide-react';
import {
  BloodGroup,
  BloodInventoryItem,
  RequestStatus,
  SystemActor,
  UrgencyLevel,
} from '../types/bloodconnect';
import { useBloodConnect } from '../context/BloodConnectContext';

const BLOOD_GROUPS: BloodGroup[] = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
const COMPONENTS: BloodInventoryItem['component'][] = [
  'Whole Blood',
  'Packed RBC',
  'Platelets',
  'Fresh Frozen Plasma',
];

const STATUS_TEXT_CLASS: Record<RequestStatus, string> = {
  Pending: 'text-amber-700',
  Verified: 'text-blue-700',
  Matched: 'text-violet-700',
  Accepted: 'text-emerald-700',
  Fulfilled: 'text-emerald-800',
  Rejected: 'text-red-700',
  Cancelled: 'text-slate-500',
};

const LIFECYCLE_STEPS: RequestStatus[] = ['Pending', 'Verified', 'Matched', 'Accepted', 'Fulfilled'];

export const DashboardDispatchView: React.FC = () => {
  const {
    activeActor,
    setActiveActor,
    donors,
    inventory,
    requests,
    notifications,
    feedbackBanner,
    dismissFeedback,
    createRequest,
    transitionRequest,
  } = useBloodConnect();

  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<'All' | BloodGroup>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | RequestStatus>('All');
  const [showNewRequestForm, setShowNewRequestForm] = useState(false);

  const [newPatientRef, setNewPatientRef] = useState('');
  const [newHospital, setNewHospital] = useState('St. Martha Medical Centre');
  const [newCity, setNewCity] = useState('Bengaluru');
  const [newBloodGroup, setNewBloodGroup] = useState<BloodGroup>('O-');
  const [newComponent, setNewComponent] = useState<BloodInventoryItem['component']>('Packed RBC');
  const [newUnits, setNewUnits] = useState(2);
  const [newUrgency, setNewUrgency] = useState<UrgencyLevel>('Critical');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientRef.trim() || !newHospital.trim() || !newCity.trim()) return;
    createRequest({
      patientRef: newPatientRef,
      hospitalName: newHospital,
      city: newCity,
      bloodGroup: newBloodGroup,
      component: newComponent,
      unitsRequired: newUnits,
      urgency: newUrgency,
    });
    setNewPatientRef('');
    setShowNewRequestForm(false);
  };

  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchesGroup = groupFilter === 'All' || r.bloodGroup === groupFilter;
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const matchesQuery =
        !searchQuery.trim() ||
        r.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.hospitalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.city.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGroup && matchesStatus && matchesQuery;
    });
  }, [requests, groupFilter, statusFilter, searchQuery]);

  // Supply vs Demand aggregation across 8 blood groups
  const supplyDemandByGroup = useMemo(() => {
    return BLOOD_GROUPS.map((bg) => {
      const supply = inventory
        .filter((u) => u.bloodGroup === bg && u.screeningStatus === 'Screened & Released')
        .reduce((sum, u) => sum + u.unitsAvailable, 0);
      const demand = requests
        .filter(
          (r) =>
            r.bloodGroup === bg &&
            !['Fulfilled', 'Rejected', 'Cancelled'].includes(r.status)
        )
        .reduce((sum, r) => sum + r.unitsRequired, 0);
      return { bloodGroup: bg, supply, demand };
    });
  }, [inventory, requests]);

  const maxBarUnits = Math.max(
    10,
    ...supplyDemandByGroup.map((g) => Math.max(g.supply, g.demand))
  );

  const totalUnitsAvailable = inventory
    .filter((u) => u.screeningStatus === 'Screened & Released')
    .reduce((sum, u) => sum + u.unitsAvailable, 0);
  const openRequestsCount = requests.filter(
    (r) => !['Fulfilled', 'Rejected', 'Cancelled'].includes(r.status)
  ).length;
  const availableDonorsCount = donors.filter((d) => d.available).length;

  return (
    <div className="space-y-6">
      {/* Actor Switcher & Safety Gate Banner */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              Emergency Coordination &amp; Demand Dispatch
            </p>
            <h1 className="text-xl font-semibold text-slate-900 mt-1">
              BloodConnect Operations Command
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 mr-1">Active Role:</span>
            <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {(['Hospital', 'Blood Bank', 'Donor', 'Patient', 'Administrator'] as SystemActor[]).map(
                (actor) => (
                  <button
                    key={actor}
                    type="button"
                    onClick={() => setActiveActor(actor)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                      activeActor === actor
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {actor}
                  </button>
                )
              )}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 bg-slate-50 border border-slate-200 rounded-md px-3.5 py-2.5 text-xs text-slate-700">
          <ShieldCheck className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
          <p>
            <strong className="font-semibold text-slate-900">Clinical Safety Governance:</strong> BloodConnect coordinates donor discovery, component inventory tracking, and automated alerts. Blood group compatibility, cross-matching, and donor medical eligibility must always be verified by qualified medical personnel before unit release.
          </p>
        </div>
      </div>

      {/* 4-Column KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500">Active Emergency Requests</p>
          <p className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{openRequestsCount}</p>
          <p className="text-xs text-slate-500 mt-1">Across 7 deterministic states</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500">Screened Units Available</p>
          <p className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{totalUnitsAvailable}</p>
          <p className="text-xs text-slate-500 mt-1">Across {inventory.length} component lots</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500">Available Local Donors</p>
          <p className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{availableDonorsCount}</p>
          <p className="text-xs text-slate-500 mt-1">Out of {donors.length} registered donors</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4">
          <p className="text-xs text-slate-500">Dispatched Alerts</p>
          <p className="text-2xl font-semibold text-slate-900 tabular-nums mt-1">{notifications.length}</p>
          <p className="text-xs text-slate-500 mt-1">SMS · Email · In-App Push</p>
        </div>
      </div>

      {feedbackBanner && (
        <div className="flex items-center justify-between gap-3 bg-slate-900 text-white px-4 py-3 rounded-lg text-xs">
          <span>{feedbackBanner}</span>
          <button
            type="button"
            onClick={dismissFeedback}
            className="text-slate-300 hover:text-white shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Supply vs Demand Analytics Strip */}
      <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Regional Blood Group Supply vs. Open Emergency Demand
            </h2>
            <p className="text-xs text-slate-500">
              Live inventory availability (Screened &amp; Released) compared against unfulfilled requests.
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span className="w-2.5 h-2.5 rounded-xs bg-slate-800 inline-block" /> Screened Supply
            </span>
            <span className="inline-flex items-center gap-1.5 text-red-700">
              <span className="w-2.5 h-2.5 rounded-xs bg-red-600 inline-block" /> Active Demand
            </span>
          </div>
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 pt-2">
          {supplyDemandByGroup.map((g) => (
            <div key={g.bloodGroup} className="border border-slate-100 rounded-md p-2.5 bg-slate-50/50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-900">{g.bloodGroup}</span>
                <span className="font-mono tabular-nums text-[11px] text-slate-500">
                  {g.supply}/{g.demand}
                </span>
              </div>
              <div className="h-14 flex items-end gap-1.5">
                <div
                  className="flex-1 bg-slate-800 rounded-t-xs transition-all"
                  style={{ height: `${Math.max(4, (g.supply / maxBarUnits) * 100)}%` }}
                  title={`Supply: ${g.supply} units`}
                />
                <div
                  className="flex-1 bg-red-600 rounded-t-xs transition-all"
                  style={{ height: `${Math.max(4, (g.demand / maxBarUnits) * 100)}%` }}
                  title={`Demand: ${g.demand} units`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters + Create Button */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search request ID, hospital, city..."
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-red-600/20 focus:border-red-600"
            />
          </div>
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value as 'All' | BloodGroup)}
            className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700"
            aria-label="Filter by blood group"
          >
            <option value="All">All Groups</option>
            {BLOOD_GROUPS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | RequestStatus)}
            className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700"
            aria-label="Filter by request state"
          >
            <option value="All">All States</option>
            {(['Pending', 'Verified', 'Matched', 'Accepted', 'Fulfilled', 'Rejected', 'Cancelled'] as RequestStatus[]).map(
              (st) => (
                <option key={st} value={st}>{st}</option>
              )
            )}
          </select>
        </div>

        <button
          type="button"
          onClick={() => setShowNewRequestForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          New Emergency Request
        </button>
      </div>

      {/* Create Request Drawer */}
      {showNewRequestForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-lg p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Register Emergency Blood Requisition ({activeActor} Role)
            </h3>
            <button
              type="button"
              onClick={() => setShowNewRequestForm(false)}
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Patient Reference / Ward</label>
              <input
                type="text"
                required
                value={newPatientRef}
                onChange={(e) => setNewPatientRef(e.target.value)}
                placeholder="e.g., PT-9012 (Emergency Ward)"
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Hospital Name</label>
              <input
                type="text"
                required
                value={newHospital}
                onChange={(e) => setNewHospital(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
              <input
                type="text"
                required
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Blood Group</label>
              <select
                value={newBloodGroup}
                onChange={(e) => setNewBloodGroup(e.target.value as BloodGroup)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Component</label>
              <select
                value={newComponent}
                onChange={(e) => setNewComponent(e.target.value as BloodInventoryItem['component'])}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                {COMPONENTS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Units</label>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={newUnits}
                  onChange={(e) => setNewUnits(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Urgency</label>
                <select
                  value={newUrgency}
                  onChange={(e) => setNewUrgency(e.target.value as UrgencyLevel)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
                >
                  <option value="Critical">Critical</option>
                  <option value="High">High</option>
                  <option value="Standard">Standard</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              {activeActor === 'Hospital'
                ? 'Hospital submission automatically records Medical Officer clinical verification.'
                : 'Non-hospital submissions enter Pending state until verified by a Medical Officer.'}
            </p>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Submit Requisition
            </button>
          </div>
        </form>
      )}

      {/* Emergency Requests Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">
            Emergency Blood Requisitions &amp; Lifecycle Controls
          </h3>
          <span className="text-xs text-slate-500">
            Pending → Verified → Matched → Accepted → Fulfilled
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="py-2.5 px-4 font-medium">Request ID</th>
                <th className="py-2.5 px-4 font-medium">Hospital &amp; City</th>
                <th className="py-2.5 px-4 font-medium">Blood &amp; Component</th>
                <th className="py-2.5 px-4 font-medium text-right">Units</th>
                <th className="py-2.5 px-4 font-medium">State &amp; Progress</th>
                <th className="py-2.5 px-4 font-medium">Workflow Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRequests.map((req) => {
                const stepIdx = LIFECYCLE_STEPS.indexOf(req.status);
                return (
                  <tr key={req.id} className="hover:bg-slate-50/70 align-top">
                    <td className="py-3 px-4 font-mono font-medium text-slate-900">
                      <div>{req.id}</div>
                      <div className="text-[11px] font-sans font-normal text-slate-500">{req.patientRef}</div>
                      <div
                        className={`text-[11px] font-sans mt-0.5 ${
                          req.urgency === 'Critical'
                            ? 'font-semibold text-red-700'
                            : req.urgency === 'High'
                            ? 'font-medium text-amber-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {req.urgency} Urgency
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{req.hospitalName}</div>
                      <div className="text-slate-500">
                        {req.city} · {req.createdAt}
                      </div>
                      {(req.matchedBankId || req.matchedDonorId) && (
                        <div className="text-[11px] font-mono text-slate-600 mt-1">
                          {req.matchedBankId ? `Lot: ${req.matchedBankId}` : ''}{' '}
                          {req.matchedDonorId ? `Donor: ${req.matchedDonorId}` : ''}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-red-700">{req.bloodGroup}</span>
                      <span className="text-slate-600"> · {req.component}</span>
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                      {req.unitsRequired}
                    </td>
                    <td className="py-3 px-4 min-w-[170px]">
                      <div className={`font-semibold ${STATUS_TEXT_CLASS[req.status]}`}>
                        {req.status}
                      </div>
                      {stepIdx >= 0 && (
                        <div className="flex items-center gap-1 mt-1.5">
                          {LIFECYCLE_STEPS.map((st, idx) => (
                            <span
                              key={st}
                              className={`h-1.5 flex-1 rounded-xs ${
                                idx <= stepIdx ? 'bg-red-600' : 'bg-slate-200'
                              }`}
                              title={st}
                            />
                          ))}
                        </div>
                      )}
                      <div className="text-[11px] text-slate-500 mt-1">
                        {req.verifiedByMedicalOfficer ? 'Clinically verified' : 'Pending medical check'}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {req.status === 'Pending' && (
                          <>
                            <button
                              type="button"
                              onClick={() => transitionRequest(req, 'Verified')}
                              className="px-2.5 py-1 text-[11px] font-medium bg-blue-600 text-white rounded hover:bg-blue-700 whitespace-nowrap"
                            >
                              Verify (Medical Officer)
                            </button>
                            <button
                              type="button"
                              onClick={() => transitionRequest(req, 'Rejected')}
                              className="px-2.5 py-1 text-[11px] font-medium border border-red-200 text-red-700 rounded hover:bg-red-50 whitespace-nowrap"
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {req.status === 'Verified' && (
                          <button
                            type="button"
                            onClick={() => transitionRequest(req, 'Matched')}
                            className="px-2.5 py-1 text-[11px] font-medium bg-slate-900 text-white rounded hover:bg-slate-800 whitespace-nowrap"
                          >
                            Match Stock &amp; Donors
                          </button>
                        )}
                        {req.status === 'Matched' && (
                          <button
                            type="button"
                            onClick={() => transitionRequest(req, 'Accepted')}
                            className="px-2.5 py-1 text-[11px] font-medium bg-emerald-600 text-white rounded hover:bg-emerald-700 whitespace-nowrap"
                          >
                            Accept Allocation
                          </button>
                        )}
                        {req.status === 'Accepted' && (
                          <button
                            type="button"
                            onClick={() => transitionRequest(req, 'Fulfilled')}
                            className="px-2.5 py-1 text-[11px] font-medium bg-emerald-700 text-white rounded hover:bg-emerald-800 whitespace-nowrap"
                          >
                            Confirm Cross-Match &amp; Fulfill
                          </button>
                        )}
                        {['Pending', 'Verified', 'Matched', 'Accepted'].includes(req.status) && (
                          <button
                            type="button"
                            onClick={() => transitionRequest(req, 'Cancelled')}
                            className="px-2.5 py-1 text-[11px] font-medium border border-slate-200 text-slate-600 rounded hover:bg-slate-100 whitespace-nowrap"
                          >
                            Cancel
                          </button>
                        )}
                        {['Fulfilled', 'Rejected', 'Cancelled'].includes(req.status) && (
                          <span className="text-[11px] text-slate-400">Closed ({req.status})</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
