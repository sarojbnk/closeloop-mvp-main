import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarPlus,
  FlaskConical,
  Loader2,
  Sparkles,
} from 'lucide-react';
import {
  btnPrimary,
  btnSecondary,
  cardClass,
  inputClass,
  labelClass,
} from '@/components/ui';
import { useMeetingSource } from '@/state/meetingSource';
import type { Commitment, SubmittedMeeting } from '@/data/mockData';

const MEETING_TYPES = [
  'Planning',
  'Standup',
  'Incident Review',
  'Retrospective',
  'Governance',
  'Client / Vendor',
];

export default function SubmitMeeting() {
  const navigate = useNavigate();
  const [analyzing, setAnalyzing] = useState(false);
  const [form, setForm] = useState({
    meeting_title: '',
    meeting_date: '',
    meeting_time: '',
    participants: '',
    meeting_type: MEETING_TYPES[0],
    raw_notes: '',
  });

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [key]: e.target.value });

  const { setSubmitted, useDemo } = useMeetingSource();

  const analyze = async () => {
    setAnalyzing(true);
    try {
      const apiUrl = import.meta.env.VITE_CLOSELOOP_API_URL;
      if (!apiUrl) throw new Error('VITE_CLOSELOOP_API_URL is not configured');
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meeting_title: form.meeting_title.trim(),
          meeting_date: form.meeting_date || new Date().toISOString().slice(0, 10),
          meeting_time: form.meeting_time || '00:00',
          participants: form.participants,
          meeting_type: form.meeting_type,
          raw_notes: form.raw_notes.trim(),
        }),
      });
      if (!response.ok) throw new Error(`n8n returned ${response.status}`);
      const result = await response.json();
      const commitments: Commitment[] = (result.commitments ?? []).map(
        (item: Omit<Commitment, 'id' | 'meeting_id'>, index: number) => ({
          ...item,
          id: `submitted-${index + 1}`,
          meeting_id: result.meeting_id,
          due_date: item.due_date ?? '',
          follow_up_date: item.follow_up_date ?? '',
        })
      );
      const submitted: SubmittedMeeting = {
        meeting_id: result.meeting_id,
        meeting_title: form.meeting_title.trim(),
        meeting_date: form.meeting_date || new Date().toISOString().slice(0, 10),
        meeting_time: form.meeting_time || '00:00',
        participants: form.participants.split(',').map((p) => p.trim()).filter(Boolean),
        meeting_type: form.meeting_type,
        raw_notes: form.raw_notes.trim(),
        meeting_summary: result.meeting_summary ?? '',
        commitments,
      };
      setSubmitted(submitted);
      navigate('/results');
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Unable to analyze meeting');
    } finally {
      setAnalyzing(false);
    }
  };

  const analyzeSample = () => {
    useDemo();
    navigate('/results');
  };

  const canAnalyze = form.meeting_title.trim() !== '' && form.raw_notes.trim() !== '';

  return (
    <div className="animate-fade-up mx-auto max-w-3xl">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500/10 text-teal-700">
          <CalendarPlus className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Submit a Meeting</h1>
          <p className="mt-1 text-slate-600">
            Capture the raw notes; CloseLoop turns them into tracked commitments.
          </p>
        </div>
      </div>

      <div className={`${cardClass} mt-8 p-6 sm:p-8`}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelClass}>Meeting Title</label>
            <input
              value={form.meeting_title}
              onChange={set('meeting_title')}
              placeholder="e.g. Q2 Roadmap Planning"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Date</label>
            <input
              type="date"
              value={form.meeting_date}
              onChange={set('meeting_date')}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Time</label>
            <input
              type="time"
              value={form.meeting_time}
              onChange={set('meeting_time')}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Participants</label>
            <input
              value={form.participants}
              onChange={set('participants')}
              placeholder="Comma-separated names"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Meeting Type</label>
            <select
              value={form.meeting_type}
              onChange={set('meeting_type')}
              className={inputClass}
            >
              {MEETING_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Rough Notes</label>
            <textarea
              value={form.raw_notes}
              onChange={set('raw_notes')}
              rows={7}
              placeholder="Paste your raw meeting notes here - decisions, blockers, who owns what, when it's due..."
              className={`${inputClass} resize-y leading-relaxed`}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <button
            onClick={analyze}
            disabled={analyzing || !canAnalyze}
            className={btnPrimary}
            title={
              canAnalyze
                ? undefined
                : 'Add a meeting title and rough notes to analyze'
            }
          >
            {analyzing ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {analyzing ? 'Analyzing...' : 'Analyze Meeting'}
          </button>
          <button onClick={analyzeSample} className={btnSecondary}>
            <FlaskConical className="h-4 w-4" />
            Use sample meeting
          </button>
          <p className="text-xs text-slate-500">
            MVP: analysis is simulated locally — no data leaves this browser.
          </p>
        </div>
      </div>
    </div>
  );
}
