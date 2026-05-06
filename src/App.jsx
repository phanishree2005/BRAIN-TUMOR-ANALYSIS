import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import ScanUpload from './pages/ScanUpload';
import ScanResults from './pages/ScanResults';
import Patients from './pages/Patients';
import DoctorPortal from './pages/DoctorPortal';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Visualization3D from './pages/Visualization3D';
import AIChat from './pages/AIChat';
import Settings from './pages/Settings';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/scan-upload" element={<ScanUpload />} />
            <Route path="/scan-results" element={<ScanResults />} />
            <Route path="/scan-results/:id" element={<ScanResults />} />
            <Route path="/patients" element={<Patients />} />
            <Route path="/doctor-portal" element={<DoctorPortal />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/3d-visualization" element={<Visualization3D />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
