import React, { useState } from 'react';
import {
  EXECUTIVE_DELIVERABLES,
  FEASIBILITY_STUDY,
  FUNCTIONAL_REQUIREMENTS,
  NON_FUNCTIONAL_REQUIREMENTS,
  STAKEHOLDERS,
  WATERFALL_VS_AGILE,
} from '../data/spmfModule1Data';

export const RequirementsScopeView: React.FC = () => {
  const [reqFilter, setReqFilter] = useState<string>('All');
  const sprintOptions = ['All', 'Sprint 1', 'Sprint 2', 'Sprint 3', 'Sprint 4', 'Sprint 5'];

  const filteredFR =
    reqFilter === 'All'
      ? FUNCTIONAL_REQUIREMENTS
      : FUNCTIONAL_REQUIREMENTS.filter((r) => r.sprintTarget === reqFilter);

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
        <p className="text-xs font-medium text-red-700">
          Platform Specification · Scope, Feasibility &amp; Requirements
        </p>
        <h1 className="text-2xl font-semibold text-slate-900 text-balance">
          {EXECUTIVE_DELIVERABLES.title}
        </h1>
        <p className="text-sm text-slate-700 leading-relaxed max-w-4xl">
          {EXECUTIVE_DELIVERABLES.abstract}
        </p>
      </div>

      {/* Problem, Objectives, Scope */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            Problem Definition &amp; Operational Context
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{EXECUTIVE_DELIVERABLES.introduction}</p>
          <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
            <p className="text-xs font-semibold text-slate-900 mb-1">Core Problem Statement</p>
            <p className="text-xs text-slate-700 leading-relaxed">{EXECUTIVE_DELIVERABLES.problemDefinition}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <h2 className="text-base font-semibold text-slate-900">
            Project Objectives &amp; Scope Boundaries
          </h2>
          <ul className="space-y-1.5 text-xs text-slate-700 list-disc pl-4">
            {EXECUTIVE_DELIVERABLES.objectives.map((obj) => (
              <li key={obj}>{obj}</li>
            ))}
          </ul>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <p className="text-xs font-semibold text-emerald-800 mb-1">In Scope</p>
              <ul className="space-y-1 text-[11.5px] text-slate-600 list-disc pl-4">
                {EXECUTIVE_DELIVERABLES.scopeIn.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold text-red-800 mb-1">Out of Scope (Clinical Guardrails)</p>
              <ul className="space-y-1 text-[11.5px] text-slate-600 list-disc pl-4">
                {EXECUTIVE_DELIVERABLES.scopeOut.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Legacy Workflows vs BloodConnect */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <h2 className="text-base font-semibold text-slate-900">
          Legacy Coordination Limitations vs. BloodConnect Architecture
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Operational Dimension</th>
                <th className="py-2.5 px-3 font-medium">Legacy Workflow Limitations</th>
                <th className="py-2.5 px-3 font-medium">BloodConnect Capability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {EXECUTIVE_DELIVERABLES.existingVsProposed.map((row) => (
                <tr key={row.dimension}>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">{row.dimension}</td>
                  <td className="py-2.5 px-3 text-slate-600">{row.existing}</td>
                  <td className="py-2.5 px-3 text-slate-800">{row.proposed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* SDLC Justification */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Engineering Process Model: Iterative Agile Scrum vs. Waterfall
          </h2>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            BloodConnect follows an Iterative Agile Scrum workflow anchored by an upfront IEEE 830 SRS &amp; UML architecture baseline (Weeks 1–4), followed by five 2-week delivery sprints to validate clinical and inventory workflows incrementally.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Criterion</th>
                <th className="py-2.5 px-3 font-medium">Waterfall Model</th>
                <th className="py-2.5 px-3 font-medium">Agile Scrum (Adopted)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {WATERFALL_VS_AGILE.map((row) => (
                <tr key={row.criterion}>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">{row.criterion}</td>
                  <td className="py-2.5 px-3 text-slate-600">{row.waterfall}</td>
                  <td className="py-2.5 px-3 text-slate-800">{row.agile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Feasibility & Stakeholders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">Feasibility Assessment (TELOS)</h2>
          <div className="divide-y divide-slate-100">
            {FEASIBILITY_STUDY.map((f) => (
              <div key={f.dimension} className="py-3 first:pt-0 last:pb-0 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-900">{f.dimension}</span>
                  <span className="text-xs font-medium text-emerald-700">{f.status}</span>
                </div>
                <p className="text-xs text-slate-700">{f.assessment}</p>
                <p className="text-[11px] text-slate-500">Evidence: {f.evidence}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Stakeholder Registry &amp; Engagement Plan
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                  <th className="py-2 px-2.5 font-medium">Stakeholder</th>
                  <th className="py-2 px-2.5 font-medium">Interest / Influence</th>
                  <th className="py-2 px-2.5 font-medium">Engagement Strategy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {STAKEHOLDERS.map((s) => (
                  <tr key={s.stakeholder} className="align-top">
                    <td className="py-2.5 px-2.5">
                      <div className="font-semibold text-slate-900">{s.stakeholder}</div>
                      <div className="text-[11px] text-slate-500">{s.role}</div>
                    </td>
                    <td className="py-2.5 px-2.5 font-mono text-[11px] text-slate-700">
                      {s.interest} / {s.influence}
                    </td>
                    <td className="py-2.5 px-2.5 text-slate-700">{s.engagementStrategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Requirements Specification */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              System Requirements Specification (IEEE 830 Traceability)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Validated functional and non-functional requirements mapped to delivery sprints and verification tests.
            </p>
          </div>
          <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
            {sprintOptions.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setReqFilter(sp)}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  reqFilter === sp
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Req ID</th>
                <th className="py-2.5 px-3 font-medium">Actor &amp; Category</th>
                <th className="py-2.5 px-3 font-medium">Requirement Specification</th>
                <th className="py-2.5 px-3 font-medium">Verification</th>
                <th className="py-2.5 px-3 font-medium">Sprint</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFR.map((fr) => (
                <tr key={fr.id} className="align-top">
                  <td className="py-2.5 px-3 font-mono font-semibold text-red-700 whitespace-nowrap">{fr.id}</td>
                  <td className="py-2.5 px-3">
                    <div className="font-medium text-slate-900">{fr.actor}</div>
                    <div className="text-[11px] text-slate-500">{fr.category}</div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700 leading-relaxed">{fr.statement}</td>
                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-600 whitespace-nowrap">{fr.verificationMethod}</td>
                  <td className="py-2.5 px-3 text-slate-700 whitespace-nowrap">{fr.sprintTarget}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pt-4 border-t border-slate-200 space-y-3">
          <h3 className="text-sm font-semibold text-slate-900">
            Non-Functional Quality Attributes &amp; Governance
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {NON_FUNCTIONAL_REQUIREMENTS.map((nfr) => (
              <div key={nfr.id} className="border border-slate-200 rounded-md p-3.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-semibold text-slate-900">{nfr.id}</span>
                  <span className="text-slate-500">{nfr.qualityAttribute}</span>
                </div>
                <p className="text-xs font-medium text-red-700">{nfr.targetMetric}</p>
                <p className="text-[11.5px] text-slate-600 leading-relaxed">{nfr.specification}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
