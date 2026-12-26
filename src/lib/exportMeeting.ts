import type { Commitment, Meeting } from '@/data/mockData';

function escapeCsv(value: string): string {
  const needsQuoting =
    value.includes('"') ||
    value.includes(',') ||
    value.includes('\n') ||
    value.includes('\r');
  const escaped = value.replace(/"/g, '""');
  return needsQuoting ? `"${escaped}"` : escaped;
}

function download(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function fileBase(meeting: Meeting): string {
  const safe = meeting.meeting_title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `closeloop-${meeting.meeting_id.toLowerCase()}-${safe || 'meeting'}`;
}

export function exportMeetingCsv(
  meeting: Meeting,
  commitments: Commitment[]
): void {
  const rows: string[][] = [];

  rows.push(['Field', 'Value']);
  rows.push(['Meeting ID', meeting.meeting_id]);
  rows.push(['Title', meeting.meeting_title]);
  rows.push(['Date', meeting.meeting_date]);
  rows.push(['Time', meeting.meeting_time]);
  rows.push(['Participants', meeting.participants.join('; ')]);
  rows.push(['Type', meeting.meeting_type]);
  rows.push(['Raw Notes', meeting.raw_notes]);

  if (commitments.length > 0) {
    rows.push([]);
    rows.push([
      'Commitment',
      'Type',
      'Owner',
      'Due Date',
      'Status',
      'Risk / Dependency',
      'Evidence Required',
      'Follow-up Date',
      'Meeting ID',
    ]);
    for (const c of commitments) {
      rows.push([
        c.commitment,
        c.commitment_type,
        c.owner,
        c.due_date,
        c.status,
        c.risk_or_dependency,
        c.evidence_required,
        c.follow_up_date,
        c.meeting_id,
      ]);
    }
  }

  const csv = rows.map((row) => row.map(escapeCsv).join(',')).join('\r\n');
  download(
    csv,
    `${fileBase(meeting)}.csv`,
    'text/csv;charset=utf-8;'
  );
}

export function exportMeetingJson(
  meeting: Meeting,
  commitments: Commitment[]
): void {
  const payload = {
    ...meeting,
    commitments: commitments.length > 0 ? commitments : undefined,
  };
  download(
    JSON.stringify(payload, null, 2),
    `${fileBase(meeting)}.json`,
    'application/json'
  );
}
