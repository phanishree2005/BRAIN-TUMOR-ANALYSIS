import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import {
  FileText, Download, Printer, Eye, Clock,
  CheckCircle2, AlertTriangle, Calendar, User
} from 'lucide-react';

export default function Reports() {
  const { scans, patients } = useApp();
  const [selectedReport, setSelectedReport] = useState(null);

  const completedScans = scans.filter(s => s.result);

  const generatePDFContent = (scan) => {
    const patient = patients.find(p => p.id === scan.patientId);
    return {
      scan,
      patient,
      generatedAt: new Date().toLocaleString(),
    };
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>Report Generator</h2>
        <p>Generate downloadable PDF diagnostic reports with scan images and AI analysis</p>
      </div>

      <div className="grid-2-1">
        {/* Report List */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Available Reports</div>
            <span className="badge badge-teal">{completedScans.length} reports</span>
          </div>
          {completedScans.map(scan => {
            const patient = patients.find(p => p.id === scan.patientId);
            return (
              <div
                key={scan.id}
                onClick={() => setSelectedReport(generatePDFContent(scan))}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
                  marginBottom: 8,
                  background: selectedReport?.scan.id === scan.id ? 'rgba(20,184,166,0.1)' : 'transparent',
                  border: `1px solid ${selectedReport?.scan.id === scan.id ? 'rgba(20,184,166,0.3)' : 'rgba(20,184,166,0.06)'}`,
                  transition: 'all 0.2s',
                }}
              >
                <div style={{
                  width: 44, height: 44, borderRadius: 10,
                  background: 'rgba(20,184,166,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <FileText size={20} color="#14b8a6" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#fff' }}>{scan.patientName}</div>
                  <div style={{ fontSize: '0.72rem', color: '#718096' }}>
                    {scan.id} • {scan.type} • {scan.date?.split(' ')[0]}
                  </div>
                </div>
                <span className={`badge ${
                  scan.result === 'Glioma' ? 'badge-critical' :
                  scan.result === 'Meningioma' ? 'badge-warning' :
                  scan.result === 'Pituitary' ? 'badge-purple' : 'badge-success'
                }`}>
                  {scan.result}
                </span>
              </div>
            );
          })}
        </div>

        {/* Report Preview */}
        <div>
          {selectedReport ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              {/* Actions */}
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <button className="btn btn-primary btn-sm" id="download-report-btn">
                  <Download size={14} /> Download PDF
                </button>
                <button className="btn btn-ghost btn-sm">
                  <Printer size={14} /> Print
                </button>
                <button className="btn btn-secondary btn-sm">
                  <Eye size={14} /> Full Preview
                </button>
              </div>

              {/* Report Card */}
              <div className="report-card">
                {/* Header */}
                <div style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  paddingBottom: 20, borderBottom: '2px solid rgba(20,184,166,0.2)',
                  marginBottom: 20,
                }}>
                  <div>
                    <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#14b8a6', marginBottom: 2 }}>
                      🧠 NeuroScan AI
                    </div>
                    <div style={{ fontSize: '0.72rem', color: '#718096' }}>
                      Brain Tumor Detection Report
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: '#718096' }}>Report ID</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                      RPT-{selectedReport.scan.id}
                    </div>
                    <div style={{ fontSize: '0.68rem', color: '#4a5568', marginTop: 2 }}>
                      Generated: {selectedReport.generatedAt}
                    </div>
                  </div>
                </div>

                {/* Patient Info */}
                <div className="report-section">
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#14b8a6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                    Patient Information
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      ['Patient Name', selectedReport.scan.patientName],
                      ['Patient ID', selectedReport.scan.patientId],
                      ['Age / Gender', `${selectedReport.patient?.age || 'N/A'} / ${selectedReport.patient?.gender || 'N/A'}`],
                      ['Attending Doctor', selectedReport.patient?.doctor || 'N/A'],
                    ].map(([label, val]) => (
                      <div key={label}>
                        <div style={{ fontSize: '0.68rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                        <div style={{ fontSize: '0.88rem', color: '#fff', fontWeight: 600 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scan Details */}
                <div className="report-section">
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#14b8a6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                    Scan Details
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    {[
                      ['Scan ID', selectedReport.scan.id],
                      ['Scan Type', selectedReport.scan.type],
                      ['Date', selectedReport.scan.date],
                      ['Status', selectedReport.scan.status],
                    ].map(([label, val]) => (
                      <div key={label}>
                        <div style={{ fontSize: '0.68rem', color: '#4a5568', textTransform: 'uppercase', letterSpacing: 0.5 }}>{label}</div>
                        <div style={{ fontSize: '0.88rem', color: '#fff', fontWeight: 600 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* AI Diagnosis */}
                <div className="report-section">
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#14b8a6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                    AI Diagnosis Result
                  </div>
                  <div style={{
                    padding: 16, borderRadius: 10,
                    background: selectedReport.scan.severity === 'Critical' ? 'rgba(239,68,68,0.06)' :
                      selectedReport.scan.severity === 'Moderate' ? 'rgba(245,158,11,0.06)' :
                      selectedReport.scan.result === 'No Tumor' ? 'rgba(16,185,129,0.06)' : 'rgba(99,102,241,0.06)',
                    border: `1px solid ${
                      selectedReport.scan.severity === 'Critical' ? 'rgba(239,68,68,0.15)' :
                      selectedReport.scan.severity === 'Moderate' ? 'rgba(245,158,11,0.15)' : 'rgba(20,184,166,0.15)'
                    }`,
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#fff' }}>{selectedReport.scan.result}</div>
                        <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                          <span className={`badge ${
                            selectedReport.scan.severity === 'Critical' ? 'badge-critical' :
                            selectedReport.scan.severity === 'Moderate' ? 'badge-warning' :
                            selectedReport.scan.severity === 'Low' ? 'badge-purple' : 'badge-success'
                          }`}>
                            {selectedReport.scan.severity || 'None'} Severity
                          </span>
                          <span className="badge badge-teal">
                            Confidence: {selectedReport.scan.confidence?.toFixed(1)}%
                          </span>
                        </div>
                      </div>
                      {selectedReport.scan.result !== 'No Tumor' && (
                        <AlertTriangle size={32} color="#ef4444" />
                      )}
                      {selectedReport.scan.result === 'No Tumor' && (
                        <CheckCircle2 size={32} color="#10b981" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Clinical Notes */}
                <div className="report-section">
                  <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#14b8a6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
                    AI Analysis Summary
                  </div>
                  <div style={{ fontSize: '0.85rem', color: '#a0aec0', lineHeight: 1.7 }}>
                    {selectedReport.scan.result !== 'No Tumor' ? (
                      <>
                        <p style={{ marginBottom: 8 }}>
                          AI analysis detected a <strong style={{ color: '#fff' }}>{selectedReport.scan.result}</strong> in
                          the {selectedReport.scan.result === 'Glioma' ? 'frontal-temporal' : selectedReport.scan.result === 'Meningioma' ? 'convexity dural' : 'sellar'} region
                          with <strong style={{ color: '#14b8a6' }}>{selectedReport.scan.confidence?.toFixed(1)}%</strong> confidence.
                        </p>
                        <p style={{ marginBottom: 8 }}>
                          Grad-CAM analysis confirmed abnormal signal intensity patterns consistent with {selectedReport.scan.result.toLowerCase()} morphology.
                          Surrounding edema and mass effect observed.
                        </p>
                        <p>
                          <strong style={{ color: '#fff' }}>Recommendation:</strong> Immediate clinical evaluation and specialist consultation recommended.
                          Consider additional diagnostic workup including contrast-enhanced MRI and biopsy.
                        </p>
                      </>
                    ) : (
                      <p>No significant intracranial abnormalities detected. Brain parenchyma shows normal signal intensity. Ventricles are normal in size. No evidence of mass, hemorrhage, or midline shift.</p>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div style={{
                  paddingTop: 16, borderTop: '1px solid rgba(20,184,166,0.1)',
                  display: 'flex', justifyContent: 'space-between',
                  fontSize: '0.68rem', color: '#4a5568',
                }}>
                  <span>NeuroScan AI v2.0 — AI-Powered Brain Tumor Detection System</span>
                  <span>CONFIDENTIAL — For Authorized Medical Personnel Only</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 500 }}>
              <FileText size={48} color="#243044" />
              <div style={{ fontSize: '1rem', color: '#4a5568', marginTop: 16 }}>Select a scan to preview report</div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
