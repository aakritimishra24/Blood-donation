import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Droplets, Plus, X } from 'lucide-react';
import { BloodGroup, BloodInventoryItem } from '../types/bloodconnect';
import { useBloodConnect } from '../context/BloodConnectContext';

const BLOOD_GROUPS: BloodGroup[] = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];
const COMPONENTS: BloodInventoryItem['component'][] = [
  'Whole Blood',
  'Packed RBC',
  'Platelets',
  'Fresh Frozen Plasma',
];

export const BloodBankView: React.FC = () => {
  const {
    donors,
    inventory,
    addInventoryUnit,
    releaseQuarantineLot,
    logCompletedDonation,
    feedbackBanner,
    dismissFeedback,
  } = useBloodConnect();

  const [groupFilter, setGroupFilter] = useState<'All' | BloodGroup>('All');
  const [showDonationForm, setShowDonationForm] = useState(false);

  const [selectedDonorId, setSelectedDonorId] = useState(donors[0]?.id ?? 'DNR-101');
  const [bankName, setBankName] = useState('Central Red Cross Blood Centre');
  const [bankCity, setBankCity] = useState('Bengaluru');
  const [component, setComponent] = useState<BloodInventoryItem['component']>('Packed RBC');
  const [units, setUnits] = useState(1);

  const handleLogDonation = (e: React.FormEvent) => {
    e.preventDefault();
    logCompletedDonation({
      donorId: selectedDonorId,
      bloodBankName: bankName,
      city: bankCity,
      component,
      units,
    });
    setShowDonationForm(false);
  };

  const lowStockLots = inventory.filter(
    (i) => i.screeningStatus === 'Screened & Released' && i.unitsAvailable <= 3
  );

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Blood Bank Inventory &amp; Donation Ledger</p>
          <h1 className="text-xl font-semibold text-slate-900 mt-1">
            Component Stock, Screening &amp; Donation Records
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Tracks Whole Blood, Packed RBC, Platelets, and FFP under First-Expired-First-Out (FEFO) controls.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowDonationForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Log Completed Donation
        </button>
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

      {/* Log Donation Form */}
      {showDonationForm && (
        <form
          onSubmit={handleLogDonation}
          className="bg-white border border-slate-200 rounded-lg p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Record Completed Blood Donation (Synchronizes Donor &amp; Quarantine Stock)
            </h2>
            <button
              type="button"
              onClick={() => setShowDonationForm(false)}
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Donor</label>
              <select
                value={selectedDonorId}
                onChange={(e) => setSelectedDonorId(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                {donors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.fullName} ({d.bloodGroup} · {d.city})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Blood Bank Facility</label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Component</label>
              <select
                value={component}
                onChange={(e) => setComponent(e.target.value as BloodInventoryItem['component'])}
                className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
              >
                {COMPONENTS.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                <input
                  type="text"
                  required
                  value={bankCity}
                  onChange={(e) => setBankCity(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Units</label>
                <input
                  type="number"
                  min={1}
                  max={4}
                  value={units}
                  onChange={(e) => setUnits(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-md tabular-nums"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              New units enter Quarantine / Testing until lab serology screening is verified by Blood Bank staff.
            </p>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700"
            >
              Record Donation
            </button>
          </div>
        </form>
      )}

      {lowStockLots.length > 0 && (
        <div className="flex items-center gap-2.5 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-xs text-amber-900">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            Low stock advisory: {lowStockLots.map((i) => `${i.bloodGroup} (${i.city}: ${i.unitsAvailable}u)`).join(', ')} — initiate voluntary donor outreach.
          </span>
        </div>
      )}

      {/* Filter */}
      <div className="flex items-center justify-between">
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value as 'All' | BloodGroup)}
          className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700"
          aria-label="Filter inventory by blood group"
        >
          <option value="All">All Blood Groups</option>
          {BLOOD_GROUPS.map((g) => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
        <span className="text-xs text-slate-500">
          Only Screened &amp; Released lots can be matched to emergency requisitions
        </span>
      </div>

      {/* Inventory Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="py-2.5 px-4 font-medium">Lot ID &amp; Blood Bank</th>
                <th className="py-2.5 px-4 font-medium">Blood Group</th>
                <th className="py-2.5 px-4 font-medium">Component</th>
                <th className="py-2.5 px-4 font-medium text-right">Available</th>
                <th className="py-2.5 px-4 font-medium text-right">Reserved</th>
                <th className="py-2.5 px-4 font-medium">Expiry Date</th>
                <th className="py-2.5 px-4 font-medium">Screening Status</th>
                <th className="py-2.5 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {inventory
                .filter((u) => groupFilter === 'All' || u.bloodGroup === groupFilter)
                .map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4">
                      <div className="font-medium text-slate-900">{u.bloodBankName}</div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {u.id} · {u.city}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-red-700">{u.bloodGroup}</td>
                    <td className="py-3 px-4 text-slate-700">{u.component}</td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                      {u.unitsAvailable}
                    </td>
                    <td className="py-3 px-4 text-right font-mono tabular-nums text-slate-600">
                      {u.unitsReserved}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums text-slate-700">
                      {u.expiryDate}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={
                          u.screeningStatus === 'Screened & Released'
                            ? 'font-medium text-emerald-700'
                            : 'font-medium text-amber-700'
                        }
                      >
                        {u.screeningStatus}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1.5">
                        {u.screeningStatus === 'Quarantine / Testing' ? (
                          <button
                            type="button"
                            onClick={() => releaseQuarantineLot(u.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium bg-emerald-600 text-white rounded hover:bg-emerald-700 whitespace-nowrap"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            Clear Screening &amp; Release
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => addInventoryUnit(u.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium border border-slate-200 rounded text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                          >
                            <Droplets className="w-3 h-3 text-red-600" />
                            +1 Unit
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
