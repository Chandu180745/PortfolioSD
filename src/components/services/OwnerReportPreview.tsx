import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, FileSpreadsheet, ShieldCheck, Clock } from 'lucide-react';
import { ILLUSTRATIVE_OWNER_REPORT } from '@/data/propertyManagement';
import { cn } from '@/lib/utils';

type ReportTab = 'statement' | 'pending' | 'governance';

export const OwnerReportPreview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ReportTab>('statement');
  const { summary, lineItems, pendingItems } = ILLUSTRATIVE_OWNER_REPORT;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <div id="owner-report-preview" className="liquid-glass-white overflow-hidden text-[#0E2821]">
      {/* Mandatory Illustrative Disclaimer Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173F35]/20 bg-[#173F35] px-5 py-3 text-[#FFFFFF]">
        <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#D8E7E0] uppercase">
          {ILLUSTRATIVE_OWNER_REPORT.bannerNote}
        </span>
        <span className="font-mono-tech text-[10px] tracking-[0.18em] text-[#C2D6CD] uppercase">
          SAMPLE OWNER INTERFACE
        </span>
      </div>

      {/* Header Info & View Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#173F35]/15 p-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono-tech text-[10px] font-medium tracking-[0.2em] text-[#265E50] uppercase">
            {ILLUSTRATIVE_OWNER_REPORT.statementPeriod}
          </p>
          <h3 className="mt-1 font-display text-2xl font-medium text-[#0E2821] sm:text-3xl">
            {ILLUSTRATIVE_OWNER_REPORT.propertyLabel}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'statement', label: 'Financial Ledger' },
              { id: 'pending', label: 'Updates & Approvals' },
              { id: 'governance', label: 'Verification Rules' },
            ] as const
          ).map((tab) => {
            const active = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative overflow-hidden border px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.18em] uppercase transition-colors',
                  active
                    ? 'border-[#173F35] text-[#FFFFFF]'
                    : 'border-[#173F35]/25 bg-[#FFFFFF] text-[#173F35] hover:border-[#173F35]'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="owner-report-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#173F35]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Key Metric Strip */}
      <div className="grid grid-cols-2 border-b border-[#173F35]/15 sm:grid-cols-3 xl:grid-cols-6">
        {[
          { label: 'Rent Received', value: formatINR(summary.rentReceived), accent: false },
          { label: 'Rent Pending', value: formatINR(summary.rentPending), accent: false },
          { label: 'Management Fee', value: formatINR(summary.managementFee), accent: false },
          {
            label: 'Maintenance Expenses',
            value: formatINR(summary.approvedMaintenanceExpenses),
            accent: false,
          },
          {
            label: 'Other Approved',
            value: formatINR(summary.otherApprovedExpenses),
            accent: false,
          },
          {
            label: 'Net Owner Settlement',
            value: formatINR(summary.netOwnerSettlement),
            accent: true,
          },
        ].map((metric, idx) => (
          <div
            key={metric.label}
            className={cn(
              'border-r border-b border-[#173F35]/15 p-4 last:border-r-0 xl:border-b-0',
              metric.accent
                ? 'bg-[#173F35] text-[#FFFFFF]'
                : idx % 2 === 0
                  ? 'bg-[#FFFFFF]'
                  : 'bg-[#FFFFFF]'
            )}
          >
            <p
              className={cn(
                'font-mono-tech text-[9px] tracking-[0.16em] uppercase',
                metric.accent ? 'text-[#C2D6CD]' : 'text-[#265E50]'
              )}
            >
              {metric.label}
            </p>
            <p className="mt-2 font-display text-2xl font-semibold">{metric.value}</p>
          </div>
        ))}
      </div>

      {/* Visual Composition Breakdown Bar (Illustrative Allocation) */}
      <div className="border-b border-[#173F35]/15 bg-[#F4F8F6] px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono-tech uppercase text-[#265E50]">
          <span>Illustrative Receipt Allocation</span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[#0E2821]" /> Net Owner Settlement
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[#173F35]" /> Approved Maintenance
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 bg-[#265E50]" /> Management &amp; Other
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex h-2.5 w-full overflow-hidden bg-[#D8E7E0]">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: `${Math.round((summary.netOwnerSettlement / summary.rentReceived) * 100)}%`,
              transformOrigin: 'left center',
            }}
            className="h-full bg-[#0E2821]"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            style={{
              width: `${Math.round((summary.approvedMaintenanceExpenses / summary.rentReceived) * 100)}%`,
              transformOrigin: 'left center',
            }}
            className="h-full bg-[#173F35]"
          />
          <div className="h-full flex-1 bg-[#C2D6CD]" />
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          {activeTab === 'statement' && (
            <motion.div
              key="statement"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              <div className="space-y-3 md:hidden">
                {lineItems.map((item) => (
                  <div
                    key={item.description}
                    className="border border-[#173F35]/15 bg-[#FFFFFF] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[10px] text-[#173F35] uppercase">
                        {item.date} · {item.approvalRef}
                      </span>
                      <span
                        className={cn(
                          'font-mono-tech text-xs font-semibold',
                          item.type === 'credit' ? 'text-[#173F35]' : 'text-[#0E2821]'
                        )}
                      >
                        {item.amount}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-[#0E2821]">{item.category}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#173F35]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[600px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#173F35]/20 font-mono-tech text-[10px] tracking-[0.18em] text-[#265E50] uppercase">
                      <th className="pr-4 pb-3">Cycle</th>
                      <th className="pr-4 pb-3">Entry Category</th>
                      <th className="pr-4 pb-3">Description</th>
                      <th className="pr-4 pb-3">Authorisation</th>
                      <th className="pb-3 text-right">Amount (INR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#173F35]/12">
                    {lineItems.map((item) => (
                      <tr key={item.description} className="transition-colors hover:bg-[#EBF2EE]/50">
                        <td className="py-3.5 pr-4 font-mono-tech text-xs text-[#173F35]">
                          {item.date}
                        </td>
                        <td className="py-3.5 pr-4 font-medium text-[#0E2821]">{item.category}</td>
                        <td className="py-3.5 pr-4 text-[#173F35]">{item.description}</td>
                        <td className="py-3.5 pr-4">
                          <span className="border border-[#173F35]/20 bg-[#EBF2EE] px-2 py-0.5 font-mono-tech text-[10px] text-[#173F35]">
                            {item.approvalRef}
                          </span>
                        </td>
                        <td
                          className={cn(
                            'py-3.5 text-right font-mono-tech text-xs font-semibold',
                            item.type === 'credit' ? 'text-[#173F35]' : 'text-[#0E2821]'
                          )}
                        >
                          {item.amount}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'pending' && (
            <motion.div
              key="pending"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              {pendingItems.map((item, idx) => (
                <div key={item} className="liquid-glass-sage p-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                    <Clock className="h-3.5 w-3.5 text-[#173F35]" />
                    <span>Record 0{idx + 1}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0E2821]">{item}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'governance' && (
            <motion.div
              key="governance"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-3"
            >
              <div className="liquid-glass-sage p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                  <ShieldCheck className="h-4 w-4 text-[#173F35]" />
                  <span>Rent &amp; Deposit Handling</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#173F35]">
                  Once the management agreement is signed, SD Consulting collects monthly rent and
                  maintains security deposits end-to-end for hassle-free ownership.
                </p>
              </div>
              <div className="liquid-glass-sage p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                  <CheckCircle2 className="h-4 w-4 text-[#173F35]" />
                  <span>Reconciliation Standard</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#173F35]">
                  No payment screenshot alone is treated as verified receipt; actual rent credits
                  require proper reconciliation prior to settlement.
                </p>
              </div>
              <div className="liquid-glass-white p-4">
                <div className="flex items-center gap-2 font-mono-tech text-[10px] font-medium tracking-[0.18em] text-[#173F35] uppercase">
                  <FileSpreadsheet className="h-4 w-4 text-[#173F35]" />
                  <span>Scheduled Owner Settlement</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#173F35]">
                  Statements, supporting invoices, and net rental proceeds are reconciled and
                  settled cleanly to the owner every month per the management agreement.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
