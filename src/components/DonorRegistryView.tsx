import React, { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { BloodGroup } from '../types/bloodconnect';
import { useBloodConnect } from '../context/BloodConnectContext';

const BLOOD_GROUPS: BloodGroup[] = ['O-', 'O+', 'A-', 'A+', 'B-', 'B+', 'AB-', 'AB+'];

export const DonorRegistryView: React.FC = () => {
  const { donors, registerDonor, toggleDonorAvailability, feedbackBanner, dismissFeedback } =
    useBloodConnect();

  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState<'All' | BloodGroup>('All');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [showNewDonorForm, setShowNewDonorForm] = useState(false);

  const [donorName, setDonorName] = useState('');
  const [donorGroup, setDonorGroup] = useState<BloodGroup>('O+');
  const [donorCity, setDonorCity] = useState('Bengaluru');
  const [donorDistrict, setDonorDistrict] = useState('HSR Layout');

  const filteredDonors = useMemo(() => {
    return donors.filter((d) => {
      const matchesGroup = groupFilter === 'All' || d.bloodGroup === groupFilter;
      const matchesAvail = !onlyAvailable || d.available;
      const matchesQuery =
        !searchQuery.trim() ||
        d.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.district.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesGroup && matchesAvail && matchesQuery;
    });
  }, [donors, groupFilter, onlyAvailable, searchQuery]);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorName.trim() || !donorCity.trim()) return;
    registerDonor({
      fullName: donorName,
      bloodGroup: donorGroup,
      city: donorCity,
      district: donorDistrict,
    });
    setDonorName('');
    setShowNewDonorForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">Donor Registry &amp; Geo-Search</p>
          <h1 className="text-xl font-semibold text-slate-900 mt-1">
            Voluntary Blood Donor Directory
          </h1>
          <p className="text-xs text-slate-600 mt-0.5">
            Search donors by blood group and city. Contact phone numbers stay masked until verified request acceptance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowNewDonorForm((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          Register Donor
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

      {showNewDonorForm && (
        <form
          onSubmit={handleRegister}
          className="bg-white border border-slate-200 rounded-lg p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Register New Voluntary Donor</h2>
            <button
              type="button"
              onClick={() => setShowNewDonorForm(false)}
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              required
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              placeholder="Donor Full Name"
              className="px-3 py-2 text-xs border border-slate-200 rounded-md"
            />
            <select
              value={donorGroup}
              onChange={(e) => setDonorGroup(e.target.value as BloodGroup)}
              className="px-3 py-2 text-xs border border-slate-200 rounded-md bg-white"
            >
              {BLOOD_GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
            <input
              type="text"
              required
              value={donorCity}
              onChange={(e) => setDonorCity(e.target.value)}
              placeholder="City"
              className="px-3 py-2 text-xs border border-slate-200 rounded-md"
            />
            <input
              type="text"
              value={donorDistrict}
              onChange={(e) => setDonorDistrict(e.target.value)}
              placeholder="District / Locality"
              className="px-3 py-2 text-xs border border-slate-200 rounded-md"
            />
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              New donors enter Pending Clinical Screening until cleared at a registered blood bank.
            </p>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-md hover:bg-slate-800"
            >
              Save Donor Profile
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, city, district..."
              className="pl-8 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-md"
            />
          </div>
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value as 'All' | BloodGroup)}
            className="px-2.5 py-1.5 text-xs bg-white border border-slate-200 rounded-md text-slate-700"
            aria-label="Filter donors by blood group"
          >
            <option value="All">All Groups</option>
            {BLOOD_GROUPS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => setOnlyAvailable((v) => !v)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
              onlyAvailable
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-white text-slate-600 border-slate-200 hover:text-slate-900'
            }`}
          >
            Available Only
          </button>
        </div>

        <span className="text-xs text-slate-500 tabular-nums">
          Showing {filteredDonors.length} of {donors.length} donors
        </span>
      </div>

      {/* Donor Table */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="py-2.5 px-4 font-medium">Donor ID &amp; Name</th>
                <th className="py-2.5 px-4 font-medium">Blood Group</th>
                <th className="py-2.5 px-4 font-medium">Location</th>
                <th className="py-2.5 px-4 font-medium">Clinical Clearance</th>
                <th className="py-2.5 px-4 font-medium text-right">Donations</th>
                <th className="py-2.5 px-4 font-medium">Last Donated</th>
                <th className="py-2.5 px-4 font-medium">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDonors.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/70">
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{d.fullName}</div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {d.id} · {d.phoneMasked}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-red-700">{d.bloodGroup}</td>
                  <td className="py-3 px-4 text-slate-700">
                    {d.city} · {d.district}
                  </td>
                  <td className="py-3 px-4 text-slate-700">{d.clinicalClearanceStatus}</td>
                  <td className="py-3 px-4 text-right font-mono tabular-nums">{d.totalDonations}</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-600">{d.lastDonationDate}</td>
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => toggleDonorAvailability(d.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium whitespace-nowrap ${
                        d.available
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {d.available ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                      {d.available ? 'Available' : 'Unavailable'}
                    </button>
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
