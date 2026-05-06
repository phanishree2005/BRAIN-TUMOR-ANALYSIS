import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import {
  Upload, FileImage, X, Check, AlertCircle, Loader2,
  Image, File, Zap
} from 'lucide-react';

export default function ScanUpload() {
  const { patients, addScan } = useApp();
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [scanType, setScanType] = useState('MRI T1');
  const [notes, setNotes] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      name: file.name,
      size: file.size,
      preview: URL.createObjectURL(file),
      type: file.type,
    }));
    setFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'application/dicom': ['.dcm'],
    },
    multiple: true,
  });

  const removeFile = (idx) => {
    setFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleUpload = async () => {
    if (!files.length || !selectedPatient) return;

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    await new Promise(r => setTimeout(r, 2000));
    clearInterval(interval);
    setUploadProgress(100);

    const patient = patients.find(p => p.id === selectedPatient);
    const scanId = addScan({
      patientId: selectedPatient,
      patientName: patient?.name || 'Unknown',
      type: scanType,
      notes,
    });

    setTimeout(() => {
      setUploading(false);
      navigate('/scan-results');
    }, 500);
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>Upload MRI Scan</h2>
        <p>Upload brain MRI scans for AI-powered tumor detection and classification</p>
      </div>

      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Upload Zone */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Scan Files</div>
            <span className="badge badge-teal">JPEG / PNG / DICOM</span>
          </div>

          <div
            {...getRootProps()}
            className={`upload-zone ${isDragActive ? 'active' : ''}`}
            id="upload-dropzone"
          >
            <input {...getInputProps()} />
            <div className="upload-zone-icon">
              <Upload size={28} />
            </div>
            <h3>{isDragActive ? 'Drop files here...' : 'Drag & Drop MRI Scans'}</h3>
            <p>or click to browse • JPEG, PNG, DICOM supported</p>
            <p style={{ marginTop: 8, fontSize: '0.75rem', color: '#4a5568' }}>
              Max file size: 50MB per file • Multiple files supported
            </p>
          </div>

          {/* File List */}
          {files.length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: '#fff', marginBottom: 10 }}>
                Uploaded Files ({files.length})
              </div>
              {files.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '10px 14px', borderRadius: 10,
                    background: 'rgba(20, 184, 166, 0.05)',
                    border: '1px solid rgba(20, 184, 166, 0.1)',
                    marginBottom: 8,
                  }}
                >
                  {f.type?.startsWith('image') ? (
                    <img
                      src={f.preview}
                      alt=""
                      style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }}
                    />
                  ) : (
                    <div style={{
                      width: 48, height: 48, borderRadius: 8,
                      background: 'rgba(99,102,241,0.15)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <File size={20} color="#818cf8" />
                    </div>
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>{f.name}</div>
                    <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{formatSize(f.size)}</div>
                  </div>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeFile(i); }}
                    style={{
                      width: 28, height: 28, borderRadius: 6,
                      border: '1px solid rgba(239,68,68,0.3)',
                      background: 'transparent', color: '#ef4444',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer',
                    }}
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Patient & Scan Info */}
        <div className="card">
          <div className="card-header">
            <div className="card-title">Scan Information</div>
          </div>

          <div className="form-group">
            <label className="form-label">Patient *</label>
            <select
              className="form-select"
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              id="patient-select"
            >
              <option value="">Select patient...</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name} ({p.id})</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Scan Type</label>
            <select
              className="form-select"
              value={scanType}
              onChange={(e) => setScanType(e.target.value)}
              id="scan-type-select"
            >
              <option>MRI T1</option>
              <option>MRI T2</option>
              <option>MRI T1+C</option>
              <option>MRI T2-FLAIR</option>
              <option>CT Scan</option>
              <option>PET Scan</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Clinical Notes</label>
            <textarea
              className="form-input"
              placeholder="Add clinical notes, symptoms, or context..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              id="clinical-notes"
            />
          </div>

          {/* AI Processing Options */}
          <div style={{
            padding: 16, borderRadius: 12,
            background: 'rgba(20,184,166,0.05)',
            border: '1px solid rgba(20,184,166,0.1)',
            marginBottom: 16,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Zap size={16} color="#14b8a6" />
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>AI Analysis Options</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Tumor Detection & Classification', checked: true },
                { label: 'Grad-CAM Heatmap Generation', checked: true },
                { label: 'Differential Diagnosis', checked: false },
                { label: 'Tumor Growth Prediction', checked: false },
              ].map(opt => (
                <label key={opt.label} style={{
                  display: 'flex', alignItems: 'center', gap: 8,
                  fontSize: '0.82rem', color: '#a0aec0', cursor: 'pointer'
                }}>
                  <input type="checkbox" defaultChecked={opt.checked} />
                  {opt.label}
                </label>
              ))}
            </div>
          </div>

          {/* Upload Progress */}
          {uploading && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              style={{ marginBottom: 16 }}
            >
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                marginBottom: 8,
              }}>
                <span style={{ fontSize: '0.82rem', color: '#2dd4bf', fontWeight: 600 }}>
                  <Loader2 size={14} className="animate-spin" style={{ display: 'inline', marginRight: 6 }} />
                  {uploadProgress < 50 ? 'Uploading...' :
                   uploadProgress < 80 ? 'Processing DICOM...' :
                   uploadProgress < 100 ? 'Running AI Analysis...' : 'Complete!'}
                </span>
                <span style={{ fontSize: '0.82rem', color: '#fff', fontWeight: 700 }}>
                  {Math.min(100, Math.round(uploadProgress))}%
                </span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${Math.min(100, uploadProgress)}%` }} />
              </div>
            </motion.div>
          )}

          <button
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
            onClick={handleUpload}
            disabled={!files.length || !selectedPatient || uploading}
            id="submit-scan-btn"
          >
            {uploading ? (
              <><Loader2 size={18} className="animate-spin" /> Processing...</>
            ) : (
              <><Upload size={18} /> Submit for AI Analysis</>
            )}
          </button>
        </div>
      </div>

      {/* Preview Section */}
      {files.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card"
        >
          <div className="card-header">
            <div className="card-title">Image Preview</div>
            <span className="badge badge-info">{files.length} file(s)</span>
          </div>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 16,
          }}>
            {files.filter(f => f.type?.startsWith('image')).map((f, i) => (
              <div key={i} style={{
                borderRadius: 12, overflow: 'hidden',
                border: '1px solid rgba(20,184,166,0.15)',
                background: '#0a0e1a',
              }}>
                <img
                  src={f.preview}
                  alt={f.name}
                  style={{ width: '100%', height: 200, objectFit: 'cover' }}
                />
                <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#718096' }}>
                  {f.name}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
