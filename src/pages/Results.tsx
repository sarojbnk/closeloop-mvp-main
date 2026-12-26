import { useMemo, useState } from 'react';
import {
  CalendarClock,
  Database,
  FileJson,
  FileSpreadsheet,
  FileText,
  ListChecks,
  Send,
  Users,
} from 'lucide-react';
import {
  commitmentsByMeeting,
  formatDate,
  isOverdue,
  meetingById,
  meetings,
} from '@/data/mockData';
import { StatusBadge, TypeBadge, cardClass } from '@/components/ui';
import { CommitmentRow } from '@/pages/Dashboard';
import { useMeetingSource } from '@/state/meetingSource';
import { exportMeetingCsv, exportMeetingJson } from '@/lib/exportMeeting';

export default function Results() {
  const today = useMemo(() => new Date(), []);
  const { source, submitted, useDemo } = useMeetingSource();
  const isSubmitted = source === 'submitted' && submitted !== null;
  const [demoId, setDemoId] = useState(meetings[0].meeting_id);
  const activeId = isSubmitted && submitted ? submitted.meeting_id : demoId;
  const meeting = isSubmitted && submitted ? submitted : meetingById(demoId);
  const items = isSubmitted ? submitted?.commitments ?? [] : commitmentsByMeeting(demoId);

  const grouped = useMemo(
    () => ({
      actions: items.filter((c) => c.commitment_type === 'Action Item'),
      decisions: items.filter((c) => c.commitment_type === 'Decision'),
      risks: items.filter((c) => c.commitment_type === 'Risk'),
      dependencies: items.filter((c) => c.commitment_type === 'Dependency'),
    }),
    [items]
  );

  const tabs = [
    { key: 'actions' as const, label: 'Actions', count: grouped.actions.length },
    { key: 'decisions' as const, label: 'Decisions', count: grouped.decisions.length },
    { key: 'risks' as const, label: 'Risks', count: grouped.risks.length },
    { key: 'dependencies' as const, label: 'Dependencies', count: grouped.dependencies.length },
    { key: 'all' as const, label: 'All', count: items.length },
  ];
  const [tab, setTab] = useState<(typeof tabs)[number]['key']>('all');

  const visible = tab === 'all' ? items : grouped[tab];

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
          <ListChecks className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Meeting Results</h1>
          <p className="mt-1 text-slate-600">
            Extracted commitments, owners, deadlines and risks for each meeting.
          </p>
        </div>
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 ${
            isSubmitted
              ? 'bg-teal-500/10 text-teal-700 ring-teal-500/30'
              : 'bg-navy-50 text-navy-800 ring-navy-200'
          }`}
        >
          {isSubmitted ? (
            <Send className="h-3.5 w-3.5 text-teal-600" />
          ) : (
            <Database className="h-3.5 w-3.5 text-teal-600" />
          )}
          {isSubmitted ? 'Submitted meeting' : 'Demo data'}
        </span>
        <span className="ml-auto inline-flex items-center gap-2">
          <button
            onClick={() => exportMeetingCsv(meeting, items)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <FileSpreadsheet className="h-4 w-4 text-teal-600" />
            Export CSV
          </button>
          <button
            onClick={() => exportMeetingJson(meeting, items)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-teal-500/30"
          >
            <FileJson className="h-4 w-4 text-teal-600" />
            Export JSON
          </button>
        </span>
      </div>

      <p className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
        {isSubmitted ? (
          <Send className="h-4 w-4 shrink-0 text-teal-600" />
        ) : (
          <Database className="h-4 w-4 shrink-0 text-teal-600" />
        )}
        {isSubmitted ? (
          <>
            Showing the meeting extracted by n8n. {items.length} commitment(s) were returned.
          </>
        ) : (
          <>
            Currently using local demo data. Google Sheets integration will be
            added later.
          </>
        )}
      </p>

      {isSubmitted ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-100 px-5 py-4 text-sm">
          <span className="text-slate-600">
            Viewing your submitted meeting. Switch back to the four demo
            meetings any time.
          </span>
          <button
            onClick={useDemo}
            className="inline-flex items-center gap-1.5 rounded-lg bg-navy-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-navy-900"
          >
            <CalendarClock className="h-3.5 w-3.5" />
            Use sample meeting
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {meetings.map((m) => (
          <button
            key={m.meeting_id}
            onClick={() => {
              setDemoId(m.meeting_id);
              useDemo();
            }}
            className={`${cardClass} p-4 text-left transition hover:shadow-md ${
              m.meeting_id === demoId
                ? 'ring-2 ring-teal-500'
                : 'opacity-80 hover:opacity-100'
            }`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              {m.meeting_id}
            </p>
            <p className="mt-1 line-clamp-2 text-sm font-semibold">{m.meeting_title}</p>
            <p className="mt-1 text-xs text-slate-500">
              {formatDate(m.meeting_date)}
            </p>
          </button>
        ))}
        </div>
      )}

      <div className={`${cardClass} p-6 sm:p-8`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
              {meeting.meeting_type}
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight">
              {meeting.meeting_title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {formatDate(meeting.meeting_date)} at {meeting.meeting_time}
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-navy-50 px-4 py-3 text-sm text-navy-800">
            <Users className="h-4 w-4 shrink-0" />
            {meeting.participants.join(', ')}
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-navy-800">
            <FileText className="h-3.5 w-3.5" />
            Raw Notes
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {meeting.raw_notes}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {tabs.map(({ key, label, count }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`rounded-lg px-3.5 py-1.5 text-sm font-semibold transition ${
                tab === key
                  ? 'bg-navy-950 text-white'
                  : 'bg-slate-100 text-navy-800 hover:bg-slate-200'
              }`}
            >
              {label}
              <span
                className={`ml-1.5 text-xs ${tab === key ? 'text-teal-300' : 'text-slate-500'}`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200">
          {visible.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-500">
              No items in this category for this meeting.
            </p>
          ) : (
            visible.map((c) => <CommitmentRow key={c.id} c={c} today={today} />)
          )}
        </div>
      </div>

      {!isSubmitted && (
        <section>
          <h2 className="text-xl font-bold tracking-tight">Detail Table</h2>
        <div className={`${cardClass} mt-4 overflow-x-auto`}>
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-navy-800">
                <th className="px-5 py-3 font-semibold">Commitment</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Owner</th>
                <th className="px-5 py-3 font-semibold">Due</th>
                <th className="px-5 py-3 font-semibold">Risk / Dependency</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((c) => (
                <tr
                  key={c.id}
                  className={
                    isOverdue(c, today) ? 'bg-rose-50/60' : 'hover:bg-slate-50'
                  }
                >
                  <td className="max-w-xs px-5 py-3 font-medium text-navy-950">
                    {c.commitment}
                    <p className="mt-0.5 text-xs font-normal text-slate-500">
                      Evidence: {c.evidence_required || '—'}
                    </p>
                  </td>
                  <td className="px-5 py-3">
                    <TypeBadge type={c.commitment_type} />
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {c.owner || (
                      <span className="font-semibold text-amber-700">Unassigned</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {formatDate(c.due_date)}
                  </td>
                  <td className="max-w-[16rem] px-5 py-3 text-slate-600">
                    {c.risk_or_dependency || '—'}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge status={c.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        </section>
      )}
    </div>
  );
}
