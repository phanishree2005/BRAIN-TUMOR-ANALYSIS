import { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

// Mock data generators
const generatePatients = () => [
  { id: 'PT-001', name: 'Sarah Johnson', age: 45, gender: 'Female', status: 'Active', lastScan: '2026-04-10', diagnosis: 'Glioma', severity: 'Critical', doctor: 'Dr. Smith', avatar: '#14b8a6' },
  { id: 'PT-002', name: 'Michael Chen', age: 62, gender: 'Male', status: 'Active', lastScan: '2026-04-09', diagnosis: 'Meningioma', severity: 'Moderate', doctor: 'Dr. Patel', avatar: '#6366f1' },
  { id: 'PT-003', name: 'Emily Williams', age: 38, gender: 'Female', status: 'Pending Review', lastScan: '2026-04-11', diagnosis: 'Pituitary', severity: 'Low', doctor: 'Dr. Lee', avatar: '#f59e0b' },
  { id: 'PT-004', name: 'James Rodriguez', age: 55, gender: 'Male', status: 'Active', lastScan: '2026-04-08', diagnosis: 'No Tumor', severity: 'None', doctor: 'Dr. Smith', avatar: '#10b981' },
  { id: 'PT-005', name: 'Priya Sharma', age: 50, gender: 'Female', status: 'Critical', lastScan: '2026-04-12', diagnosis: 'Glioma', severity: 'Critical', doctor: 'Dr. Patel', avatar: '#ef4444' },
  { id: 'PT-006', name: 'David Kim', age: 33, gender: 'Male', status: 'Discharged', lastScan: '2026-04-05', diagnosis: 'No Tumor', severity: 'None', doctor: 'Dr. Lee', avatar: '#3b82f6' },
  { id: 'PT-007', name: 'Maria Garcia', age: 48, gender: 'Female', status: 'Active', lastScan: '2026-04-11', diagnosis: 'Meningioma', severity: 'Moderate', doctor: 'Dr. Smith', avatar: '#8b5cf6' },
  { id: 'PT-008', name: 'Robert Brown', age: 71, gender: 'Male', status: 'Critical', lastScan: '2026-04-12', diagnosis: 'Glioma', severity: 'Critical', doctor: 'Dr. Patel', avatar: '#ec4899' },
];

const generateScans = () => [
  { id: 'SCN-001', patientId: 'PT-001', patientName: 'Sarah Johnson', date: '2026-04-10 09:15', type: 'MRI T1', status: 'Analyzed', result: 'Glioma', confidence: 94.7, severity: 'Critical', reviewed: true },
  { id: 'SCN-002', patientId: 'PT-002', patientName: 'Michael Chen', date: '2026-04-09 14:30', type: 'MRI T2-FLAIR', status: 'Analyzed', result: 'Meningioma', confidence: 89.2, severity: 'Moderate', reviewed: true },
  { id: 'SCN-003', patientId: 'PT-003', patientName: 'Emily Williams', date: '2026-04-11 11:00', type: 'MRI T1+C', status: 'Pending Review', result: 'Pituitary', confidence: 91.5, severity: 'Low', reviewed: false },
  { id: 'SCN-004', patientId: 'PT-004', patientName: 'James Rodriguez', date: '2026-04-08 08:45', type: 'MRI T2', status: 'Analyzed', result: 'No Tumor', confidence: 97.8, severity: 'None', reviewed: true },
  { id: 'SCN-005', patientId: 'PT-005', patientName: 'Priya Sharma', date: '2026-04-12 07:30', type: 'MRI T1+C', status: 'Processing', result: null, confidence: null, severity: null, reviewed: false },
  { id: 'SCN-006', patientId: 'PT-008', patientName: 'Robert Brown', date: '2026-04-12 10:20', type: 'MRI T2-FLAIR', status: 'Pending Review', result: 'Glioma', confidence: 96.3, severity: 'Critical', reviewed: false },
];

const generateNotifications = () => [
  { id: 1, type: 'critical', title: 'Critical Detection', message: 'High-confidence glioma detected for patient Robert Brown (PT-008)', time: '2 min ago', read: false },
  { id: 2, type: 'warning', title: 'Pending Review', message: 'Scan SCN-003 requires radiologist review — Emily Williams', time: '15 min ago', read: false },
  { id: 3, type: 'info', title: 'Scan Processing', message: 'MRI scan for Priya Sharma (PT-005) is being analyzed by AI', time: '30 min ago', read: false },
  { id: 4, type: 'success', title: 'Scan Complete', message: 'Analysis complete for James Rodriguez — No tumor detected', time: '1 hr ago', read: true },
  { id: 5, type: 'critical', title: 'Urgent Second Opinion', message: 'Dr. Smith requested second opinion on PT-001 scan results', time: '2 hr ago', read: true },
  { id: 6, type: 'info', title: 'System Update', message: 'AI model updated to v3.2 — improved glioma detection accuracy', time: '3 hr ago', read: true },
];

const generateQueue = () => [
  { id: 1, patient: 'Priya Sharma', scanType: 'MRI T1+C', priority: 'High', eta: '5 min', status: 'Processing' },
  { id: 2, patient: 'Robert Brown', scanType: 'MRI T2-FLAIR', priority: 'Critical', eta: '—', status: 'Ready for Review' },
  { id: 3, patient: 'Emily Williams', scanType: 'MRI T1+C', priority: 'Normal', eta: '—', status: 'Ready for Review' },
  { id: 4, patient: 'New Patient', scanType: 'MRI T1', priority: 'Normal', eta: '18 min', status: 'Queued' },
];

export function AppProvider({ children }) {
  const [patients, setPatients] = useState(generatePatients);
  const [scans, setScans] = useState(generateScans);
  const [notifications, setNotifications] = useState(generateNotifications);
  const [queue, setQueue] = useState(generateQueue);
  const [currentUser] = useState({
    name: 'Dr. Ananya Patel',
    role: 'Senior Radiologist',
    initials: 'AP',
  });

  const addPatient = useCallback((patient) => {
    setPatients(prev => [{
      id: `PT-${String(prev.length + 1).padStart(3, '0')}`,
      ...patient,
      status: 'Active',
      lastScan: 'N/A',
      diagnosis: 'Pending',
      severity: 'None',
      avatar: ['#14b8a6', '#6366f1', '#f59e0b', '#ef4444', '#3b82f6', '#8b5cf6'][Math.floor(Math.random() * 6)],
    }, ...prev]);
  }, []);

  const addScan = useCallback((scan) => {
    const newScan = {
      id: `SCN-${String(scans.length + 1).padStart(3, '0')}`,
      ...scan,
      date: new Date().toISOString().replace('T', ' ').slice(0, 16),
      status: 'Processing',
      result: null,
      confidence: null,
      severity: null,
      reviewed: false,
    };
    setScans(prev => [newScan, ...prev]);

    // Simulate AI processing
    setTimeout(() => {
      const results = ['Glioma', 'Meningioma', 'Pituitary', 'No Tumor'];
      const severities = ['Critical', 'Moderate', 'Low', 'None'];
      const idx = Math.floor(Math.random() * 4);
      setScans(prev => prev.map(s =>
        s.id === newScan.id ? {
          ...s,
          status: 'Pending Review',
          result: results[idx],
          confidence: 85 + Math.random() * 14,
          severity: severities[idx],
        } : s
      ));

      if (idx < 2) {
        setNotifications(prev => [{
          id: Date.now(),
          type: idx === 0 ? 'critical' : 'warning',
          title: idx === 0 ? 'Critical Detection' : 'Tumor Detected',
          message: `${results[idx]} detected for patient ${scan.patientName} with ${(85 + Math.random() * 14).toFixed(1)}% confidence`,
          time: 'Just now',
          read: false,
        }, ...prev]);
      }
    }, 3000);

    return newScan.id;
  }, [scans]);

  const markNotificationRead = useCallback((id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const reviewScan = useCallback((scanId, notes, approved) => {
    setScans(prev => prev.map(s =>
      s.id === scanId ? { ...s, status: approved ? 'Analyzed' : 'Overridden', reviewed: true, doctorNotes: notes } : s
    ));
  }, []);

  const stats = {
    totalScans: scans.length,
    detectedCases: scans.filter(s => s.result && s.result !== 'No Tumor').length,
    pendingReviews: scans.filter(s => !s.reviewed && s.status !== 'Processing').length,
    criticalCases: scans.filter(s => s.severity === 'Critical').length,
    totalPatients: patients.length,
    avgConfidence: scans.filter(s => s.confidence).reduce((a, s) => a + s.confidence, 0) / (scans.filter(s => s.confidence).length || 1),
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider value={{
      patients, addPatient,
      scans, addScan, reviewScan,
      notifications, markNotificationRead, unreadCount,
      queue,
      currentUser,
      stats,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
