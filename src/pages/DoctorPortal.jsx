import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import {
  Stethoscope, CheckCircle2, XCircle, MessageSquare,
  Eye, AlertTriangle, Clock, FileText, ChevronRight
} from 'lucide-react';

export default function DoctorPortal() {
  const { scans, reviewScan, patients } = useApp();
  const [selectedScan, setSelectedScan] = useState(null);
  const [notes, setNotes] = useState('');
  const [activeTab, setActiveTab] = useState('pending');

  const pendingScans = scans.filter(s => !s.reviewed && s.status !== 'Processing');
  const reviewedScans = scans.filter(s => s.reviewed);
  const displayScans = activeTab === 'pending' ? pendingScans : reviewedScans;

  const handleReview = (approved) => {
    if (!selectedScan) return;
    reviewScan(selectedScan.id, notes, approved);
    setNotes('');
    setSelectedScan(null);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>Doctor Portal</h2>
        <p>Review AI-generated diagnoses, add clinical notes, and approve or override results</p>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
          <Clock size={14} style={{ marginRight: 4 }} /> Pending Review ({pendingScans.length})
        </button>
        <button className={`tab ${activeTab === 'reviewed' ? 'active' : ''}`} onClick={() => setActiveTab('reviewed')}>
          <CheckCircle2 size={14} style={{ marginRight: 4 }} /> Reviewed ({reviewedScans.length})
        </button>
      </div>

      <div className="grid-2-1">
        {/* Scan Queue */}
        <div className="card" style={{ maxHeight: 650, overflowY: 'auto' }}>
          <div className="card-header">
            <div className="card-title">
              {activeTab === 'pending' ? 'Scans Awaiting Review' : 'Reviewed Scans'}
            </div>
          </div>
          {displayScans.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 40, color: '#4a5568' }}>
              <CheckCircle2 size={40} style={{ marginBottom: 12, opacity: 0.3 }} />
              <div>No {activeTab === 'pending' ? 'pending' : 'reviewed'} scans</div>
            </div>
          ) : (
            displayScans.map(scan => (
              <motion.div
                key={scan.id}
                whileHover={{ scale: 1.01 }}
                onClick={() => { setSelectedScan(scan); setNotes(''); }}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
                  marginBottom: 8,
                  background: selectedScan?.id === scan.id ? 'rgba(20,184,166,0.1)' : 'rgba(17,24,39,0.5)',
                  border: `1px solid ${selectedScan?.id === scan.id ? 'rgba(20,184,166,0.3)' : 'rgba(20,184,166,0.06)'}`,
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: scan.severity === 'Critical' ? 'rgba(239,68,68,0.12)' :
                    scan.severity === 'Moderate' ? 'rgba(245,158,11,0.12)' : 'rgba(99,102,241,0.12)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
                }}>
                  {scan.severity === 'Critical' ? '🔴' : scan.severity === 'Moderate' ? '🟡' : '🟢'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#fff' }}>{scan.patientName}</div>
                  <div style={{ fontSize: '0.75rem', color: '#718096', marginTop: 2 }}>
                    {scan.id} • {scan.type} • {scan.date}
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
                    <span className={`badge ${
                      scan.result === 'Glioma' ? 'badge-critical' :
                      scan.result === 'Meningioma' ? 'badge-warning' :
                      scan.result === 'Pituitary' ? 'badge-purple' : 'badge-success'
                    }`}>
                      {scan.result || 'Processing...'}
                    </span>
                    {scan.confidence && (
                      <span className="badge badge-teal">{scan.confidence.toFixed(1)}%</span>
                    )}
                  </div>
                </div>
                <ChevronRight size={18} color="#4a5568" />
              </motion.div>
            ))
          )}
        </div>

        {/* Review Panel */}
        <div>
          {selectedScan ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">Review: {selectedScan.patientName}</div>
                  <span className={`badge ${selectedScan.reviewed ? 'badge-success' : 'badge-warning'}`}>
                    {selectedScan.reviewed ? 'Reviewed' : 'Pending'}
                  </span>
                </div>

                {/* Scan Info */}
                <div style={{
                  padding: 16, borderRadius: 10,
                  background: 'rgba(20,184,166,0.05)',
                  border: '1px solid rgba(20,184,166,0.1)',
                  marginBottom: 16,
                }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      ['Scan ID', selectedScan.id],
                      ['Type', selectedScan.type],
                      ['Date', selectedScan.date],
                      ['Patient ID', selectedScan.patientId],
                    ].map(([label, val]) => (
                      <div key={label}>
                        <div style={{ fontSize: '0.68rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: 1 }}>{label}</div>
                        <div style={{ fontSize: '0.88rem', color: '#fff', fontWeight: 600 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Result */}
                <div style={{
                  padding: 16, borderRadius: 10,
                  background: selectedScan.severity === 'Critical' ? 'rgba(239,68,68,0.06)' : 'rgba(245,158,11,0.06)',
                  border: `1px solid ${selectedScan.severity === 'Critical' ? 'rgba(239,68,68,0.15)' : 'rgba(245,158,11,0.15)'}`,
                  marginBottom: 16,
                }}>
                  <div style={{ fontSize: '0.72rem', color: '#718096', textTransform: 'uppercase', marginBottom: 4 }}>AI Diagnosis</div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', marginBottom: 4 }}>
                    {selectedScan.result}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#14b8a6' }}>
                    Confidence: {selectedScan.confidence?.toFixed(1)}%
                  </div>
                </div>

                {/* Doctor Notes */}
                {!selectedScan.reviewed && (
                  <>
                    <div className="form-group">
                      <label className="form-label">
                        <MessageSquare size={14} style={{ marginRight: 6 }} />
                        Clinical Notes
                      </label>
                      <textarea
                        className="form-input"
                        placeholder="Add your clinical observations, agree/disagree with AI diagnosis, suggest further tests..."
                        value={notes}
                        onChange={e => setNotes(e.target.value)}
                        style={{ minHeight: 120 }}
                        id="doctor-notes"
                      />
                    </div>

                    <div style={{ display: 'flex', gap: 8 }}>
                      <button
                        className="btn btn-primary"
                        onClick={() => handleReview(true)}
                        style={{ flex: 1 }}
                        id="approve-btn"
                      >
                        <CheckCircle2 size={16} /> Approve AI Diagnosis
                      </button>
                      <button
                        className="btn btn-danger"
                        onClick={() => handleReview(false)}
                        style={{ flex: 1 }}
                        id="override-btn"
                      >
                        <XCircle size={16} /> Override
                      </button>
                    </div>
                  </>
                )}

                {selectedScan.reviewed && selectedScan.doctorNotes && (
                  <div style={{
                    padding: 14, borderRadius: 10,
                    background: 'rgba(16,185,129,0.05)',
                    border: '1px solid rgba(16,185,129,0.15)',
                  }}>
                    <div style={{ fontSize: '0.72rem', color: '#10b981', textTransform: 'uppercase', marginBottom: 4 }}>
                      Doctor's Notes
                    </div>
                    <div style={{ fontSize: '0.88rem', color: '#a0aec0' }}>{selectedScan.doctorNotes}</div>
                  </div>
                )}
              </div>

              {/* Second Opinion */}
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Quick Actions</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <button className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
                    <Stethoscope size={16} /> Request Second Opinion
                  </button>
                  <button className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
                    <FileText size={16} /> Generate Report
                  </button>
                  <button className="btn btn-ghost" style={{ justifyContent: 'flex-start' }}>
                    <Eye size={16} /> View Full Scan
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
              <Stethoscope size={48} color="#243044" />
              <div style={{ fontSize: '1rem', color: '#4a5568', marginTop: 16 }}>Select a scan to review</div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
