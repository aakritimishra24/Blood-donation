import React from 'react';
import { UmlDiagramId } from '../data/spmfModule2Data';

interface Props {
  diagramId: UmlDiagramId;
  zoom: number;
}

const ActorSvg: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx={0} cy={0} r={11} fill="#fff" stroke="#0f172a" strokeWidth={1.6} />
    <line x1={0} y1={11} x2={0} y2={32} stroke="#0f172a" strokeWidth={1.6} />
    <line x1={-14} y1={19} x2={14} y2={19} stroke="#0f172a" strokeWidth={1.6} />
    <line x1={0} y1={32} x2={-11} y2={48} stroke="#0f172a" strokeWidth={1.6} />
    <line x1={0} y1={32} x2={11} y2={48} stroke="#0f172a" strokeWidth={1.6} />
    <text x={0} y={64} textAnchor="middle" className="text-[11px] font-semibold fill-slate-900">
      {label}
    </text>
  </g>
);

const UseCaseOval: React.FC<{ cx: number; cy: number; rx?: number; ry?: number; label: string; highlight?: boolean }> = ({
  cx,
  cy,
  rx = 82,
  ry = 20,
  label,
  highlight = false,
}) => (
  <g>
    <ellipse
      cx={cx}
      cy={cy}
      rx={rx}
      ry={ry}
      fill={highlight ? '#fef2f2' : '#ffffff'}
      stroke={highlight ? '#dc2626' : '#334155'}
      strokeWidth={1.4}
    />
    <text x={cx} y={cy + 4} textAnchor="middle" className="text-[10.5px] font-medium fill-slate-900">
      {label}
    </text>
  </g>
);

export const StarUmlDiagramCanvas: React.FC<Props> = ({ diagramId, zoom }) => {
  const renderSvg = () => {
    switch (diagramId) {
      case 'usecase':
        return (
          <svg viewBox="0 0 920 560" className="w-full h-auto bg-white">
            <defs>
              <marker id="arrowOpen" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L7,4 L0,8" fill="none" stroke="#475569" strokeWidth="1.2" />
              </marker>
            </defs>
            {/* System Boundary */}
            <rect x={185} y={24} width={550} height={510} rx={6} fill="#f8fafc" stroke="#0f172a" strokeWidth={1.8} />
            <text x={460} y={48} textAnchor="middle" className="text-[13px] font-bold fill-slate-900">
              BloodConnect Emergency Coordination System
            </text>

            {/* Left Actors */}
            <ActorSvg x={70} y={95} label="Donor" />
            <ActorSvg x={70} y={280} label="Patient" />

            {/* Right Actors */}
            <ActorSvg x={845} y={95} label="Hospital" />
            <ActorSvg x={845} y={255} label="Blood Bank" />
            <ActorSvg x={845} y={415} label="Administrator" />

            {/* Use Cases */}
            <UseCaseOval cx={340} cy={95} label="Register & Manage Profile" />
            <UseCaseOval cx={340} cy={150} label="Toggle Availability" />
            <UseCaseOval cx={340} cy={205} label="Respond to Donation Alert" />

            <UseCaseOval cx={340} cy={285} label="Submit Blood Request" highlight />
            <UseCaseOval cx={340} cy={350} label="Track Request Status" />
            <UseCaseOval cx={340} cy={415} label="Cancel Blood Request" />

            <UseCaseOval cx={585} cy={115} label="Verify Clinical Request" highlight />
            <UseCaseOval cx={585} cy={180} label="Search Donors & Inventory" />
            <UseCaseOval cx={585} cy={245} label="Send Automated Alerts" />
            <UseCaseOval cx={585} cy={315} label="Manage Blood Inventory" />
            <UseCaseOval cx={585} cy={380} label="Log Donation Record" />
            <UseCaseOval cx={585} cy={445} label="Approve Users & Reports" />

            {/* Associations: Donor */}
            <line x1={88} y1={115} x2={258} y2={95} stroke="#334155" strokeWidth={1.2} />
            <line x1={88} y1={120} x2={258} y2={150} stroke="#334155" strokeWidth={1.2} />
            <line x1={88} y1={125} x2={258} y2={205} stroke="#334155" strokeWidth={1.2} />

            {/* Associations: Patient */}
            <line x1={88} y1={300} x2={258} y2={285} stroke="#334155" strokeWidth={1.2} />
            <line x1={88} y1={305} x2={258} y2={350} stroke="#334155" strokeWidth={1.2} />

            {/* Associations: Hospital */}
            <line x1={826} y1={115} x2={667} y2={115} stroke="#334155" strokeWidth={1.2} />
            <line x1={826} y1={120} x2={667} y2={180} stroke="#334155" strokeWidth={1.2} />
            <line x1={826} y1={130} x2={422} y2={285} stroke="#334155" strokeWidth={1.2} />

            {/* Associations: Blood Bank */}
            <line x1={826} y1={275} x2={667} y2={315} stroke="#334155" strokeWidth={1.2} />
            <line x1={826} y1={280} x2={667} y2={380} stroke="#334155" strokeWidth={1.2} />
            <line x1={826} y1={265} x2={667} y2={180} stroke="#334155" strokeWidth={1.2} />

            {/* Associations: Administrator */}
            <line x1={826} y1={435} x2={667} y2={445} stroke="#334155" strokeWidth={1.2} />

            {/* Include & Extend Relationships */}
            <line x1={405} y1={270} x2={520} y2={132} stroke="#475569" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#arrowOpen)" />
            <text x={450} y={196} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-600">
              «include»
            </text>

            <line x1={585} y1={200} x2={585} y2={225} stroke="#475569" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#arrowOpen)" />
            <text x={625} y={216} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-600">
              «include»
            </text>

            <line x1={340} y1={395} x2={340} y2={370} stroke="#475569" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#arrowOpen)" />
            <text x={380} y={386} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-600">
              «extend»
            </text>
          </svg>
        );

      case 'class':
        return (
          <svg viewBox="0 0 960 610" className="w-full h-auto bg-white">
            <defs>
              <marker id="inherit" markerWidth="12" markerHeight="12" refX="11" refY="6" orient="auto">
                <polygon points="0,0 11,6 0,12" fill="#ffffff" stroke="#0f172a" strokeWidth="1.4" />
              </marker>
              <marker id="compDiamond" markerWidth="14" markerHeight="10" refX="0" refY="5" orient="auto">
                <polygon points="0,5 7,0 14,5 7,10" fill="#0f172a" />
              </marker>
            </defs>

            {/* Abstract User Base Class */}
            <g transform="translate(360, 18)">
              <rect width={240} height={116} fill="#fff" stroke="#0f172a" strokeWidth={1.6} />
              <line x1={0} y1={34} x2={240} y2={34} stroke="#0f172a" strokeWidth={1.2} />
              <line x1={0} y1={84} x2={240} y2={84} stroke="#0f172a" strokeWidth={1.2} />
              <text x={120} y={14} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-500">«abstract»</text>
              <text x={120} y={28} textAnchor="middle" className="text-[12px] font-bold italic fill-slate-900">User</text>
              <text x={8} y={48} className="text-[10px] font-mono fill-slate-800">- userId: UUID</text>
              <text x={8} y={62} className="text-[10px] font-mono fill-slate-800">- email: String</text>
              <text x={8} y={76} className="text-[10px] font-mono fill-slate-800">- role: UserRole</text>
              <text x={8} y={99} className="text-[10px] font-mono fill-slate-800">+ authenticate(): Boolean</text>
            </g>

            {/* Subclasses Row */}
            {/* Donor */}
            <g transform="translate(20, 185)">
              <rect width={178} height={116} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={178} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={84} x2={178} y2={84} stroke="#0f172a" strokeWidth={1.1} />
              <text x={89} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">Donor</text>
              <text x={7} y={40} className="text-[9.5px] font-mono fill-slate-800">- bloodGroup: BloodGroup</text>
              <text x={7} y={53} className="text-[9.5px] font-mono fill-slate-800">- city: String</text>
              <text x={7} y={66} className="text-[9.5px] font-mono fill-slate-800">- isAvailable: Boolean</text>
              <text x={7} y={79} className="text-[9.5px] font-mono fill-slate-800">- lastDonationDate: Date</text>
              <text x={7} y={102} className="text-[9.5px] font-mono fill-slate-800">+ toggleAvailability()</text>
            </g>

            {/* Patient */}
            <g transform="translate(212, 185)">
              <rect width={162} height={95} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={162} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={64} x2={162} y2={64} stroke="#0f172a" strokeWidth={1.1} />
              <text x={81} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">Patient</text>
              <text x={7} y={40} className="text-[9.5px] font-mono fill-slate-800">- patientRef: String</text>
              <text x={7} y={54} className="text-[9.5px] font-mono fill-slate-800">- wardInfo: String</text>
              <text x={7} y={82} className="text-[9.5px] font-mono fill-slate-800">+ submitRequest()</text>
            </g>

            {/* Hospital */}
            <g transform="translate(390, 185)">
              <rect width={180} height={106} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={180} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={72} x2={180} y2={72} stroke="#0f172a" strokeWidth={1.1} />
              <text x={90} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">Hospital</text>
              <text x={7} y={40} className="text-[9.5px] font-mono fill-slate-800">- licenseId: String</text>
              <text x={7} y={53} className="text-[9.5px] font-mono fill-slate-800">- facilityName: String</text>
              <text x={7} y={66} className="text-[9.5px] font-mono fill-slate-800">- city: String</text>
              <text x={7} y={92} className="text-[9.5px] font-mono fill-slate-800">+ verifyRequest(reqId)</text>
            </g>

            {/* BloodBank */}
            <g transform="translate(586, 185)">
              <rect width={180} height={106} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={180} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={72} x2={180} y2={72} stroke="#0f172a" strokeWidth={1.1} />
              <text x={90} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">BloodBank</text>
              <text x={7} y={40} className="text-[9.5px] font-mono fill-slate-800">- bankCode: String</text>
              <text x={7} y={53} className="text-[9.5px] font-mono fill-slate-800">- bankName: String</text>
              <text x={7} y={66} className="text-[9.5px] font-mono fill-slate-800">- city: String</text>
              <text x={7} y={92} className="text-[9.5px] font-mono fill-slate-800">+ reserveUnits(reqId)</text>
            </g>

            {/* Administrator */}
            <g transform="translate(782, 185)">
              <rect width={160} height={95} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={160} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={60} x2={160} y2={60} stroke="#0f172a" strokeWidth={1.1} />
              <text x={80} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">Administrator</text>
              <text x={7} y={44} className="text-[9.5px] font-mono fill-slate-800">- adminLevel: Int</text>
              <text x={7} y={76} className="text-[9.5px] font-mono fill-slate-800">+ approveFacility()</text>
              <text x={7} y={89} className="text-[9.5px] font-mono fill-slate-800">+ exportAnalytics()</text>
            </g>

            {/* Inheritance Trunk */}
            <polyline points="109,185 109,158 862,158 862,185" fill="none" stroke="#0f172a" strokeWidth={1.3} />
            <line x1={293} y1={185} x2={293} y2={158} stroke="#0f172a" strokeWidth={1.3} />
            <line x1={480} y1={185} x2={480} y2={158} stroke="#0f172a" strokeWidth={1.3} />
            <line x1={676} y1={185} x2={676} y2={158} stroke="#0f172a" strokeWidth={1.3} />
            <line x1={480} y1={158} x2={480} y2={135} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#inherit)" />

            {/* Domain Entities Row */}
            {/* BloodRequest */}
            <g transform="translate(260, 365)">
              <rect width={250} height={160} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.6} />
              <line x1={0} y1={26} x2={250} y2={26} stroke="#dc2626" strokeWidth={1.1} />
              <line x1={0} y1={108} x2={250} y2={108} stroke="#dc2626" strokeWidth={1.1} />
              <text x={125} y={18} textAnchor="middle" className="text-[12px] font-bold fill-slate-900">BloodRequest</text>
              <text x={8} y={40} className="text-[9.5px] font-mono fill-slate-800">- requestId: UUID</text>
              <text x={8} y={53} className="text-[9.5px] font-mono fill-slate-800">- bloodGroup: BloodGroup</text>
              <text x={8} y={66} className="text-[9.5px] font-mono fill-slate-800">- unitsRequired: Int</text>
              <text x={8} y={79} className="text-[9.5px] font-mono fill-slate-800">- urgency: UrgencyLevel</text>
              <text x={8} y={92} className="text-[9.5px] font-mono fill-slate-800">- status: RequestStatus</text>
              <text x={8} y={103} className="text-[9.5px] font-mono fill-slate-800">- verifiedByOfficer: Boolean</text>
              <text x={8} y={123} className="text-[9.5px] font-mono fill-slate-800">+ verify(): void</text>
              <text x={8} y={136} className="text-[9.5px] font-mono fill-slate-800">+ match(): void / accept(): void</text>
              <text x={8} y={149} className="text-[9.5px] font-mono fill-slate-800">+ fulfill(): void / cancel(): void</text>
            </g>

            {/* BloodUnit */}
            <g transform="translate(590, 365)">
              <rect width={215} height={130} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={215} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={94} x2={215} y2={94} stroke="#0f172a" strokeWidth={1.1} />
              <text x={107} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">BloodUnit</text>
              <text x={8} y={40} className="text-[9.5px] font-mono fill-slate-800">- unitId: UUID</text>
              <text x={8} y={53} className="text-[9.5px] font-mono fill-slate-800">- component: ComponentType</text>
              <text x={8} y={66} className="text-[9.5px] font-mono fill-slate-800">- unitsAvailable: Int</text>
              <text x={8} y={79} className="text-[9.5px] font-mono fill-slate-800">- expiryDate: Date</text>
              <text x={8} y={90} className="text-[9.5px] font-mono fill-slate-800">- screeningStatus: String</text>
              <text x={8} y={110} className="text-[9.5px] font-mono fill-slate-800">+ reserve() / release()</text>
            </g>

            {/* DonationRecord */}
            <g transform="translate(20, 365)">
              <rect width={190} height={110} fill="#fff" stroke="#0f172a" strokeWidth={1.5} />
              <line x1={0} y1={26} x2={190} y2={26} stroke="#0f172a" strokeWidth={1.1} />
              <line x1={0} y1={78} x2={190} y2={78} stroke="#0f172a" strokeWidth={1.1} />
              <text x={95} y={18} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">DonationRecord</text>
              <text x={8} y={42} className="text-[9.5px] font-mono fill-slate-800">- recordId: UUID</text>
              <text x={8} y={56} className="text-[9.5px] font-mono fill-slate-800">- donatedAt: DateTime</text>
              <text x={8} y={70} className="text-[9.5px] font-mono fill-slate-800">- volumeMl: Int</text>
              <text x={8} y={96} className="text-[9.5px] font-mono fill-slate-800">+ markScreened()</text>
            </g>

            {/* Notification */}
            <g transform="translate(260, 545)">
              <rect width={250} height={52} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
              <line x1={0} y1={22} x2={250} y2={22} stroke="#0f172a" strokeWidth={1} />
              <text x={125} y={15} textAnchor="middle" className="text-[11px] font-bold fill-slate-900">Notification</text>
              <text x={8} y={38} className="text-[9.5px] font-mono fill-slate-800">- channel: SMS | Email | Push  + send()</text>
            </g>

            {/* Associations & Multiplicities */}
            <line x1={115} y1={301} x2={115} y2={365} stroke="#334155" strokeWidth={1.3} />
            <text x={122} y={316} className="text-[9.5px] font-mono fill-slate-700">1</text>
            <text x={122} y={358} className="text-[9.5px] font-mono fill-slate-700">0..*</text>

            <line x1={480} y1={291} x2={440} y2={365} stroke="#334155" strokeWidth={1.3} />
            <text x={485} y={307} className="text-[9.5px] font-mono fill-slate-700">1</text>
            <text x={446} y={358} className="text-[9.5px] font-mono fill-slate-700">0..*</text>

            <line x1={293} y1={280} x2={335} y2={365} stroke="#334155" strokeWidth={1.3} />
            <text x={280} y={296} className="text-[9.5px] font-mono fill-slate-700">1</text>
            <text x={312} y={358} className="text-[9.5px] font-mono fill-slate-700">0..*</text>

            <line x1={697} y1={291} x2={697} y2={365} stroke="#0f172a" strokeWidth={1.4} markerStart="url(#compDiamond)" />
            <text x={706} y={312} className="text-[9.5px] font-mono fill-slate-700">1</text>
            <text x={706} y={358} className="text-[9.5px] font-mono fill-slate-700">0..*</text>

            <line x1={510} y1={430} x2={590} y2={430} stroke="#334155" strokeWidth={1.3} />
            <text x={516} y={423} className="text-[9.5px] font-mono fill-slate-700">0..*</text>
            <text x={568} y={423} className="text-[9.5px] font-mono fill-slate-700">0..*</text>

            <line x1={385} y1={525} x2={385} y2={545} stroke="#334155" strokeWidth={1.3} />
            <text x={392} y={538} className="text-[9.5px] font-mono fill-slate-700">1..*</text>
          </svg>
        );

      case 'sequence':
        return (
          <svg viewBox="0 0 940 560" className="w-full h-auto bg-white">
            <defs>
              <marker id="syncArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="#0f172a" />
              </marker>
              <marker id="asyncArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L7,4 L0,8" fill="none" stroke="#0f172a" strokeWidth="1.3" />
              </marker>
            </defs>

            {/* Lifelines */}
            {[
              { x: 80, label: ':Hospital' },
              { x: 235, label: ':RequestCtrl' },
              { x: 395, label: ':InventorySvc' },
              { x: 555, label: ':DonorMatcher' },
              { x: 710, label: ':NotificationSvc' },
              { x: 855, label: ':Donor / Bank' },
            ].map((l) => (
              <g key={l.label}>
                <rect x={l.x - 56} y={18} width={112} height={32} rx={2} fill="#f8fafc" stroke="#0f172a" strokeWidth={1.4} />
                <text x={l.x} y={38} textAnchor="middle" className="text-[11px] font-semibold fill-slate-900">
                  {l.label}
                </text>
                <line x1={l.x} y1={50} x2={l.x} y2={530} stroke="#64748b" strokeWidth={1.2} strokeDasharray="5,4" />
              </g>
            ))}

            {/* Activation Bars */}
            <rect x={75} y={72} width={10} height={440} fill="#e2e8f0" stroke="#334155" strokeWidth={1} />
            <rect x={230} y={84} width={10} height={415} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.1} />
            <rect x={390} y={175} width={10} height={115} fill="#e2e8f0" stroke="#334155" strokeWidth={1} />
            <rect x={550} y={310} width={10} height={70} fill="#e2e8f0" stroke="#334155" strokeWidth={1} />
            <rect x={705} y={240} width={10} height={180} fill="#e2e8f0" stroke="#334155" strokeWidth={1} />
            <rect x={850} y={365} width={10} height={95} fill="#e2e8f0" stroke="#334155" strokeWidth={1} />

            {/* Message 1 */}
            <line x1={85} y1={92} x2={228} y2={92} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={156} y={86} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">1: submitRequest()</text>

            {/* Self-call Clinical Verification */}
            <polyline points="240,120 278,120 278,148 242,148" fill="none" stroke="#dc2626" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={352} y={138} className="text-[10px] font-mono fill-red-700">2: verifyMedicalOfficer() [Verified]</text>

            {/* Message 3 */}
            <line x1={240} y1={182} x2={388} y2={182} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={314} y={176} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">3: checkScreenedStock()</text>

            {/* Return 3.1 */}
            <line x1={390} y1={212} x2={242} y2={212} stroke="#475569" strokeWidth={1.2} strokeDasharray="4,3" markerEnd="url(#asyncArrow)" />
            <text x={316} y={206} textAnchor="middle" className="text-[10px] font-mono fill-slate-600">3.1: stockResult</text>

            {/* alt Combined Fragment */}
            <rect x={195} y={226} width={705} height={195} fill="none" stroke="#0f172a" strokeWidth={1.4} />
            <polygon points="195,226 245,226 245,244 235,250 195,250" fill="#f1f5f9" stroke="#0f172a" strokeWidth={1.2} />
            <text x={215} y={242} textAnchor="middle" className="text-[10.5px] font-bold fill-slate-900">alt</text>
            <text x={256} y={242} className="text-[10px] font-mono fill-slate-700">[unitsAvailable &gt;= unitsRequired]</text>

            <line x1={240} y1={266} x2={388} y2={266} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={314} y={260} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">4: reserveBloodUnits()</text>

            <line x1={400} y1={282} x2={703} y2={282} stroke="#0f172a" strokeWidth={1.3} markerEnd="url(#asyncArrow)" />
            <text x={552} y={276} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">5: notifyBloodBankHold()</text>

            {/* Separator */}
            <line x1={195} y1={300} x2={900} y2={300} stroke="#64748b" strokeWidth={1.2} strokeDasharray="6,4" />
            <text x={208} y={316} className="text-[10px] font-mono fill-slate-700">[else: stock insufficient — donor match]</text>

            <line x1={240} y1={336} x2={548} y2={336} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={395} y={330} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">6: findEligibleDonors(group, city)</text>

            <line x1={560} y1={368} x2={703} y2={368} stroke="#0f172a" strokeWidth={1.3} markerEnd="url(#asyncArrow)" />
            <text x={632} y={362} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">7: dispatchAlerts()</text>

            <line x1={715} y1={392} x2={848} y2={392} stroke="#0f172a" strokeWidth={1.3} markerEnd="url(#asyncArrow)" />
            <text x={782} y={386} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">8: SMS / Push</text>

            {/* Acceptance & Fulfillment */}
            <line x1={850} y1={452} x2={242} y2={452} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#syncArrow)" />
            <text x={545} y={445} textAnchor="middle" className="text-[10px] font-mono fill-slate-800">9: acceptRequest() [State = Accepted]</text>

            <line x1={85} y1={492} x2={228} y2={492} stroke="#dc2626" strokeWidth={1.5} markerEnd="url(#syncArrow)" />
            <text x={156} y={485} textAnchor="middle" className="text-[10px] font-mono fill-red-700">10: confirmFulfillment()</text>
          </svg>
        );

      case 'activity':
        return (
          <svg viewBox="0 0 920 560" className="w-full h-auto bg-white">
            <defs>
              <marker id="actArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="#334155" />
              </marker>
            </defs>

            {/* 4 Swimlanes */}
            {[
              { x: 20, w: 220, title: 'Patient / Hospital' },
              { x: 240, w: 230, title: 'BloodConnect System' },
              { x: 470, w: 215, title: 'Blood Bank' },
              { x: 685, w: 215, title: 'Donor' },
            ].map((lane) => (
              <g key={lane.title}>
                <rect x={lane.x} y={16} width={lane.w} height={524} fill="#ffffff" stroke="#334155" strokeWidth={1.3} />
                <rect x={lane.x} y={16} width={lane.w} height={32} fill="#f1f5f9" stroke="#334155" strokeWidth={1.3} />
                <text x={lane.x + lane.w / 2} y={36} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">
                  {lane.title}
                </text>
              </g>
            ))}

            {/* Initial Node */}
            <circle cx={130} cy={74} r={9} fill="#0f172a" />
            <line x1={130} y1={83} x2={130} y2={106} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />

            {/* Action 1: Submit Request */}
            <rect x={45} y={108} width={170} height={36} rx={14} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
            <text x={130} y={130} textAnchor="middle" className="text-[10.5px] font-medium fill-slate-900">Submit Emergency Request</text>

            {/* Flow to Decision: Verified? */}
            <line x1={215} y1={126} x2={315} y2={126} stroke="#334155" strokeWidth={1.4} />
            <line x1={315} y1={126} x2={315} y2={150} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />

            {/* Decision Diamond: Clinically Verified? */}
            <polygon points="355,152 385,176 355,200 325,176" fill="#fef2f2" stroke="#dc2626" strokeWidth={1.5} />
            <text x={355} y={145} textAnchor="middle" className="text-[9.5px] font-semibold fill-slate-800">Clinically Verified?</text>

            {/* [No] -> Rejected */}
            <line x1={325} y1={176} x2={195} y2={176} stroke="#334155" strokeWidth={1.3} markerEnd="url(#actArrow)" />
            <text x={268} y={170} textAnchor="middle" className="text-[9.5px] font-mono fill-red-700">[No]</text>
            <rect x={55} y={158} width={138} height={34} rx={14} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.3} />
            <text x={124} y={179} textAnchor="middle" className="text-[10px] font-medium fill-red-800">Mark Rejected</text>

            {/* [Yes] -> Fork Bar */}
            <line x1={355} y1={200} x2={355} y2={232} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <text x={378} y={219} className="text-[9.5px] font-mono fill-emerald-700">[Yes]</text>

            {/* Action: Check Inventory & Match */}
            <rect x={265} y={234} width={180} height={36} rx={14} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
            <text x={355} y={256} textAnchor="middle" className="text-[10.5px] font-medium fill-slate-900">Match Stock &amp; Local Donors</text>
            <line x1={355} y1={270} x2={355} y2={294} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />

            {/* Fork Bar */}
            <rect x={285} y={296} width={380} height={6} rx={2} fill="#0f172a" />

            {/* Branch 1: Blood Bank Reserve */}
            <line x1={575} y1={302} x2={575} y2={334} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <rect x={492} y={336} width={170} height={36} rx={14} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
            <text x={577} y={358} textAnchor="middle" className="text-[10.5px] font-medium fill-slate-900">Reserve Screened Units</text>

            {/* Branch 2: Donor Alert & Accept */}
            <polyline points="650,302 650,318 792,318 792,334" fill="none" stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <rect x={708} y={336} width={170} height={36} rx={14} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
            <text x={793} y={358} textAnchor="middle" className="text-[10.5px] font-medium fill-slate-900">Accept Donation Request</text>

            {/* Join Bar */}
            <line x1={577} y1={372} x2={577} y2={404} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <polyline points="793,372 793,390 650,390 650,404" fill="none" stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <rect x={285} y={406} width={380} height={6} rx={2} fill="#0f172a" />

            {/* Cross-Match & Fulfill */}
            <polyline points="355,412 355,442 215,442" fill="none" stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <rect x={42} y={424} width={172} height={38} rx={14} fill="#ecfdf5" stroke="#16a34a" strokeWidth={1.5} />
            <text x={128} y={447} textAnchor="middle" className="text-[10.5px] font-semibold fill-emerald-900">Cross-Match &amp; Mark Fulfilled</text>

            {/* Final Node */}
            <line x1={128} y1={462} x2={128} y2={495} stroke="#334155" strokeWidth={1.4} markerEnd="url(#actArrow)" />
            <circle cx={128} cy={508} r={11} fill="#fff" stroke="#0f172a" strokeWidth={1.6} />
            <circle cx={128} cy={508} r={6} fill="#0f172a" />
          </svg>
        );

      case 'statemachine':
        return (
          <svg viewBox="0 0 920 460" className="w-full h-auto bg-white">
            <defs>
              <marker id="smArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <polygon points="0,0 8,4 0,8" fill="#0f172a" />
              </marker>
            </defs>

            {/* Initial Pseudostate */}
            <circle cx={52} cy={130} r={10} fill="#0f172a" />
            <line x1={62} y1={130} x2={108} y2={130} stroke="#0f172a" strokeWidth={1.5} markerEnd="url(#smArrow)" />
            <text x={85} y={118} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-700">submit()</text>

            {/* States Row 1 */}
            {[
              { x: 110, y: 102, label: 'Pending', sub: 'awaiting medical check', fill: '#fffbeb', stroke: '#d97706' },
              { x: 280, y: 102, label: 'Verified', sub: 'medicalOfficerSigned', fill: '#eff6ff', stroke: '#2563eb' },
              { x: 450, y: 102, label: 'Matched', sub: 'stock / donor linked', fill: '#faf5ff', stroke: '#7c3aed' },
              { x: 620, y: 102, label: 'Accepted', sub: 'allocation locked', fill: '#f0fdf4', stroke: '#16a34a' },
              { x: 780, y: 102, label: 'Fulfilled', sub: 'units issued', fill: '#ecfdf5', stroke: '#15803d' },
            ].map((s) => (
              <g key={s.label}>
                <rect x={s.x} y={s.y} width={116} height={56} rx={12} fill={s.fill} stroke={s.stroke} strokeWidth={1.7} />
                <line x1={s.x} y1={s.y + 24} x2={s.x + 116} y2={s.y + 24} stroke={s.stroke} strokeWidth={0.9} />
                <text x={s.x + 58} y={s.y + 17} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">
                  {s.label}
                </text>
                <text x={s.x + 58} y={s.y + 42} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">
                  {s.sub}
                </text>
              </g>
            ))}

            {/* Happy Path Transitions */}
            <line x1={226} y1={130} x2={278} y2={130} stroke="#0f172a" strokeWidth={1.5} markerEnd="url(#smArrow)" />
            <text x={252} y={92} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">verify()</text>

            <line x1={396} y1={130} x2={448} y2={130} stroke="#0f172a" strokeWidth={1.5} markerEnd="url(#smArrow)" />
            <text x={422} y={92} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">match()</text>

            <line x1={566} y1={130} x2={618} y2={130} stroke="#0f172a" strokeWidth={1.5} markerEnd="url(#smArrow)" />
            <text x={592} y={92} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">accept()</text>

            <line x1={736} y1={130} x2={778} y2={130} stroke="#0f172a" strokeWidth={1.5} markerEnd="url(#smArrow)" />
            <text x={757} y={92} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">fulfill()</text>

            {/* Exception States: Rejected & Cancelled */}
            <g transform="translate(110, 290)">
              <rect width={132} height={54} rx={12} fill="#fef2f2" stroke="#dc2626" strokeWidth={1.7} />
              <line x1={0} y1={24} x2={132} y2={24} stroke="#dc2626" strokeWidth={0.9} />
              <text x={66} y={17} textAnchor="middle" className="text-[11.5px] font-bold fill-red-900">Rejected</text>
              <text x={66} y={41} textAnchor="middle" className="text-[9px] font-mono fill-red-800">failed clinical check</text>
            </g>

            <g transform="translate(450, 290)">
              <rect width={150} height={54} rx={12} fill="#f8fafc" stroke="#475569" strokeWidth={1.7} />
              <line x1={0} y1={24} x2={150} y2={24} stroke="#475569" strokeWidth={0.9} />
              <text x={75} y={17} textAnchor="middle" className="text-[11.5px] font-bold fill-slate-900">Cancelled</text>
              <text x={75} y={41} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">releaseHold() / closed</text>
            </g>

            {/* Transitions to Rejected & Cancelled */}
            <line x1={168} y1={158} x2={168} y2={288} stroke="#dc2626" strokeWidth={1.4} markerEnd="url(#smArrow)" />
            <text x={115} y={228} className="text-[9px] font-mono fill-red-700">reject() [invalid]</text>

            <polyline points="205,158 205,245 480,245 480,288" fill="none" stroke="#475569" strokeWidth={1.2} markerEnd="url(#smArrow)" />
            <line x1={338} y1={158} x2={495} y2={288} stroke="#475569" strokeWidth={1.2} markerEnd="url(#smArrow)" />
            <line x1={508} y1={158} x2={508} y2={288} stroke="#475569" strokeWidth={1.2} markerEnd="url(#smArrow)" />
            <line x1={678} y1={158} x2={545} y2={288} stroke="#475569" strokeWidth={1.2} markerEnd="url(#smArrow)" />
            <text x={582} y={232} className="text-[9px] font-mono fill-slate-700">cancel() [beforeFulfillment]</text>

            {/* Final State */}
            <circle cx={838} cy={317} r={13} fill="#fff" stroke="#0f172a" strokeWidth={1.7} />
            <circle cx={838} cy={317} r={7.5} fill="#0f172a" />

            <line x1={838} y1={158} x2={838} y2={302} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#smArrow)" />
            <line x1={600} y1={317} x2={823} y2={317} stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#smArrow)" />
            <polyline points="176,344 176,405 838,405 838,332" fill="none" stroke="#0f172a" strokeWidth={1.4} markerEnd="url(#smArrow)" />
          </svg>
        );

      case 'component':
        return (
          <svg viewBox="0 0 920 500" className="w-full h-auto bg-white">
            <defs>
              <marker id="depArrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
                <path d="M0,0 L7,4 L0,8" fill="none" stroke="#334155" strokeWidth="1.3" />
              </marker>
            </defs>

            {/* Package: Application Server Tier */}
            <rect x={255} y={32} width={455} height={430} fill="#f8fafc" stroke="#475569" strokeWidth={1.4} strokeDasharray="6,4" />
            <rect x={255} y={14} width={180} height={22} fill="#f1f5f9" stroke="#475569" strokeWidth={1.2} />
            <text x={345} y={29} textAnchor="middle" className="text-[10.5px] font-semibold fill-slate-800">
              Application Server Tier
            </text>

            {/* Helper for UML Component Box */}
            {[
              { x: 24, y: 185, w: 175, h: 74, name: 'Web Client SPA', sub: 'React + TypeScript' },
              { x: 285, y: 72, w: 180, h: 68, name: 'Auth & RBAC Gateway', sub: 'JWT / Role Guard' },
              { x: 285, y: 185, w: 180, h: 74, name: 'Emergency Request Engine', sub: '7-State Lifecycle' },
              { x: 285, y: 310, w: 180, h: 68, name: 'Donor Geo-Search Service', sub: 'Blood Group & City' },
              { x: 510, y: 185, w: 175, h: 74, name: 'Blood Inventory Service', sub: 'FEFO & Reservations' },
              { x: 510, y: 310, w: 175, h: 68, name: 'Analytics Engine', sub: 'Demand & Expiry KPIs' },
              { x: 735, y: 72, w: 162, h: 72, name: 'Notification Adapter', sub: 'SMS / Email Relay' },
              { x: 735, y: 310, w: 162, h: 72, name: 'PostgreSQL Repository', sub: 'ACID Persistence' },
            ].map((c) => (
              <g key={c.name}>
                <rect x={c.x} y={c.y} width={c.w} height={c.h} fill="#ffffff" stroke="#0f172a" strokeWidth={1.5} />
                {/* Component Icon */}
                <rect x={c.x + c.w - 22} y={c.y + 8} width={14} height={16} fill="#fff" stroke="#0f172a" strokeWidth={1.1} />
                <rect x={c.x + c.w - 26} y={c.y + 11} width={7} height={4} fill="#fff" stroke="#0f172a" strokeWidth={1} />
                <rect x={c.x + c.w - 26} y={c.y + 17} width={7} height={4} fill="#fff" stroke="#0f172a" strokeWidth={1} />
                <text x={c.x + c.w / 2 - 6} y={c.y + 22} textAnchor="middle" className="text-[9px] font-mono fill-slate-500">
                  «component»
                </text>
                <text x={c.x + c.w / 2} y={c.y + 42} textAnchor="middle" className="text-[11px] font-bold fill-slate-900">
                  {c.name}
                </text>
                <text x={c.x + c.w / 2} y={c.y + 58} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-600">
                  {c.sub}
                </text>
              </g>
            ))}

            {/* Provided / Required Interfaces (Lollipop & Socket) */}
            <line x1={199} y1={222} x2={236} y2={222} stroke="#0f172a" strokeWidth={1.4} />
            <path d="M236,214 A8,8 0 0,1 236,230" fill="none" stroke="#0f172a" strokeWidth={1.4} />
            <circle cx={246} cy={222} r={5} fill="#fff" stroke="#0f172a" strokeWidth={1.4} />
            <line x1={251} y1={222} x2={285} y2={222} stroke="#0f172a" strokeWidth={1.4} />
            <text x={242} y={204} textAnchor="middle" className="text-[9px] font-mono fill-slate-700">IRequestAPI</text>

            {/* Dependencies */}
            <line x1={110} y1={185} x2={283} y2={106} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={375} y1={185} x2={375} y2={142} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={465} y1={222} x2={508} y2={222} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={375} y1={259} x2={375} y2={308} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={465} y1={202} x2={733} y2={114} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={685} y1={240} x2={733} y2={332} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={685} y1={345} x2={733} y2={345} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
            <line x1={465} y1={345} x2={508} y2={345} stroke="#334155" strokeWidth={1.2} strokeDasharray="5,4" markerEnd="url(#depArrow)" />
          </svg>
        );

      case 'deployment':
        return (
          <svg viewBox="0 0 920 480" className="w-full h-auto bg-white">
            {/* Helper: 3D Deployment Node */}
            {[
              { x: 30, y: 120, w: 210, h: 210, title: '«device» Client Devices', sub: 'Hospital PC & Donor Mobile', artifacts: ['«artifact» Web Browser SPA', '«artifact» React Client Bundle'] },
              { x: 340, y: 75, w: 245, h: 300, title: '«device» Application Server', sub: 'Cloud VM / Container Cluster', artifacts: ['«executionEnvironment» Node.js 22', '«artifact» bloodconnect-api.ts', '«artifact» Request & Match Engine'] },
              { x: 675, y: 55, w: 215, h: 155, title: '«device» Database Server', sub: 'Managed PostgreSQL 16', artifacts: ['«artifact» bloodconnect_db', '«artifact» Encrypted Daily Snapshot'] },
              { x: 675, y: 265, w: 215, h: 155, title: '«device» Notification Gateway', sub: 'External SMS & SMTP Cloud', artifacts: ['«artifact» SMS Webhook Relay', '«artifact» SMTP Mailer Service'] },
            ].map((node) => (
              <g key={node.title}>
                {/* 3D Top Face */}
                <polygon
                  points={`${node.x},${node.y} ${node.x + 14},${node.y - 12} ${node.x + node.w + 14},${node.y - 12} ${node.x + node.w},${node.y}`}
                  fill="#e2e8f0"
                  stroke="#0f172a"
                  strokeWidth={1.4}
                />
                {/* 3D Right Face */}
                <polygon
                  points={`${node.x + node.w},${node.y} ${node.x + node.w + 14},${node.y - 12} ${node.x + node.w + 14},${node.y + node.h - 12} ${node.x + node.w},${node.y + node.h}`}
                  fill="#cbd5e1"
                  stroke="#0f172a"
                  strokeWidth={1.4}
                />
                {/* Front Face */}
                <rect x={node.x} y={node.y} width={node.w} height={node.h} fill="#ffffff" stroke="#0f172a" strokeWidth={1.5} />
                <text x={node.x + node.w / 2} y={node.y + 22} textAnchor="middle" className="text-[11px] font-bold fill-slate-900">
                  {node.title}
                </text>
                <text x={node.x + node.w / 2} y={node.y + 38} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-500">
                  {node.sub}
                </text>
                <line x1={node.x + 12} y1={node.y + 48} x2={node.x + node.w - 12} y2={node.y + 48} stroke="#e2e8f0" strokeWidth={1} />
                {node.artifacts.map((art, i) => (
                  <g key={art} transform={`translate(${node.x + 16}, ${node.y + 62 + i * 44})`}>
                    <rect width={node.w - 32} height={34} fill="#f8fafc" stroke="#475569" strokeWidth={1.1} />
                    <text x={(node.w - 32) / 2} y={21} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-800">
                      {art}
                    </text>
                  </g>
                ))}
              </g>
            ))}

            {/* Communication Paths */}
            <line x1={254} y1={220} x2={340} y2={220} stroke="#0f172a" strokeWidth={1.6} />
            <text x={297} y={208} textAnchor="middle" className="text-[9.5px] font-mono fill-red-700">«HTTPS / TLS 1.3»</text>

            <line x1={599} y1={140} x2={675} y2={140} stroke="#0f172a" strokeWidth={1.6} />
            <text x={637} y={128} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-700">«SSL / 5432»</text>

            <line x1={599} y1={325} x2={675} y2={325} stroke="#0f172a" strokeWidth={1.6} />
            <text x={637} y={313} textAnchor="middle" className="text-[9.5px] font-mono fill-slate-700">«REST / TLS»</text>
          </svg>
        );
    }
  };

  return (
    <div className="overflow-auto border border-slate-200 rounded-lg bg-white p-4">
      <div
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'top left',
          width: `${100 / zoom}%`,
        }}
        className="transition-transform duration-150"
      >
        {renderSvg()}
      </div>
    </div>
  );
};
