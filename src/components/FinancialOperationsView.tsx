import React, { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { FINANCIAL_BASELINE } from '../data/spmfModule345Data';

export const FinancialOperationsView: React.FC = () => {
  const [bac, setBac] = useState<number>(FINANCIAL_BASELINE.bac);
  const [pv, setPv] = useState<number>(FINANCIAL_BASELINE.plannedValueAtW10);
  const [ev, setEv] = useState<number>(FINANCIAL_BASELINE.earnedValueAtW10);
  const [ac, setAc] = useState<number>(FINANCIAL_BASELINE.actualCostAtW10);

  const cv = ev - ac;
  const sv = ev - pv;
  const cpi = ac > 0 ? ev / ac : 1;
  const spi = pv > 0 ? ev / pv : 1;
  const eac = cpi > 0 ? bac / cpi : bac;
  const etc = Math.max(0, eac - ac);
  const vac = bac - eac;
  const tcpi = bac - ac > 0 ? (bac - ev) / (bac - ac) : 1;

  const fmtUsd = (val: number) =>
    `${val < 0 ? '-' : ''}$${Math.abs(Math.round(val)).toLocaleString()}`;

  const resetToBaseline = () => {
    setBac(FINANCIAL_BASELINE.bac);
    setPv(FINANCIAL_BASELINE.plannedValueAtW10);
    setEv(FINANCIAL_BASELINE.earnedValueAtW10);
    setAc(FINANCIAL_BASELINE.actualCostAtW10);
  };

  const maxVal = Math.max(bac, eac, 55000);
  const chartW = 680;
  const chartH = 220;
  const padL = 56;
  const padB = 28;
  const padT = 18;
  const padR = 24;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const toX = (week: number) => padL + ((week - 2) / 14) * plotW;
  const toY = (val: number) => padT + plotH - (val / maxVal) * plotH;

  const pvPoints = FINANCIAL_BASELINE.weeklySCurve
    .map((p) => `${toX(p.week)},${toY(p.pv)}`)
    .join(' ');
  const evPoints = FINANCIAL_BASELINE.weeklySCurve
    .filter((p) => p.ev !== null)
    .map((p) => `${toX(p.week)},${toY(p.week === 10 ? ev : (p.ev as number))}`)
    .join(' ');
  const acPoints = FINANCIAL_BASELINE.weeklySCurve
    .filter((p) => p.ac !== null)
    .map((p) => `${toX(p.week)},${toY(p.week === 10 ? ac : (p.ac as number))}`)
    .join(' ');

  return (
    <div className="space-y-8">
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-2">
        <p className="text-xs font-medium text-red-700">
          Financial Governance &amp; Earned Value Management
        </p>
        <h1 className="text-2xl font-semibold text-slate-900">
          Project Budget, Cost Baseline &amp; Earned Value Control
        </h1>
        <p className="text-xs text-slate-600 leading-relaxed max-w-4xl">
          Tracks WBS bottom-up effort estimates, labor and infrastructure operational expenses, and Earned Value Management (EVM) variances comparing <strong>Assumed Baseline Estimates</strong> against <strong>Measured Week 10 Actuals</strong>.
        </p>
      </div>

      {/* Estimation & Budget Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Cost Estimation &amp; Budget Baseline Methodology
          </h2>
          <div className="space-y-2.5 text-xs text-slate-700 leading-relaxed">
            <p>
              <strong>WBS Bottom-Up Sizing:</strong> Across all 6 WBS packages, BloodConnect is budgeted at <strong>980 labor hours</strong> ($46,000) plus <strong>$2,000</strong> in cloud infrastructure, SMS/SMTP relay, and contingency reserve, establishing a <strong>$48,000 Budget at Completion (BAC)</strong>.
            </p>
            <p>
              <strong>COCOMO II Effort Validation:</strong> Modeled at ~14.5 KLOC TypeScript/SQL, nominal organic effort aligns with ~6.1 compressed person-months using modern React and Node.js frameworks.
            </p>
            <p>
              <strong>Cost Control Threshold:</strong> Weekly EVM tracking reviews CPI and SPI; variances beyond ±10% trigger Sprint scope rebalancing or pairing interventions.
            </p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3">
          <h2 className="text-base font-semibold text-slate-900">
            Labor &amp; Cloud Infrastructure Ledger (Assumed vs. Actual)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                  <th className="py-2 px-2.5 font-medium">Cost Category</th>
                  <th className="py-2 px-2.5 text-right font-medium">Assumed Baseline</th>
                  <th className="py-2 px-2.5 text-right font-medium">Actual (W10)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FINANCIAL_BASELINE.laborBreakdown.map((l) => (
                  <tr key={l.role}>
                    <td className="py-2 px-2.5">
                      <div className="font-medium text-slate-900">{l.role}</div>
                      <div className="text-[11px] font-mono text-slate-500">
                        {l.plannedHours}h @ ${l.ratePerHr}/hr
                      </div>
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono tabular-nums">${l.assumedCost.toLocaleString()}</td>
                    <td className="py-2 px-2.5 text-right font-mono tabular-nums text-slate-700">${l.actualToW10.toLocaleString()}</td>
                  </tr>
                ))}
                {FINANCIAL_BASELINE.infraOpex.map((op) => (
                  <tr key={op.item}>
                    <td className="py-2 px-2.5">
                      <div className="font-medium text-slate-800">{op.item}</div>
                      <div className="text-[11px] text-slate-500">{op.type}</div>
                    </td>
                    <td className="py-2 px-2.5 text-right font-mono tabular-nums">${op.assumedCost.toLocaleString()}</td>
                    <td className="py-2 px-2.5 text-right font-mono tabular-nums text-slate-700">${op.actualToW10.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-semibold text-slate-900">
                  <td className="py-2.5 px-2.5">Total Budget (BAC) / Actual Spend (AC)</td>
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">$48,000</td>
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">$29,200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Interactive EVM Simulator */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Interactive Earned Value Management (EVM) Analyzer
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Adjust parameters to simulate cost/schedule scenarios, or reset to the measured Week 10 checkpoint.
            </p>
          </div>
          <button
            type="button"
            onClick={resetToBaseline}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-200 rounded-md text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Week 10 Baseline
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'BAC (Total Budget)', val: bac, setter: setBac, min: 30000, max: 70000, tag: 'Assumed' },
            { label: 'PV (Planned Value @ W10)', val: pv, setter: setPv, min: 10000, max: 48000, tag: 'Assumed' },
            { label: 'EV (Earned Value @ W10)', val: ev, setter: setEv, min: 10000, max: 48000, tag: 'Measured' },
            { label: 'AC (Actual Cost @ W10)', val: ac, setter: setAc, min: 10000, max: 48000, tag: 'Measured' },
          ].map((ctrl) => (
            <div key={ctrl.label} className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-slate-700">{ctrl.label}</span>
                <span className="text-slate-500">{ctrl.tag}</span>
              </div>
              <div className="text-lg font-mono font-semibold text-slate-900 tabular-nums">
                ${ctrl.val.toLocaleString()}
              </div>
              <input
                type="range"
                min={ctrl.min}
                max={ctrl.max}
                step={200}
                value={ctrl.val}
                onChange={(e) => ctrl.setter(Number(e.target.value))}
                className="w-full accent-red-600"
              />
            </div>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 font-medium">Metric</th>
                <th className="py-2.5 px-3 font-medium">Formula</th>
                <th className="py-2.5 px-3 font-medium">Calculation</th>
                <th className="py-2.5 px-3 font-medium text-right">Value</th>
                <th className="py-2.5 px-3 font-medium">Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Cost Variance (CV)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">EV − AC</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{ev.toLocaleString()} − {ac.toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${cv >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>{fmtUsd(cv)}</td>
                <td className="py-2.5 px-3 text-slate-700">{cv >= 0 ? 'Under budget.' : 'Slight cost overrun from Sprint 3 state-edge rework.'}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Schedule Variance (SV)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">EV − PV</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{ev.toLocaleString()} − {pv.toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${sv >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>{fmtUsd(sv)}</td>
                <td className="py-2.5 px-3 text-slate-700">{sv >= 0 ? 'Ahead of baseline schedule.' : '2 Story Points carried into Sprint 4 buffer.'}</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Cost Performance Index (CPI)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">EV / AC</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{ev.toLocaleString()} / {ac.toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${cpi >= 1 ? 'text-emerald-700' : 'text-amber-700'}`}>{cpi.toFixed(3)}</td>
                <td className="py-2.5 px-3 text-slate-700">Earning ${cpi.toFixed(2)} value per $1.00 spent.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Schedule Performance Index (SPI)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">EV / PV</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{ev.toLocaleString()} / {pv.toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${spi >= 1 ? 'text-emerald-700' : 'text-amber-700'}`}>{spi.toFixed(3)}</td>
                <td className="py-2.5 px-3 text-slate-700">Progressing at {(spi * 100).toFixed(1)}% of planned baseline rate.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Estimate at Completion (EAC)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">BAC / CPI</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{bac.toLocaleString()} / {cpi.toFixed(3)}</td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">{fmtUsd(eac)}</td>
                <td className="py-2.5 px-3 text-slate-700">Forecasted total project cost at current efficiency.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Estimate to Complete (ETC)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">EAC − AC</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{Math.round(eac).toLocaleString()} − {ac.toLocaleString()}</td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">{fmtUsd(etc)}</td>
                <td className="py-2.5 px-3 text-slate-700">Remaining budget needed through Week 16 deployment.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">Variance at Completion (VAC)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">BAC − EAC</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">{bac.toLocaleString()} − {Math.round(eac).toLocaleString()}</td>
                <td className={`py-2.5 px-3 text-right font-mono tabular-nums font-semibold ${vac >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>{fmtUsd(vac)}</td>
                <td className="py-2.5 px-3 text-slate-700">Projected final variance against approved BAC.</td>
              </tr>
              <tr>
                <td className="py-2.5 px-3 font-semibold text-slate-900">To-Complete Perf. Index (TCPI)</td>
                <td className="py-2.5 px-3 font-mono text-slate-600">(BAC − EV) / (BAC − AC)</td>
                <td className="py-2.5 px-3 font-mono tabular-nums text-slate-700">({bac - ev}) / ({bac - ac})</td>
                <td className="py-2.5 px-3 text-right font-mono tabular-nums font-semibold text-slate-900">{tcpi.toFixed(3)}</td>
                <td className="py-2.5 px-3 text-slate-700">Required efficiency on remaining spend to meet original BAC.</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* S-Curve */}
        <div className="pt-2 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-slate-900">
              Earned Value Cumulative S-Curve (Weeks 2–16)
            </h3>
            <div className="flex items-center gap-4 text-xs">
              <span className="inline-flex items-center gap-1.5 text-slate-700">
                <span className="w-3 h-0.5 bg-slate-900 inline-block" /> Planned Value (PV)
              </span>
              <span className="inline-flex items-center gap-1.5 text-emerald-700">
                <span className="w-3 h-0.5 bg-emerald-600 inline-block" /> Earned Value (EV)
              </span>
              <span className="inline-flex items-center gap-1.5 text-red-700">
                <span className="w-3 h-0.5 bg-red-600 inline-block" /> Actual Cost (AC)
              </span>
            </div>
          </div>
          <div className="overflow-x-auto border border-slate-200 rounded-md p-3 bg-slate-50">
            <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full max-w-3xl h-auto">
              {[0, 15000, 30000, 48000].map((tick) => (
                <g key={tick}>
                  <line x1={padL} y1={toY(tick)} x2={chartW - padR} y2={toY(tick)} stroke="#e2e8f0" strokeWidth={1} />
                  <text x={padL - 8} y={toY(tick) + 4} textAnchor="end" className="text-[10px] font-mono fill-slate-500">
                    ${tick / 1000}k
                  </text>
                </g>
              ))}
              {FINANCIAL_BASELINE.weeklySCurve.map((pt) => (
                <text key={pt.week} x={toX(pt.week)} y={chartH - 8} textAnchor="middle" className="text-[10px] font-mono fill-slate-500">
                  W{pt.week}
                </text>
              ))}
              <polyline fill="none" stroke="#0f172a" strokeWidth={2} strokeDasharray="5,4" points={pvPoints} />
              <polyline fill="none" stroke="#dc2626" strokeWidth={2.2} points={acPoints} />
              <polyline fill="none" stroke="#16a34a" strokeWidth={2.2} points={evPoints} />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};
