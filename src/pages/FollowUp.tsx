import { useMemo } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  Repeat,
  UserX,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  commitments,
  commitmentsByMeeting,
  formatDate,
  isOverdue,
  meetingById,
  type Commitment,
} from '@/data/mockData';
import { StatusBadge, TypeBadge, cardClass } from '@/components/ui';
import { CommitmentRow } from '@/pages/Dashboard';

function SectionCard({
  icon: Icon,
  title,
  description,
  count,
  children,
}: {
  icon: typeof AlertTriangle;
  title: string;
  description: string;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <section className={`${cardClass} p-6`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-950 text-white">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-bold">{title}</h2>
            <p className="text-sm text-slate-500">{description}</p>
          </div>
        </div>
        <span className="rounded-full bg-rose-500/10 px-3 py-1 text-sm font-bold text-rose-700 ring-1 ring-rose-500/30">
          {count}
        </span>
      </div>
      <div className="mt-5 divide-y divide-slate-100 rounded-xl border border-slate-200">
        {children}
      </div>
    </section>
  );
}

function AttentionItem({ c, today }: { c: Commitment; today: Date }) {
  const meeting = meetingById(c.meeting_id);
  return (
    <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="font-medium text-navy-950">{c.commitment}</p>
        <p className="mt-1 text-xs text-slate-500">
          {c.meeting_id} · {meeting.meeting_title} · Due {formatDate(c.due_date)}
        </p>
        <p className="mt-1 text-xs font-medium text-rose-600">
          {c.risk_or_dependency || 'Needs owner or evidence to close out'}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
        <TypeBadge type={c.commitment_type} />
        <StatusBadge status={c.status} />
      </div>
    </div>
  );
}

export default function FollowUp() {
  const today = useMemo(() => new Date(), []);

  const overdue = commitments.filter((c) => isOverdue(c, today));
  const openRisks = commitments.filter(
    (c) => c.commitment_type === 'Risk' && c.status !== 'Completed'
  );
  const unassigned = commitments.filter((c) => !c.owner);

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
          <Repeat className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Follow-up</h1>
          <p className="mt-1 text-slate-600">
            Everything that needs a nudge: overdue work, open risks and gaps in
            ownership.
          </p>
        </div>
      </div>

      <SectionCard
        icon={CalendarClock}
        title="Overdue Commitments"
        description="Past due date and not yet completed"
        count={overdue.length}
      >
        {overdue.length === 0 ? (
          <p className="px-5 py-8 text-center text-sm text-slate-500">
            Nothing overdue. Well kept.
          </p>
        ) : (
          overdue.map((c) => <CommitmentRow key={c.id} c={c} today={today} />)
        )}
      </SectionCard>

      <SectionCard
        icon={AlertTriangle}
        title="Unresolved Risks"
        description="Open risks with no mitigation evidence yet"
        count={openRisks.length}
      >
        {openRisks.map((c) => (
          <AttentionItem key={c.id} c={c} today={today} />
        ))}
      </SectionCard>

      <SectionCard
        icon={UserX}
        title="Needs an Owner"
        description="Commitments without a responsible person"
        count={unassigned.length}
      >
        {unassigned.map((c) => (
          <AttentionItem key={c.id} c={c} today={today} />
        ))}
      </SectionCard>

      <Link
        to="/results"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
      >
        Jump into meeting results
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
