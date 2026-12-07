/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Activity,
  Bell,
  BookOpen,
  CalendarRange,
  DollarSign,
  Droplets,
  Layers,
  Menu,
  Users,
  X,
} from 'lucide-react';
import { BloodConnectProvider } from './context/BloodConnectContext';
import { DashboardDispatchView } from './components/DashboardDispatchView';
import { DonorRegistryView } from './components/DonorRegistryView';
import { BloodBankView } from './components/BloodBankView';
import { AlertsGovernanceView } from './components/AlertsGovernanceView';
import { RequirementsScopeView } from './components/RequirementsScopeView';
import { SystemModelsQaView } from './components/SystemModelsQaView';
import { DeliveryAgileView } from './components/DeliveryAgileView';
import { FinancialOperationsView } from './components/FinancialOperationsView';

type WorkspaceSection =
  | 'dispatch'
  | 'donors'
  | 'inventory'
  | 'governance'
  | 'requirements'
  | 'models-qa'
  | 'delivery'
  | 'finance';

interface NavItem {
  id: WorkspaceSection;
  label: string;
  sublabel: string;
  group: 'Operations' | 'Engineering & Planning';
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: 'dispatch',
    label: 'Dashboard & Dispatch',
    sublabel: 'Requests · Supply vs Demand',
    group: 'Operations',
    icon: Activity,
  },
  {
    id: 'donors',
    label: 'Donor Registry',
    sublabel: 'Geo-Search · Availability',
    group: 'Operations',
    icon: Users,
  },
  {
    id: 'inventory',
    label: 'Blood Bank & Donations',
    sublabel: 'Component Stock · FEFO',
    group: 'Operations',
    icon: Droplets,
  },
  {
    id: 'governance',
    label: 'Alerts & Governance',
    sublabel: 'Notifications · RBAC · Audit',
    group: 'Operations',
    icon: Bell,
  },
  {
    id: 'requirements',
    label: 'Requirements & Scope',
    sublabel: 'Feasibility · SRS · Actors',
    group: 'Engineering & Planning',
    icon: BookOpen,
  },
  {
    id: 'models-qa',
    label: 'System Models & QA',
    sublabel: '7 UML Diagrams · Test Matrix',
    group: 'Engineering & Planning',
    icon: Layers,
  },
  {
    id: 'delivery',
    label: 'Delivery & Agile Sprints',
    sublabel: 'WBS · Gantt · Scrum · Risks',
    group: 'Engineering & Planning',
    icon: CalendarRange,
  },
  {
    id: 'finance',
    label: 'Budget & Financial Control',
    sublabel: 'Cost Baseline · EVM · S-Curve',
    group: 'Engineering & Planning',
    icon: DollarSign,
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('dispatch');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((n) => n.id === activeSection) ?? NAV_ITEMS[0];

  const renderContent = () => {
    switch (activeSection) {
      case 'dispatch':
        return <DashboardDispatchView />;
      case 'donors':
        return <DonorRegistryView />;
      case 'inventory':
        return <BloodBankView />;
      case 'governance':
        return <AlertsGovernanceView />;
      case 'requirements':
        return <RequirementsScopeView />;
      case 'models-qa':
        return <SystemModelsQaView />;
      case 'delivery':
        return <DeliveryAgileView />;
      case 'finance':
        return <FinancialOperationsView />;
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-slate-200">
        <div className="text-lg font-bold tracking-tight text-slate-900">BloodConnect</div>
        <p className="text-[11px] text-slate-500 mt-0.5">
          Emergency Donor &amp; Blood Bank Platform
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Primary Workspace">
        {(['Operations', 'Engineering & Planning'] as const).map((groupName) => (
          <div key={groupName} className="space-y-1">
            <p className="px-2.5 text-[11px] font-semibold text-slate-400">{groupName}</p>
            {NAV_ITEMS.filter((item) => item.group === groupName).map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-start gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors ${
                    isActive
                      ? 'bg-red-50 text-red-900'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isActive ? 'text-red-600' : 'text-slate-400'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{item.label}</div>
                    <div className="text-[11px] text-slate-500 truncate">{item.sublabel}</div>
                  </div>
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="px-5 py-3.5 border-t border-slate-200 text-[11px] text-slate-500">
        BloodConnect Coordination System
      </div>
    </div>
  );

  return (
    <BloodConnectProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 flex">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen">
          <SidebarContent />
        </aside>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className="relative w-72 max-w-[85vw] bg-white h-full border-r border-slate-200 z-10">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-slate-900"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* Main Content Shell */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Breadcrumb Header */}
          <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-20">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-1.5 rounded-md border border-slate-200 text-slate-700"
                aria-label="Open navigation menu"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="text-xs text-slate-500 truncate">
                <span className="font-medium text-slate-700">BloodConnect</span>
                <span className="mx-1.5" aria-hidden="true">/</span>
                <span className="font-semibold text-slate-900">{currentNav.label}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveSection(activeSection === 'dispatch' ? 'inventory' : 'dispatch')
                }
                className="px-3.5 py-1.5 text-xs font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors whitespace-nowrap shrink-0"
              >
                {activeSection === 'dispatch' ? 'Blood Bank Stock' : 'Emergency Dispatch'}
              </button>
            </div>
          </header>

          {/* Main Viewport */}
          <main className="flex-1 p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderContent()}
          </main>
        </div>
      </div>
    </BloodConnectProvider>
  );
}
