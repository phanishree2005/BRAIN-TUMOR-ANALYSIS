import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import {
  UserPlus, Search, Filter, MoreVertical, Eye,
  FileText, Calendar, ChevronDown, X
} from 'lucide-react';

export default function Patients() {
  const { patients, addPatient } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [newPatient, setNewPatient] = useState({
    name: '', age: '', gender: 'Male', doctor: 'Dr. Smith',
  });

  const filtered = patients.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === 'All' || p.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const handleAddPatient = () => {
    if (!newPatient.name || !newPatient.age) return;
    addPatient(newPatient);
    setNewPatient({ name: '', age: '', gender: 'Male', doctor: 'Dr. Smith' });
    setShowModal(false);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>Patient Management</h2>
        <p>Manage patient records, scan history, and clinical reports</p>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap' }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 240 }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#4a5568' }} />
          <input
            className="form-input"
            placeholder="Search patients by name or ID..."
            style={{ paddingLeft: 36 }}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            id="patient-search"
          />
        </div>
        <select
          className="form-select"
          style={{ width: 160 }}
          value={filterStatus}
          onChange={e => setFilterStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Critical">Critical</option>
          <option value="Pending Review">Pending Review</option>
          <option value="Discharged">Discharged</option>
        </select>
        <button className="btn btn-primary" onClick={() => setShowModal(true)} id="add-patient-btn">
          <UserPlus size={16} /> Add Patient
        </button>
      </div>

      {/* Patient Stats */}
      <div className="stats-grid" style={{ marginBottom: 20 }}>
        {[
          { label: 'Total Patients', value: patients.length, cls: 'teal', icon: '👥' },
          { label: 'Active', value: patients.filter(p => p.status === 'Active').length, cls: 'info', icon: '🟢' },
          { label: 'Critical', value: patients.filter(p => p.status === 'Critical').length, cls: 'danger', icon: '🔴' },
          { label: 'Discharged', value: patients.filter(p => p.status === 'Discharged').length, cls: 'purple', icon: '✅' },
        ].map(s => (
          <div className={`stat-card ${s.cls}`} key={s.label}>
            <div className="stat-card-top">
              <div className="stat-card-icon" style={{ fontSize: '1.3rem' }}>{s.icon}</div>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Patient Table */}
      <div className="card">
        <div className="card-header">
          <div className="card-title">Patient Records</div>
          <span className="badge badge-teal">{filtered.length} results</span>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Patient</th>
              <th>ID</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Diagnosis</th>
              <th>Severity</th>
              <th>Status</th>
              <th>Last Scan</th>
              <th>Doctor</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(patient => (
              <tr key={patient.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="patient-avatar" style={{ background: patient.avatar }}>
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span style={{ fontWeight: 600, color: '#fff' }}>{patient.name}</span>
                  </div>
                </td>
                <td><span style={{ fontFamily: 'var(--font-mono)', color: '#14b8a6' }}>{patient.id}</span></td>
                <td>{patient.age}</td>
                <td>{patient.gender}</td>
                <td>
                  <span className={`badge ${
                    patient.diagnosis === 'Glioma' ? 'badge-critical' :
                    patient.diagnosis === 'Meningioma' ? 'badge-warning' :
                    patient.diagnosis === 'Pituitary' ? 'badge-purple' :
                    patient.diagnosis === 'No Tumor' ? 'badge-success' : 'badge-info'
                  }`}>
                    {patient.diagnosis}
                  </span>
                </td>
                <td>
                  <div className="severity-bar">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div
                        key={i}
                        className={`severity-segment ${
                          patient.severity === 'Critical' && i <= 5 ? 'active-critical' :
                          patient.severity === 'Moderate' && i <= 3 ? 'active-moderate' :
                          patient.severity === 'Low' && i <= 1 ? 'active-low' : ''
                        }`}
                      />
                    ))}
                  </div>
                </td>
                <td>
                  <span className={`badge ${
                    patient.status === 'Active' ? 'badge-success' :
                    patient.status === 'Critical' ? 'badge-critical' :
                    patient.status === 'Pending Review' ? 'badge-warning' : 'badge-info'
                  }`}>
                    {patient.status}
                  </span>
                </td>
                <td style={{ fontSize: '0.82rem' }}>{patient.lastScan}</td>
                <td style={{ fontSize: '0.82rem' }}>{patient.doctor}</td>
                <td>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}>
                      <Eye size={14} />
                    </button>
                    <button className="btn btn-ghost btn-sm" style={{ padding: '4px 8px' }}>
                      <FileText size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Patient Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <motion.div
            className="modal"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="modal-header">
              <div className="modal-title">Add New Patient</div>
              <button className="modal-close" onClick={() => setShowModal(false)}><X size={18} /></button>
            </div>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className="form-input"
                placeholder="Enter patient name..."
                value={newPatient.name}
                onChange={e => setNewPatient(p => ({ ...p, name: e.target.value }))}
                id="new-patient-name"
              />
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Age *</label>
                <input
                  className="form-input"
                  type="number"
                  placeholder="Age"
                  value={newPatient.age}
                  onChange={e => setNewPatient(p => ({ ...p, age: e.target.value }))}
                  id="new-patient-age"
                />
              </div>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Gender</label>
                <select
                  className="form-select"
                  value={newPatient.gender}
                  onChange={e => setNewPatient(p => ({ ...p, gender: e.target.value }))}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Assigned Doctor</label>
              <select
                className="form-select"
                value={newPatient.doctor}
                onChange={e => setNewPatient(p => ({ ...p, doctor: e.target.value }))}
              >
                <option>Dr. Smith</option>
                <option>Dr. Patel</option>
                <option>Dr. Lee</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 24 }}>
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAddPatient} id="save-patient-btn">
                <UserPlus size={16} /> Add Patient
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
}
