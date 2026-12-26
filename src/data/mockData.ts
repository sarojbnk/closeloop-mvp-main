export type CommitmentStatus = 'Completed' | 'In Progress' | 'Not Started' | 'Blocked';

export type CommitmentType = 'Action Item' | 'Decision' | 'Risk' | 'Dependency';

export interface Meeting {
  meeting_id: string;
  meeting_title: string;
  meeting_date: string;
  meeting_time: string;
  participants: string[];
  meeting_type: string;
  raw_notes: string;
}

export interface SubmittedMeeting extends Meeting {
  meeting_summary: string;
  commitments: Commitment[];
}

export interface Commitment {
  id: string;
  meeting_id: string;
  commitment_type: CommitmentType;
  commitment: string;
  owner: string;
  due_date: string;
  status: CommitmentStatus;
  risk_or_dependency: string;
  evidence_required: string;
  follow_up_date: string;
}

export const meetings: Meeting[] = [
  {
    meeting_id: 'MTR-001',
    meeting_title: 'Q1 Platform Modernization Kickoff',
    meeting_date: '2026-12-15',
    meeting_time: '10:00',
    participants: ['Sarah Chen', 'David Okafor', 'Priya Nair', 'Marcus Webb'],
    meeting_type: 'Planning',
    raw_notes:
      'Kicked off Q1 modernization. Agreement to move the billing service to an event-driven architecture. David flagged that legacy batch jobs are undocumented and could conflict with the new event bus during cutover. Platform team confirmed sandbox provisioning should be quick. Migration runbook still needs an owner. Target: staging migration before end of December, production in late January.',
  },
  {
    meeting_id: 'MTR-002',
    meeting_title: 'Customer Escalation: Billing Sync Failures',
    meeting_date: '2026-12-18',
    meeting_time: '14:30',
    participants: ['Sarah Chen', 'Priya Nair', 'Marcus Webb'],
    meeting_type: 'Incident Review',
    raw_notes:
      'Reviewed the recurring billing sync failures reported by the customer. Root cause traced to a missing idempotency guard in the sync worker; a hotfix is prepared. Decision taken to enable a circuit breaker on repeated sync failures so downstream services degrade gracefully. Concern raised that failures cluster around month-end close. Load testing deferred until the test environment renewal is sorted. Customer communication summary still to be sent.',
  },
  {
    meeting_id: 'MTR-003',
    meeting_title: 'Vendor Security Assessment',
    meeting_date: '2026-12-19',
    meeting_time: '09:00',
    participants: ['Sarah Chen', 'Marcus Webb'],
    meeting_type: 'Governance',
    raw_notes:
      'Annual vendor security review. SOC 2 evidence review is mostly done, a few artifacts outstanding. Vendor agreed to a revised data processing addendum; legal sign-off is the critical path since external counsel turnaround is roughly two weeks. Recommendation is to renew the contract with the revised DPA attached. Contract decision scheduled for mid-January.',
  },
  {
    meeting_id: 'MTR-004',
    meeting_title: 'Sprint 24 Retrospective',
    meeting_date: '2026-12-22',
    meeting_time: '16:00',
    participants: ['Sarah Chen', 'David Okafor', 'Priya Nair', 'Marcus Webb'],
    meeting_type: 'Retrospective',
    raw_notes:
      'Retrospective for Sprint 24. Team agrees velocity was steady but PR review turnaround drifted past 36 hours mid-sprint. Action: bring median review time under 24 hours and watch the dashboard. Also proposed a four-part architecture deep-dive series in the new year; invites need to be scheduled.',
  },
];

export const commitments: Commitment[] = [
  {
    id: 'c-01',
    meeting_id: 'MTR-001',
    commitment_type: 'Action Item',
    commitment: 'Migrate billing service to the new event bus in staging',
    owner: 'David Okafor',
    due_date: '2026-12-20',
    status: 'In Progress',
    risk_or_dependency: 'Depends on staging sandbox provisioning',
    evidence_required: 'Migration PR merged to staging',
    follow_up_date: '2026-12-29',
  },
  {
    id: 'c-02',
    meeting_id: 'MTR-001',
    commitment_type: 'Decision',
    commitment: 'Adopt event-driven architecture for Q1 modernization',
    owner: 'Sarah Chen',
    due_date: '2026-12-16',
    status: 'Completed',
    risk_or_dependency: '',
    evidence_required: 'Signed architecture decision record',
    follow_up_date: '',
  },
  {
    id: 'c-03',
    meeting_id: 'MTR-001',
    commitment_type: 'Action Item',
    commitment: 'Draft the migration runbook and circulate for review',
    owner: '',
    due_date: '2026-12-30',
    status: 'Not Started',
    risk_or_dependency: '',
    evidence_required: 'Runbook reviewed by platform team',
    follow_up_date: '2027-01-05',
  },
  {
    id: 'c-04',
    meeting_id: 'MTR-001',
    commitment_type: 'Dependency',
    commitment: 'Provision staging sandbox for the migration team',
    owner: 'Marcus Webb',
    due_date: '2026-12-18',
    status: 'Completed',
    risk_or_dependency: '',
    evidence_required: 'Sandbox access confirmed by platform team',
    follow_up_date: '',
  },
  {
    id: 'c-05',
    meeting_id: 'MTR-001',
    commitment_type: 'Risk',
    commitment: 'Legacy batch jobs may conflict with the new event bus during cutover',
    owner: 'David Okafor',
    due_date: '2027-01-10',
    status: 'Not Started',
    risk_or_dependency: 'Legacy batch jobs are undocumented',
    evidence_required: 'Risk register entry with mitigation plan',
    follow_up_date: '2027-01-08',
  },
  {
    id: 'c-06',
    meeting_id: 'MTR-002',
    commitment_type: 'Action Item',
    commitment: 'Patch idempotency bug in the billing sync worker',
    owner: 'Priya Nair',
    due_date: '2026-12-24',
    status: 'In Progress',
    risk_or_dependency: 'Requires hotfix window approval',
    evidence_required: 'Hotfix deployed and verified in production',
    follow_up_date: '2026-12-28',
  },
  {
    id: 'c-07',
    meeting_id: 'MTR-002',
    commitment_type: 'Action Item',
    commitment: 'Publish the customer-facing incident summary',
    owner: 'Sarah Chen',
    due_date: '2026-12-23',
    status: 'Not Started',
    risk_or_dependency: '',
    evidence_required: 'Summary sent via customer success',
    follow_up_date: '2026-12-27',
  },
  {
    id: 'c-08',
    meeting_id: 'MTR-002',
    commitment_type: 'Decision',
    commitment: 'Enable circuit breaker on repeated sync failures',
    owner: 'Priya Nair',
    due_date: '2026-12-19',
    status: 'Completed',
    risk_or_dependency: '',
    evidence_required: 'Config change applied in production',
    follow_up_date: '',
  },
  {
    id: 'c-09',
    meeting_id: 'MTR-002',
    commitment_type: 'Risk',
    commitment: 'Repeat sync failures during month-end close',
    owner: '',
    due_date: '2027-01-15',
    status: 'Not Started',
    risk_or_dependency: 'Root cause analysis inconclusive',
    evidence_required: 'Monitoring shows zero repeat failures for 30 days',
    follow_up_date: '2027-01-10',
  },
  {
    id: 'c-10',
    meeting_id: 'MTR-002',
    commitment_type: 'Action Item',
    commitment: 'Add a synthetic month-end load test to CI',
    owner: 'Marcus Webb',
    due_date: '2027-01-08',
    status: 'Blocked',
    risk_or_dependency: 'Blocked on load-test environment renewal',
    evidence_required: 'Green load test run in CI',
    follow_up_date: '2027-01-12',
  },
  {
    id: 'c-11',
    meeting_id: 'MTR-003',
    commitment_type: 'Action Item',
    commitment: 'Complete the vendor SOC 2 evidence review',
    owner: 'Marcus Webb',
    due_date: '2026-12-31',
    status: 'In Progress',
    risk_or_dependency: '',
    evidence_required: 'Completed checklist filed in governance vault',
    follow_up_date: '2027-01-05',
  },
  {
    id: 'c-12',
    meeting_id: 'MTR-003',
    commitment_type: 'Decision',
    commitment: 'Renew vendor contract with the revised data processing addendum',
    owner: 'Sarah Chen',
    due_date: '2027-01-15',
    status: 'Not Started',
    risk_or_dependency: 'Legal review queue is roughly two weeks',
    evidence_required: 'Countersigned contract on file',
    follow_up_date: '2027-01-12',
  },
  {
    id: 'c-13',
    meeting_id: 'MTR-003',
    commitment_type: 'Dependency',
    commitment: 'Legal sign-off on the revised data processing addendum',
    owner: '',
    due_date: '2026-12-28',
    status: 'Not Started',
    risk_or_dependency: 'Waiting on external counsel turnaround',
    evidence_required: 'Signed DPA archived',
    follow_up_date: '2026-12-30',
  },
  {
    id: 'c-14',
    meeting_id: 'MTR-004',
    commitment_type: 'Action Item',
    commitment: 'Bring median PR review turnaround under 24 hours',
    owner: 'David Okafor',
    due_date: '2027-01-09',
    status: 'In Progress',
    risk_or_dependency: '',
    evidence_required: 'Review dashboard shows median under 24h for one full sprint',
    follow_up_date: '2027-01-16',
  },
  {
    id: 'c-15',
    meeting_id: 'MTR-004',
    commitment_type: 'Action Item',
    commitment: 'Schedule the four-part architecture deep-dive series',
    owner: '',
    due_date: '2026-12-29',
    status: 'Not Started',
    risk_or_dependency: '',
    evidence_required: 'Invites sent for all four sessions',
    follow_up_date: '2026-12-30',
  },
];

export function meetingById(id: string): Meeting {
  return meetings.find((m) => m.meeting_id === id) ?? meetings[0];
}

export function commitmentsByMeeting(id: string): Commitment[] {
  return commitments.filter((c) => c.meeting_id === id);
}

export function isOverdue(c: Commitment, today: Date): boolean {
  return c.status !== 'Completed' && new Date(c.due_date) < today;
}

export function daysUntil(dateStr: string, today: Date): number {
  const diff = new Date(dateStr).getTime() - today.getTime();
  return Math.ceil(diff / (24 * 60 * 60 * 1000));
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export const dashboardSummary = {
  total: commitments.length,
  overdue: commitments.filter((c) => isOverdue(c, new Date())).length,
  unassigned: commitments.filter((c) => !c.owner).length,
  openRisks: commitments.filter(
    (c) => c.commitment_type === 'Risk' && c.status !== 'Completed'
  ).length,
};
