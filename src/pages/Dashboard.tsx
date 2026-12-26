import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Database,
  ExternalLink,
  UserX,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  commitments,
  dashboardSummary,
  formatDate,
  isOverdue,
  meetings,
  type Commitment,
} from '@/data/mockData';
import { StatusBadge, TypeBadge, cardClass } from '@/components/ui';

function SummaryCard({
  icon: Icon,
  label,
  value,
  tone,
  to,
}: {
  icon: typeof ClipboardList;
  label: string;
  value: number;
  tone: string;
  to: string;
}) {
  return (
    <Link
      to={to}
      className={`${cardClass} block p-6 transition hover:-translate-y-1 hover:shadow-lg`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-3xl font-bold tracking-tight">{value}</span>
      </div>
      <p className="mt-4 text-sm font-medium text-slate-600">{label}</p>
    </Link>
  );
}

export function CommitmentRow({ c, today }: { c: Commitment; today: Date }) {
  const overdue = isOverdue(c, today);
  return (
    <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="truncate font-medium text-navy-950">{c.commitment}</p>
        <p className="mt-1 text-xs text-slate-500">
          {c.meeting_id} · {c.evidence_required || 'No evidence defined'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
        <TypeBadge type={c.commitment_type} />
        <StatusBadge status={c.status} />
        {overdue && (
          <span className="inline-flex rounded-full bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-500/30">
            Overdue
          </span>
        )}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const today = useMemo(() => new Date(), []);
  const [recentShown, setRecentShown] = useState(6);

  const recent = useMemo(
    () =>
      [...commitments]
        .sort((a, b) => new Date(b.due_date).getTime() - new Date(a.due_date).getTime())
        .slice(0, recentShown),
    [recentShown]
  );

  return (
    <div className="animate-fade-up space-y-8">
      <div className="rounded-3xl bg-navy-950 px-6 py-10 text-white sm:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-300">
          Execution Overview
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Close the loop on every commitment
        </h1>
        <p className="mt-3 max-w-2xl text-navy-100">
          Track what was decided, who owns it, and when it is due — across all{' '}
          {meetings.length} meetings on record.
        </p>
        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-3.5 py-1.5 text-xs font-medium text-teal-200 ring-1 ring-teal-400/30">
          <Database className="h-3.5 w-3.5" />
          Demo data
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          icon={ClipboardList}
          label="Total Commitments"
          value={dashboardSummary.total}
          tone="bg-teal-500/10 text-teal-700"
          to="/results"
        />
        <SummaryCard
          icon={CalendarClock}
          label="Overdue Items"
          value={dashboardSummary.overdue}
          tone="bg-rose-500/10 text-rose-700"
          to="/follow-up"
        />
        <SummaryCard
          icon={UserX}
          label="Unassigned Items"
          value={dashboardSummary.unassigned}
          tone="bg-amber-500/10 text-amber-700"
          to="/follow-up"
        />
        <SummaryCard
          icon={AlertTriangle}
          label="Open Risks"
          value={dashboardSummary.openRisks}
          tone="bg-navy-500/10 text-navy-700"
          to="/follow-up"
        />
      </div>

      <p className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
        <Database className="h-4 w-4 shrink-0 text-teal-600" />
        Currently using local demo data. Google Sheets integration will be added
        later.
      </p>

      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold tracking-tight">
            Commitments Needing Attention
          </h2>
          <Link
            to="/results"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
          >
            View all results
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className={`${cardClass} mt-4 divide-y divide-slate-100`}>
          {recent.map((c) => (
            <CommitmentRow key={c.id} c={c} today={today} />
          ))}
        </div>
        {recentShown < commitments.length && (
          <div className="mt-4 text-center">
            <button
              onClick={() => setRecentShown((n) => n + 6)}
              className="rounded-lg px-4 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-500/10"
            >
              Show more
            </button>
          </div>
        )}
      </section>

      <section className="grid gap-5 sm:grid-cols-2">
        {meetings.slice(0, 2).map((m) => (
          <Link
            key={m.meeting_id}
            to="/results"
            className={`${cardClass} flex items-start gap-4 p-6 transition hover:-translate-y-1 hover:shadow-lg`}
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-950 text-white">
              <CheckCircle2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {m.meeting_id} · {m.meeting_type}
              </p>
              <p className="mt-1 truncate font-bold">{m.meeting_title}</p>
              <p className="mt-1 text-sm text-slate-500">
                {formatDate(m.meeting_date)} at {m.meeting_time} ·{' '}
                {m.participants.length} participants
              </p>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
