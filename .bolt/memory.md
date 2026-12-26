# Project memory

## Product intent & audience

- **CloseLoop**: a meeting-to-execution dashboard (frontend MVP) that turns meeting notes into tracked commitments — actions, decisions, risks, dependencies.
- Audience: enterprise teams tracking accountability after meetings.
- Four views: Dashboard (summary cards: total commitments, overdue, unassigned, open risks + needs-attention feed, recent meetings), Submit Meeting (title, date, time, participants, meeting type, rough notes; "Analyze Meeting" disabled until title + notes entered), Meeting Results, Follow-up (overdue commitments, unresolved risks, items missing an owner).

## Brand personality & voice

- Enterprise-friendly: crisp, accountable, execution-focused; trust and clarity over flash.

## Visual design & UX direction

- Deep navy header, white surfaces, teal accents; polished, modern, responsive mobile-to-desktop.
- Lucide icons throughout; color-coded type and status badges; overdue highlighting is date-aware.
- Data-source badge pattern on Meeting Results header: teal "Submitted meeting" vs navy "Demo data", with matching explanatory note below content.
- Meeting Results header hosts export controls (Export CSV / Export JSON) at top right beside the data-source badge; layout unchanged by their addition.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, react-router; `@/` path alias (per global instructions). No auth, payments, external integrations, or backend — per user spec.
- Local mock data with the full field set: meeting_id, meeting_title, meeting_date, meeting_time, participants, meeting_type, raw_notes, commitment_type, commitment, owner, due_date, status, risk_or_dependency, evidence_required, follow_up_date.
- Four realistic sample meetings with 15 commitments, deliberately including overdue, unassigned, blocked, and at-risk items.
- Submit→Results flow uses a shared meeting-source context: submitting passes form data as the sole result source; "Use sample meeting" buttons switch to demo meetings. Sources are never merged; results never default to the fixed kickoff demo meeting.
- Submitted meetings show entered details/notes with a message that commitment analysis comes with a later integration; detail table hidden when nothing extracted.
- Summary cards computed live from mock data; Analyze Meeting uses local state only.
- **Client-side export on Meeting Results**: CSV (meeting details + raw notes, then commitments table when available) and JSON (complete meeting object incl. commitments array when available). Exports always target only the currently displayed meeting per source context — never mixed. Browser-side downloads via a shared export helper; auto-generated readable filenames (e.g. `closeloop-mtr-002-customer-escalation-....csv`).
- User plans future **Google Sheets integration** as the data source.

## Open questions & assumptions

- No persistence: submissions live only in shared context state (lost on refresh); exports are the only way to retain submitted-meeting data.
- Google Sheets integration planned but not designed — sync model, auth, and mapping TBD.
- Status values and commitment-type taxonomy inferred from sample data; may need alignment with real workflow.
- Date-aware overdue logic assumes client clock; timezone handling unaddressed.
- Real NLP/extraction, backend, and other integrations are out of scope for MVP.