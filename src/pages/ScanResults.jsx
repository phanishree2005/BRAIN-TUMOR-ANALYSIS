import { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import {
  Brain, AlertTriangle, CheckCircle2, Activity, Eye,
  Download, ChevronRight, Layers, Target, Gauge
} from 'lucide-react';

// Generate a simulated heatmap on a canvas
function HeatmapOverlay({ width = 400, height = 400, tumorType }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = width;
    canvas.height = height;

    // Draw black base (brain shape)
    ctx.fillStyle = '#0a0e1a';
    ctx.fillRect(0, 0, width, height);

    // Draw brain outline
    ctx.beginPath();
    ctx.ellipse(width / 2, height / 2, width * 0.38, height * 0.42, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#1a2332';
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw brain folds
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const cx = width / 2 + Math.cos(angle) * width * 0.2;
      const cy = height / 2 + Math.sin(angle) * height * 0.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 20 + Math.random() * 20, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(20, 184, 166, 0.12)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    if (tumorType !== 'No Tumor') {
      // Tumor location based on type
      const tumorPos = {
        'Glioma': { x: width * 0.38, y: height * 0.35, r: 35 },
        'Meningioma': { x: width * 0.62, y: height * 0.42, r: 28 },
        'Pituitary': { x: width * 0.5, y: height * 0.65, r: 22 },
      }[tumorType] || { x: width * 0.45, y: height * 0.4, r: 30 };

      // Draw heatmap gradient
      const gradient = ctx.createRadialGradient(
        tumorPos.x, tumorPos.y, 0,
        tumorPos.x, tumorPos.y, tumorPos.r * 2.5
      );
      gradient.addColorStop(0, 'rgba(239, 68, 68, 0.9)');
      gradient.addColorStop(0.3, 'rgba(245, 158, 11, 0.6)');
      gradient.addColorStop(0.6, 'rgba(34, 197, 94, 0.3)');
      gradient.addColorStop(1, 'rgba(20, 184, 166, 0)');

      ctx.beginPath();
      ctx.arc(tumorPos.x, tumorPos.y, tumorPos.r * 2.5, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw tumor core
      ctx.beginPath();
      ctx.arc(tumorPos.x, tumorPos.y, tumorPos.r, 0, Math.PI * 2);
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Label
      ctx.font = '11px Inter, sans-serif';
      ctx.fillStyle = '#ef4444';
      ctx.fillText(tumorType, tumorPos.x - 20, tumorPos.y - tumorPos.r - 10);
    }

    // Draw crosshair
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Corner markers
    const corners = [[20, 20], [width - 20, 20], [20, height - 20], [width - 20, height - 20]];
    corners.forEach(([x, y]) => {
      ctx.strokeStyle = '#14b8a6';
      ctx.lineWidth = 2;
      const size = 12;
      const dx = x < width / 2 ? 1 : -1;
      const dy = y < height / 2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x, y + dy * size);
      ctx.lineTo(x, y);
      ctx.lineTo(x + dx * size, y);
      ctx.stroke();
    });

  }, [width, height, tumorType]);

  return <canvas ref={canvasRef} style={{ width: '100%', height: 'auto', borderRadius: 12 }} />;
}

// Confidence ring component
function ConfidenceRing({ value, size = 120 }) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = value > 90 ? '#ef4444' : value > 70 ? '#f59e0b' : '#10b981';

  return (
    <div className="confidence-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#1a2332" strokeWidth={8} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          fill="none" stroke={color} strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="confidence-ring-label">
        <div className="confidence-ring-value" style={{ color }}>{value?.toFixed(1)}%</div>
        <div className="confidence-ring-text">Confidence</div>
      </div>
    </div>
  );
}

export default function ScanResults() {
  const { scans } = useApp();
  const [selectedScan, setSelectedScan] = useState(null);
  const activeScan = selectedScan || scans.find(s => s.result) || scans[0];

  const classBreakdown = {
    'Glioma': { score: activeScan?.result === 'Glioma' ? activeScan.confidence : 3.2, color: '#ef4444' },
    'Meningioma': { score: activeScan?.result === 'Meningioma' ? activeScan.confidence : 4.1, color: '#f59e0b' },
    'Pituitary': { score: activeScan?.result === 'Pituitary' ? activeScan.confidence : 1.8, color: '#6366f1' },
    'No Tumor': { score: activeScan?.result === 'No Tumor' ? activeScan.confidence : 0.9, color: '#10b981' },
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>AI Detection Results</h2>
        <p>Review AI-analyzed MRI scans with tumor detection, classification, and Grad-CAM heatmaps</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Scan List */}
        <div className="card" style={{ maxHeight: 600, overflowY: 'auto' }}>
          <div className="card-header">
            <div className="card-title">Recent Scans</div>
            <span className="badge badge-teal">{scans.length} total</span>
          </div>
          {scans.map(scan => (
            <div
              key={scan.id}
              onClick={() => setSelectedScan(scan)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 10, cursor: 'pointer',
                marginBottom: 6,
                background: activeScan?.id === scan.id ? 'rgba(20,184,166,0.1)' : 'transparent',
                border: activeScan?.id === scan.id ? '1px solid rgba(20,184,166,0.3)' : '1px solid transparent',
                transition: 'all 0.2s',
              }}
            >
              <div style={{
                width: 42, height: 42, borderRadius: 10,
                background: scan.result === 'Glioma' ? 'rgba(239,68,68,0.12)' :
                  scan.result === 'Meningioma' ? 'rgba(245,158,11,0.12)' :
                  scan.result === 'Pituitary' ? 'rgba(99,102,241,0.12)' :
                  scan.result ? 'rgba(16,185,129,0.12)' : 'rgba(59,130,246,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Brain size={20} color={
                  scan.result === 'Glioma' ? '#ef4444' :
                  scan.result === 'Meningioma' ? '#f59e0b' :
                  scan.result === 'Pituitary' ? '#818cf8' :
                  scan.result ? '#10b981' : '#3b82f6'
                } />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff' }}>{scan.patientName}</div>
                <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{scan.id} • {scan.type} • {scan.date?.split(' ')[0]}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className={`badge ${
                  scan.status === 'Analyzed' ? 'badge-success' :
                  scan.status === 'Pending Review' ? 'badge-warning' :
                  scan.status === 'Processing' ? 'badge-teal' : 'badge-info'
                }`}>
                  {scan.status}
                </span>
                {scan.confidence && (
                  <div style={{ fontSize: '0.72rem', color: '#14b8a6', fontWeight: 700, marginTop: 4 }}>
                    {scan.confidence.toFixed(1)}%
                  </div>
                )}
              </div>
              <ChevronRight size={16} color="#4a5568" />
            </div>
          ))}
        </div>

        {/* Result Detail */}
        {activeScan && activeScan.result ? (
          <div>
            {/* Main Result Card */}
            <div className="card" style={{ marginBottom: 20 }}>
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '16px 20px', borderRadius: 12, marginBottom: 20,
                background: activeScan.severity === 'Critical' ? 'rgba(239,68,68,0.08)' :
                  activeScan.severity === 'Moderate' ? 'rgba(245,158,11,0.08)' :
                  activeScan.severity === 'Low' ? 'rgba(99,102,241,0.08)' : 'rgba(16,185,129,0.08)',
                border: `1px solid ${
                  activeScan.severity === 'Critical' ? 'rgba(239,68,68,0.2)' :
                  activeScan.severity === 'Moderate' ? 'rgba(245,158,11,0.2)' :
                  activeScan.severity === 'Low' ? 'rgba(99,102,241,0.2)' : 'rgba(16,185,129,0.2)'
                }`,
              }}>
                <div>
                  <div style={{ fontSize: '0.72rem', color: '#718096', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                    AI Diagnosis
                  </div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fff' }}>
                    {activeScan.result}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
                    <span className={`badge ${
                      activeScan.severity === 'Critical' ? 'badge-critical' :
                      activeScan.severity === 'Moderate' ? 'badge-warning' :
                      activeScan.severity === 'Low' ? 'badge-purple' : 'badge-success'
                    }`}>
                      {activeScan.severity === 'Critical' && <AlertTriangle size={10} />}
                      {activeScan.severity} Severity
                    </span>
                    <span className={`badge ${activeScan.reviewed ? 'badge-success' : 'badge-warning'}`}>
                      {activeScan.reviewed ? <><CheckCircle2 size={10} /> Reviewed</> : <><Eye size={10} /> Needs Review</>}
                    </span>
                  </div>
                </div>
                <ConfidenceRing value={activeScan.confidence} />
              </div>

              {/* Heatmap */}
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Layers size={16} color="#14b8a6" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>Grad-CAM Heatmap Overlay</span>
                </div>
                <HeatmapOverlay tumorType={activeScan.result} />
              </div>

              {/* Class Breakdown */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                  <Target size={16} color="#14b8a6" />
                  <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#fff' }}>Classification Breakdown</span>
                </div>
                {Object.entries(classBreakdown).map(([cls, data]) => (
                  <div key={cls} style={{ marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: '0.82rem', color: data.score > 50 ? '#fff' : '#718096', fontWeight: data.score > 50 ? 700 : 400 }}>
                        {cls}
                      </span>
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: data.color }}>
                        {data.score.toFixed(1)}%
                      </span>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="progress-bar-fill"
                        style={{ background: data.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${data.score}%` }}
                        transition={{ duration: 1, delay: 0.2 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* XAI Explanation */}
            <div className="card">
              <div className="card-header">
                <div className="card-title">🧬 Explainable AI Report</div>
              </div>
              <div style={{ fontSize: '0.88rem', color: '#a0aec0', lineHeight: 1.7 }}>
                {activeScan.result !== 'No Tumor' ? (
                  <>
                    <p style={{ marginBottom: 12 }}>
                      The AI model detected a <strong style={{ color: '#fff' }}>{activeScan.result}</strong> with
                      <strong style={{ color: '#14b8a6' }}> {activeScan.confidence?.toFixed(1)}% confidence</strong>.
                    </p>
                    <p style={{ marginBottom: 12 }}>
                      <strong style={{ color: '#fff' }}>Key Visual Patterns Detected:</strong>
                    </p>
                    <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
                      <li>Irregular mass with heterogeneous signal intensity in the {activeScan.result === 'Glioma' ? 'frontal-temporal' : activeScan.result === 'Meningioma' ? 'convexity dural' : 'sellar'} region</li>
                      <li>Surrounding edema visible in T2-FLAIR sequence</li>
                      <li>Enhancement pattern consistent with {activeScan.result} characteristics</li>
                      <li>Mass effect observed with moderate midline shift</li>
                    </ul>
                    <p>
                      <strong style={{ color: '#fff' }}>Recommendation:</strong> Immediate radiologist review recommended.
                      {activeScan.severity === 'Critical' && ' Patient should be prioritized for clinical evaluation.'}
                    </p>
                  </>
                ) : (
                  <p>No significant abnormalities detected. Brain parenchyma appears normal with no mass lesions, hemorrhage, or midline shift. Ventricles are normal in size and configuration.</p>
                )}
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <button className="btn btn-primary btn-sm">
                  <Download size={14} /> Download Report
                </button>
                <button className="btn btn-ghost btn-sm">
                  Request Second Opinion
                </button>
              </div>
            </div>
          </div>
        ) : activeScan?.status === 'Processing' ? (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
            <div className="animate-spin" style={{ fontSize: '3rem', marginBottom: 16 }}>🧠</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff', marginBottom: 8 }}>AI Analysis in Progress</div>
            <div style={{ color: '#718096', marginBottom: 20 }}>Running tumor detection pipeline...</div>
            <div className="progress-bar" style={{ width: 300, height: 8 }}>
              <motion.div
                className="progress-bar-fill"
                initial={{ width: '10%' }}
                animate={{ width: '90%' }}
                transition={{ duration: 8, ease: 'linear' }}
              />
            </div>
          </div>
        ) : (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 400 }}>
            <Brain size={48} color="#243044" />
            <div style={{ fontSize: '1rem', color: '#4a5568', marginTop: 16 }}>Select a scan to view results</div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
