import { createContext, useContext, useMemo, useState } from 'react';
import type { SubmittedMeeting } from '@/data/mockData';

export type MeetingSource = 'demo' | 'submitted';

interface MeetingSourceState {
  source: MeetingSource;
  submitted: SubmittedMeeting | null;
  setSubmitted: (meeting: SubmittedMeeting) => void;
  useDemo: () => void;
}

const MeetingSourceContext = createContext<MeetingSourceState | null>(null);

export function MeetingSourceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [source, setSource] = useState<MeetingSource>('demo');
  const [submitted, setSubmitted] = useState<SubmittedMeeting | null>(null);

  const value = useMemo<MeetingSourceState>(
    () => ({
      source,
      submitted,
      setSubmitted: (meeting: SubmittedMeeting) => {
        setSubmitted(meeting);
        setSource('submitted');
      },
      useDemo: () => setSource('demo'),
    }),
    [source, submitted]
  );

  return (
    <MeetingSourceContext.Provider value={value}>
      {children}
    </MeetingSourceContext.Provider>
  );
}

export function useMeetingSource(): MeetingSourceState {
  const ctx = useContext(MeetingSourceContext);
  if (!ctx) {
    throw new Error('useMeetingSource must be used within MeetingSourceProvider');
  }
  return ctx;
}
