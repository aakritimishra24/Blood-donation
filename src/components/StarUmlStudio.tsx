import React, { useState } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, CheckCircle2 } from 'lucide-react';
import { UML_DIAGRAMS_DOC, UmlDiagramId } from '../data/spmfModule2Data';
import { StarUmlDiagramCanvas } from './StarUmlDiagramCanvas';

export const StarUmlStudio: React.FC = () => {
  const [selectedId, setSelectedId] = useState<UmlDiagramId>('usecase');
  const [zoom, setZoom] = useState<number>(1);

  const activeDoc = UML_DIAGRAMS_DOC.find((d) => d.id === selectedId) ?? UML_DIAGRAMS_DOC[0];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 pb-4">
        <div>
          <p className="text-xs font-medium text-slate-500">System Blueprint · UML 2.x Diagram Suite</p>
          <h3 className="text-xl font-semibold text-slate-900 mt-1">
            Interactive Architecture &amp; StarUML Modelling Reference
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
          >
            <ZoomOut className="w-3.5 h-3.5" />
            Zoom Out
          </button>
          <span className="text-xs font-mono tabular-nums text-slate-600 px-2">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.45, +(z + 0.15).toFixed(2)))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
          >
            <ZoomIn className="w-3.5 h-3.5" />
            Zoom In
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Segmented Diagram Selector */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-lg">
        {UML_DIAGRAMS_DOC.map((diagram) => {
          const isActive = diagram.id === selectedId;
          return (
            <button
              key={diagram.id}
              type="button"
              onClick={() => {
                setSelectedId(diagram.id);
                setZoom(1);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {diagram.title}
            </button>
          );
        })}
      </div>

      {/* Diagram Purpose & Consistency Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 bg-white border border-slate-200 rounded-lg p-5">
        <div className="lg:col-span-2 space-y-2">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-red-700">{activeDoc.umlType}</span>
            <span aria-hidden="true">·</span>
            <span>StarUML v6 Compatible Notation</span>
          </div>
          <h4 className="text-lg font-semibold text-slate-900">{activeDoc.title}</h4>
          <p className="text-sm text-slate-700 leading-relaxed">{activeDoc.purpose}</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-md p-3.5 space-y-1.5">
          <p className="text-xs font-semibold text-slate-900">Cross-Diagram Consistency</p>
          <p className="text-xs text-slate-600 leading-relaxed">{activeDoc.consistencyLink}</p>
        </div>
      </div>

      {/* Interactive SVG UML Canvas */}
      <StarUmlDiagramCanvas diagramId={activeDoc.id} zoom={zoom} />

      {/* Elements & Step-by-Step StarUML Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">
            UML Elements, Notation &amp; Relationships
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-3 font-medium">Element</th>
                  <th className="py-2 pr-3 font-medium">UML Notation</th>
                  <th className="py-2 font-medium">Role in BloodConnect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeDoc.elementsAndRelationships.map((row) => (
                  <tr key={row.element} className="align-top">
                    <td className="py-2.5 pr-3 font-medium text-slate-900">{row.element}</td>
                    <td className="py-2.5 pr-3 font-mono text-slate-600">{row.umlNotation}</td>
                    <td className="py-2.5 text-slate-700">{row.roleInBloodConnect}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-3">
          <h4 className="text-sm font-semibold text-slate-900">
            Step-by-Step StarUML Creation Instructions
          </h4>
          <ol className="space-y-2.5">
            {activeDoc.starUmlSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded bg-slate-100 text-slate-800 font-mono text-[11px] font-semibold shrink-0 mt-0.5 tabular-nums">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-emerald-700">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Verified consistent with SRS requirements and BloodConnect domain classes.</span>
          </div>
        </div>
      </div>
    </section>
  );
};
