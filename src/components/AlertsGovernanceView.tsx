import React from 'react';
import { Bell, Shield, X } from 'lucide-react';
import { useBloodConnect } from '../context/BloodConnectContext';

export const AlertsGovernanceView: React.FC = () => {
  const {
    notifications,
    facilities,
    auditLogs,
    updateFacilityStatus,
    feedbackBanner,
    dismissFeedback,
  } = useBloodConnect();

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <p className="text-xs font-medium text-slate-500">
          Notifications, Institutional Onboarding &amp; Audit Trail
        </p>
        <h1 className="text-xl font-semibold text-slate-900 mt-1">
          Alerts &amp; Administrative Governance
        </h1>
        <p className="text-xs text-slate-600 mt-0.5">
          Automated multi-channel dispatch logs, Hospital/Blood Bank license approvals, and immutable clinical action audit history.
        </p>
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

      {/* Institutional Facility Verification Queue */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-900">
            Hospital &amp; Blood Bank Verification Registry (Admin RBAC Control)
          </h2>
          <span className="text-xs text-slate-500">
            Only Approved facilities may verify or release blood units
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500">
                <th className="py-2.5 px-4 font-medium">Facility</th>
                <th className="py-2.5 px-4 font-medium">Type &amp; City</th>
                <th className="py-2.5 px-4 font-medium">License No.</th>
                <th className="py-2.5 px-4 font-medium">Status</th>
                <th className="py-2.5 px-4 font-medium">Governance Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {facilities.map((fac) => (
                <tr key={fac.id}>
                  <td className="py-3 px-4">
                    <div className="font-medium text-slate-900">{fac.name}</div>
                    <div className="text-[11px] font-mono text-slate-500">
                      {fac.id} · Submitted {fac.submittedAt}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    {fac.type} · {fac.city}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-700">{fac.licenseNumber}</td>
                  <td className="py-3 px-4">
                    <span
                      className={
                        fac.status === 'Approved'
                          ? 'font-semibold text-emerald-700'
                          : fac.status === 'Pending Approval'
                          ? 'font-semibold text-amber-700'
                          : 'font-semibold text-red-700'
                      }
                    >
                      {fac.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1.5">
                      {fac.status !== 'Approved' && (
                        <button
                          type="button"
                          onClick={() => updateFacilityStatus(fac.id, 'Approved')}
                          className="px-2.5 py-1 text-[11px] font-medium bg-emerald-600 text-white rounded hover:bg-emerald-700 whitespace-nowrap"
                        >
                          Approve
                        </button>
                      )}
                      {fac.status !== 'Suspended' && (
                        <button
                          type="button"
                          onClick={() => updateFacilityStatus(fac.id, 'Suspended')}
                          className="px-2.5 py-1 text-[11px] font-medium border border-red-200 text-red-700 rounded hover:bg-red-50 whitespace-nowrap"
                        >
                          Suspend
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

      {/* Notifications & Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Automated Notification Dispatch Log
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{notifications.length} sent</span>
          </div>
          {notifications.map((n) => (
            <div key={n.id} className="px-5 py-3.5 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Bell className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">{n.id}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{n.channel}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{n.recipientLabel}</span>
                  </div>
                  <p className="text-slate-800">{n.message}</p>
                </div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-400 shrink-0">
                {n.timestamp}
              </span>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-100">
          <div className="px-5 py-3.5 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">
              Security &amp; Clinical Verification Audit Trail
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">{auditLogs.length} events</span>
          </div>
          {auditLogs.map((log) => (
            <div key={log.id} className="px-5 py-3.5 flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="text-slate-500">
                    <span className="font-mono font-semibold text-slate-900">{log.id}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{log.actor}</span>
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono text-slate-700">{log.target}</span>
                  </div>
                  <p className="text-slate-800">{log.action}</p>
                </div>
              </div>
              <span className="font-mono tabular-nums text-[11px] text-slate-400 shrink-0">
                {log.timestamp}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
