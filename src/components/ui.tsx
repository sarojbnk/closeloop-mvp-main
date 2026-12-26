import type { CommitmentStatus, CommitmentType } from '@/data/mockData';

export const typeBadge: Record<CommitmentType, string> = {
  'Action Item': 'bg-teal-500/10 text-teal-700 ring-1 ring-teal-500/30',
  Decision: 'bg-navy-500/10 text-navy-700 ring-1 ring-navy-500/30',
  Risk: 'bg-amber-500/10 text-amber-700 ring-1 ring-amber-500/30',
  Dependency: 'bg-violet-500/10 text-violet-700 ring-1 ring-violet-500/30',
};

export const statusBadge: Record<CommitmentStatus, string> = {
  Completed: 'bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/30',
  'In Progress': 'bg-sky-500/10 text-sky-700 ring-1 ring-sky-500/30',
  'Not Started': 'bg-slate-500/10 text-slate-600 ring-1 ring-slate-500/30',
  Blocked: 'bg-rose-500/10 text-rose-700 ring-1 ring-rose-500/30',
};

export function TypeBadge({ type }: { type: CommitmentType }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${typeBadge[type]}`}
    >
      {type}
    </span>
  );
}

export function StatusBadge({ status }: { status: CommitmentStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${statusBadge[status]}`}
    >
      {status}
    </span>
  );
}

export const cardClass =
  'rounded-2xl border border-slate-200 bg-white shadow-sm';

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:cursor-not-allowed disabled:opacity-60';

export const btnSecondary =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-navy-900 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500/30 disabled:cursor-not-allowed disabled:opacity-60';

export const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy-950 placeholder-slate-400 transition focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/25';

export const labelClass =
  'mb-1.5 block text-xs font-semibold uppercase tracking-wide text-navy-800';
