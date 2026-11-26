import { useMemo, useState } from 'react';
import {
  Wrench,
  ChevronDown,
  ChevronRight,
  CircleDashed,
  CheckCircle2,
  XCircle,
  PauseCircle,
  ClipboardList,
  Info,
} from 'lucide-react';
import {
  engineeringPracticeHighlights,
  testCases,
  testingConcepts,
  type TestCase,
  type TestCaseStatus,
} from '@/data/portfolio';

const tabs = ['NestIQ', 'OriginX', 'API Testing', 'Authentication'] as const;

const statusStyles: Record<TestCaseStatus, { badge: string; icon: typeof CheckCircle2 }> = {
  Passed: { badge: 'bg-emerald2-500/15 text-emerald2-300 border-emerald2-500/40', icon: CheckCircle2 },
  Failed: { badge: 'bg-red-500/15 text-red-300 border-red-500/40', icon: XCircle },
  Pending: { badge: 'bg-amber-400/15 text-amber-300 border-amber-400/40', icon: PauseCircle },
  'Not Executed': { badge: 'bg-forest-500/40 text-ink-soft border-line', icon: CircleDashed },
};

function StatusBadge({ status }: { status: TestCaseStatus }) {
  const { badge, icon: Icon } = statusStyles[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${badge}`}>
      <Icon size={12} />
      {status}
    </span>
  );
}

export function EngineeringPractices() {
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState<(typeof tabs)[number]>('NestIQ');
  const [selected, setSelected] = useState<TestCase | null>(null);

  const filtered = useMemo(() => testCases.filter((tc) => tc.category === tab), [tab]);

  return (
    <div className="mt-8 rounded-2xl card-surface p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald2-400">
            Engineering &amp; Validation Practices
          </p>
          <h3 className="mt-2 text-xl sm:text-2xl font-bold text-ink">
            How I Build, Debug &amp; Validate Software
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            Beyond writing features, I verify API contracts, input boundaries, database persistence, and expected
            versus actual outputs across projects.
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-line bg-forest-700/60 px-3 py-1.5 font-mono text-xs text-emerald2-300">
          <Wrench size={14} />
          Project Validation
        </span>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {engineeringPracticeHighlights.map((item) => (
          <div key={item.title} className="rounded-xl border border-line bg-forest-800/50 p-4">
            <h4 className="text-sm font-semibold text-ink">{item.title}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {testingConcepts.map((c) => (
          <span
            key={c}
            className="rounded-full border border-line bg-forest-700/40 px-3 py-1 text-xs font-medium text-ink-soft"
          >
            {c}
          </span>
        ))}
      </div>

      {/* Optional collapsible sample validation cases */}
      <div className="mt-6 border-t border-line pt-5">
        <button
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-2 rounded-lg border border-line bg-forest-800/70 px-4 py-2 text-xs font-mono font-medium text-emerald2-300
            transition-colors hover:border-emerald2-500/50 hover:bg-forest-700/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
        >
          <ChevronDown size={14} className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`} />
          {expanded ? 'Hide Sample Validation Scenarios' : `Inspect Sample Validation Scenarios (${testCases.length} Prepared)`}
        </button>

        {expanded && (
          <div className="mt-5 overflow-hidden rounded-xl border border-line bg-forest-900/60">
            <div className="flex gap-1 overflow-x-auto no-scrollbar border-b border-line bg-forest-900/80 px-3 sm:px-4" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => {
                    setTab(t);
                    setSelected(null);
                  }}
                  className={`relative shrink-0 px-3.5 py-2.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500 ${
                    tab === t ? 'text-emerald2-400' : 'text-ink-soft hover:text-ink'
                  }`}
                >
                  {t}
                  {tab === t && <span className="absolute inset-x-2.5 bottom-0 h-0.5 rounded-full bg-emerald2-500" />}
                </button>
              ))}
            </div>

            <div className="space-y-2 p-4">
              {filtered.map((tc) => (
                <button
                  key={tc.id}
                  onClick={() => setSelected(tc)}
                  className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-3 rounded-lg border border-line bg-forest-800/50 px-3.5 py-2.5 text-left
                    transition-colors hover:border-emerald2-500/40 hover:bg-forest-700/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500 sm:grid-cols-[64px_1fr_auto]"
                >
                  <span className="font-mono text-xs font-semibold text-emerald2-400">{tc.id}</span>
                  <span className="min-w-0">
                    <span className="block truncate text-xs sm:text-sm font-medium text-ink">{tc.scenario}</span>
                    <span className="block font-mono text-[11px] text-ink-faint">{tc.module}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="hidden sm:inline-flex">
                      <StatusBadge status={tc.status} />
                    </span>
                    <ChevronRight size={15} className="text-ink-faint" />
                  </span>
                </button>
              ))}
            </div>

            <p className="border-t border-line px-4 py-3 flex items-start gap-2 text-[11px] leading-relaxed text-ink-faint">
              <Info size={13} className="mt-0.5 shrink-0 text-emerald2-500" />
              Prepared illustrative validation scenarios — honestly marked Not Executed; structured manual validation prep only, with no automated test-framework claims.
            </p>
          </div>
        )}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-forest-950/80 backdrop-blur-sm sm:items-center sm:px-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-2xl rounded-t-2xl sm:rounded-2xl card-surface shadow-2xl shadow-black/50 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-line bg-forest-800/95 backdrop-blur px-6 py-4">
              <div className="flex items-center gap-3">
                <ClipboardList size={19} className="text-emerald2-400" />
                <div>
                  <p className="font-mono text-sm font-semibold text-emerald2-400">{selected.id}</p>
                  <p className="text-xs text-ink-faint">
                    {selected.category} · {selected.module}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink-soft hover:bg-forest-600 hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald2-500"
              >
                Close
              </button>
            </div>
            <div className="space-y-4 px-6 py-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">Scenario</p>
                <p className="mt-1 text-sm sm:text-base font-medium text-ink">{selected.scenario}</p>
              </div>
              {(
                [
                  ['Test Input', selected.input],
                  ['Expected Result', selected.expected],
                  ['Actual Result', selected.actual],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">{label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{value}</p>
                </div>
              ))}
              <div className="flex items-center justify-between rounded-xl border border-line bg-forest-800/60 px-4 py-3">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">Execution Status</p>
                  <div className="mt-1.5">
                    <StatusBadge status={selected.status} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[11px] uppercase tracking-widest text-ink-faint">Priority</p>
                  <p className="mt-1.5 font-mono text-sm text-ink">{selected.priority}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
