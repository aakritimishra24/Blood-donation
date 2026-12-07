import React, { useState } from 'react';
import { CheckSquare } from 'lucide-react';
import {
  GANTT_TASKS,
  QUALITY_METRICS,
  RACI_TEAM,
  RISK_REGISTER,
  SCRUM_BACKLOG,
  SPRINT_CEREMONIES,
  WBS_STRUCTURE,
} from '../data/spmfModule345Data';

const DEFINITION_OF_DONE = [
  'Code written in strict TypeScript, lint-clean, and peer-reviewed by >= 1 engineer.',
  'Unit and integration test cases written and passing with >= 80% coverage.',
  'Clinical safety verification gate and RBAC rules verified for any endpoint changes.',
  'System UML models and requirement traceability updated when domain entities change.',
  'Deployed to staging environment and validated with hospital & blood bank stakeholders.',
];

export const DeliveryAgileView: React.FC = () => {
  const [selectedSprint, setSelectedSprint] = useState<number | 'All'>('All');
  const weeks = Array.from({ length: 16 }, (_, i) => i + 1);

  const stories =
    selectedSprint === 'All'
      ? SCRUM_BACKLOG
      : SCRUM_BACKLOG.filter((s) => s.sprint === selectedSprint);

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-lg p-6">
        <p className="text-xs font-medium text-red-700">
          Project Planning, Agile Execution &amp; Quality Governance
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 mt-1">
          Delivery Roadmap, Scrum Backlog, Risk Register &amp; QA Metrics
        </h1>
        <p className="text-xs text-slate-600 mt-1.5 max-w-4xl leading-relaxed">
          16-week delivery plan combining Work Breakdown Structure (WBS), critical-path Gantt scheduling, 5-Sprint Scrum execution, RACI ownership, risk mitigation, and quality control metrics.
        </p>
      </div>

      {/* 16-Week Gantt Chart */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              16-Week Project Gantt Schedule &amp; Critical Path
            </h2>
            <p className="text-xs text-slate-500">
              Crimson bars denote Critical Path tasks (zero float); slate bars denote parallel non-critical tasks.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-600">Current Checkpoint: End of Week 10</span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[820px]">
            <div className="grid grid-cols-[240px_90px_1fr] border-b border-slate-200 pb-2 text-[11px] font-medium text-slate-500">
              <div>Task (WBS)</div>
              <div>Dependency</div>
              <div className="grid grid-cols-16 text-center font-mono">
                {weeks.map((w) => (
                  <div key={w} className={w === 10 ? 'text-red-700 font-bold' : ''}>
                    W{w}
                  </div>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {GANTT_TASKS.map((task) => {
                const leftPct = ((task.startWeek - 1) / 16) * 100;
                const widthPct = (task.durationWeeks / 16) * 100;
                return (
                  <div
                    key={task.id}
                    className="grid grid-cols-[240px_90px_1fr] items-center py-2.5 text-xs"
                  >
                    <div className="pr-3">
                      <div className="font-medium text-slate-900 truncate">
                        {task.wbsCode} {task.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {task.assignee} · {task.progress}%
                      </div>
                    </div>
                    <div className="font-mono text-[11px] text-slate-600 pr-2">{task.dependency}</div>
                    <div className="relative h-6 bg-slate-50 rounded border border-slate-100">
                      <div
                        className="absolute top-0 bottom-0 w-px bg-red-400 z-10"
                        style={{ left: `${(10 / 16) * 100}%` }}
                      />
                      <div
                        className={`absolute top-1 bottom-1 rounded text-[10px] font-mono text-white flex items-center justify-end pr-1.5 ${
                          task.critical ? 'bg-red-600' : 'bg-slate-700'
                        }`}
                        style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                      >
                        {task.durationWeeks}w
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Agile Scrum Roadmap & Product Backlog */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-5">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Agile Scrum Delivery: 5-Sprint Backlog &amp; Ceremonies
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Incremental delivery across Authentication, Donor Search, Emergency Requests, Inventory, and Analytics.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {(['All', 1, 2, 3, 4, 5] as const).map((sp) => (
              <button
                key={String(sp)}
                type="button"
                onClick={() => setSelectedSprint(sp)}
                className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  selectedSprint === sp
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sp === 'All' ? 'All Sprints' : `Sprint ${sp}`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Sprint</th>
                <th className="py-2.5 px-3 font-medium">Increment Focus</th>
                <th className="py-2.5 px-3 font-medium text-right">Velocity</th>
                <th className="py-2.5 px-3 font-medium">Sprint Review Outcome</th>
                <th className="py-2.5 px-3 font-medium">Retrospective Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SPRINT_CEREMONIES.map((sp) => (
                <tr key={sp.sprint} className="align-top">
                  <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">{sp.sprint}</td>
                  <td className="py-2.5 px-3 font-medium text-red-700">{sp.focus}</td>
                  <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-800 whitespace-nowrap">
                    {sp.pointsCompleted} / {sp.pointsPlanned} SP
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{sp.reviewOutcome}</td>
                  <td className="py-2.5 px-3 text-slate-700">{sp.retrospectiveAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {stories.map((us) => (
            <div key={us.id} className="border border-slate-200 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  <strong className="font-mono text-slate-900">{us.id}</strong>
                  <span aria-hidden="true"> · </span>
                  <span>Sprint {us.sprint}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{us.actor}</span>
                </span>
                <span className="font-mono tabular-nums font-semibold text-slate-900">
                  {us.storyPoints} SP · {us.status}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-slate-900">{us.title}</h3>
              <p className="text-xs text-slate-700 italic">"{us.story}"</p>
              <ul className="space-y-1 text-[11.5px] text-slate-600 list-disc pl-4 pt-1 border-t border-slate-100">
                {us.acceptanceCriteria.map((ac) => (
                  <li key={ac}>{ac}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-2">
          <h3 className="text-sm font-semibold text-slate-900">Definition of Done (DoD)</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {DEFINITION_OF_DONE.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs text-slate-700">
                <CheckSquare className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WBS & RACI + QA Metrics */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Work Breakdown Structure (WBS)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {WBS_STRUCTURE.map((pkg) => (
            <div key={pkg.code} className="border border-slate-200 rounded-md p-4 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-semibold text-red-700">WBS {pkg.code}</span>
                  <h3 className="text-sm font-semibold text-slate-900 mt-0.5">{pkg.title}</h3>
                </div>
                <span className="font-mono tabular-nums text-xs font-semibold text-slate-900">
                  ${pkg.budgetUsd.toLocaleString()}
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Owner: {pkg.owner}</p>
              <ul className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                {pkg.children.map((sub) => (
                  <li key={sub.code} className="flex items-start justify-between gap-2">
                    <span>
                      <strong className="font-mono text-[11px]">{sub.code}</strong> {sub.title}
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-500 shrink-0">
                      {sub.hours}h
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">RACI Team Responsibilities</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                  <th className="py-2 px-2.5 font-medium">Deliverable</th>
                  <th className="py-2 px-2 text-center font-medium">PM</th>
                  <th className="py-2 px-2 text-center font-medium">Analyst</th>
                  <th className="py-2 px-2 text-center font-medium">Arch</th>
                  <th className="py-2 px-2 text-center font-medium">Dev</th>
                  <th className="py-2 px-2 text-center font-medium">QA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {RACI_TEAM.map((row) => (
                  <tr key={row.deliverable}>
                    <td className="py-2.5 px-2.5 font-medium text-slate-900">{row.deliverable}</td>
                    <td className="py-2.5 px-2 text-center font-mono">{row.pm}</td>
                    <td className="py-2.5 px-2 text-center font-mono">{row.analyst}</td>
                    <td className="py-2.5 px-2 text-center font-mono">{row.architect}</td>
                    <td className="py-2.5 px-2 text-center font-mono">{row.dev}</td>
                    <td className="py-2.5 px-2 text-center font-mono">{row.qa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Software Quality Assurance Metrics</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                  <th className="py-2 px-2.5 font-medium">Metric</th>
                  <th className="py-2 px-2.5 font-medium">Target</th>
                  <th className="py-2 px-2.5 font-medium">Measured</th>
                  <th className="py-2 px-2.5 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {QUALITY_METRICS.map((m) => (
                  <tr key={m.metric}>
                    <td className="py-2.5 px-2.5 font-medium text-slate-900">{m.metric}</td>
                    <td className="py-2.5 px-2.5 font-mono tabular-nums text-slate-600">{m.target}</td>
                    <td className="py-2.5 px-2.5 font-mono tabular-nums font-semibold text-slate-900">{m.current}</td>
                    <td className="py-2.5 px-2.5 font-semibold text-emerald-700">{m.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Risk Register */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Risk Identification &amp; Mitigation Register
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Risk ID</th>
                <th className="py-2.5 px-3 font-medium">Risk &amp; Category</th>
                <th className="py-2.5 px-3 font-medium text-right">P × I</th>
                <th className="py-2.5 px-3 font-medium">Mitigation</th>
                <th className="py-2.5 px-3 font-medium">Contingency</th>
                <th className="py-2.5 px-3 font-medium">Owner</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {RISK_REGISTER.map((r) => {
                const score = r.probability * r.impact;
                return (
                  <tr key={r.id} className="align-top">
                    <td className="py-2.5 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">{r.id}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-medium text-slate-900">{r.title}</div>
                      <div className="text-[11px] text-slate-500">{r.category}</div>
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <span className={score >= 15 ? 'font-bold text-red-700' : 'font-semibold text-amber-700'}>
                        {r.probability}×{r.impact} = {score}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-slate-700">{r.mitigation}</td>
                    <td className="py-2.5 px-3 text-slate-700">{r.contingency}</td>
                    <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">{r.owner}</td>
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
