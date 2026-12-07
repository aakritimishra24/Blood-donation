import React, { useState } from 'react';
import { SYSTEM_ARCHITECTURE_LAYERS, TEST_CASES } from '../data/spmfModule2Data';
import { StarUmlStudio } from './StarUmlStudio';

export const SystemModelsQaView: React.FC = () => {
  const [testFilter, setTestFilter] = useState<'All' | 'Unit' | 'Integration' | 'System' | 'Security'>('All');

  const filteredTests =
    testFilter === 'All' ? TEST_CASES : TEST_CASES.filter((t) => t.testType === testFilter);

  return (
    <div className="space-y-8">
      <StarUmlStudio />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            4-Tier System Architecture
          </h2>
          <div className="space-y-3">
            {SYSTEM_ARCHITECTURE_LAYERS.map((tier) => (
              <div key={tier.layer} className="border border-slate-200 rounded-md p-3.5 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-900">{tier.layer}</span>
                  <span className="text-[11px] font-mono text-red-700">{tier.technology}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{tier.responsibilities}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            Design Principles, Implementation &amp; Release Strategy
          </h2>
          <div className="space-y-3 text-xs text-slate-700 leading-relaxed">
            <div>
              <p className="font-semibold text-slate-900">SOLID &amp; Clinical Safety Principles</p>
              <p>
                Single Responsibility isolates Request Lifecycle state transitions, FEFO Inventory reservation, and Notification adapters. Mandatory medical officer verification flags prevent unsafe automated cross-match decisions.
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Interface &amp; Privacy Design</p>
              <p>
                Role-tailored operational workspace with tabular numerals, high-contrast status labels, 3-click emergency request submission, and masked donor phone numbers until verified acceptance.
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Multi-Level Verification Strategy</p>
              <p>
                Covers Unit Testing (state machine transitions &amp; matching logic), Integration Testing (API + transactional DB unit reservations), System Testing (end-to-end 5-actor flows), and Security Testing (RBAC &amp; privacy masking).
              </p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Production Release Pipeline</p>
              <p>
                Blue-green container rollout behind a TLS 1.3 load balancer, automated schema migrations, pre-release smoke gates, and daily encrypted database snapshots.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Test Execution Matrix */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Quality Verification &amp; Test Case Execution Matrix
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {TEST_CASES.length} executed test cases across Unit, Integration, System, and Security suites.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {(['All', 'Unit', 'Integration', 'System', 'Security'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTestFilter(t)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  testFilter === t
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Test ID</th>
                <th className="py-2.5 px-3 font-medium">Type &amp; Component</th>
                <th className="py-2.5 px-3 font-medium">Test Scenario &amp; Steps</th>
                <th className="py-2.5 px-3 font-medium">Expected Result</th>
                <th className="py-2.5 px-3 font-medium">Actual Result</th>
                <th className="py-2.5 px-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTests.map((tc) => (
                <tr key={tc.id} className="align-top">
                  <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">{tc.id}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-medium text-slate-900">{tc.testType}</div>
                    <div className="text-[11px] text-slate-500">{tc.module}</div>
                  </td>
                  <td className="py-2.5 px-3">
                    <div className="font-medium text-slate-900">{tc.title}</div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{tc.steps}</div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{tc.expectedResult}</td>
                  <td className="py-2.5 px-3 text-slate-700">{tc.actualResult}</td>
                  <td className="py-2.5 px-3 font-semibold text-emerald-700 whitespace-nowrap">{tc.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
