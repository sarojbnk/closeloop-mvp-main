import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Dashboard from '@/pages/Dashboard';
import SubmitMeeting from '@/pages/SubmitMeeting';
import Results from '@/pages/Results';
import FollowUp from '@/pages/FollowUp';
import { MeetingSourceProvider } from '@/state/meetingSource';

function App() {
  return (
    <BrowserRouter>
      <MeetingSourceProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/submit" element={<SubmitMeeting />} />
            <Route path="/results" element={<Results />} />
            <Route path="/follow-up" element={<FollowUp />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </Layout>
      </MeetingSourceProvider>
    </BrowserRouter>
  );
}

export default App;
