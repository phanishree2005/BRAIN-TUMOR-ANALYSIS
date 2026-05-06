import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, Shield, Bell, Globe, Database,
  Key, Monitor, Palette, Server, RefreshCw, Save,
  CheckCircle2, AlertTriangle, Cpu, HardDrive
} from 'lucide-react';

export default function Settings() {
  const [activeSection, setActiveSection] = useState('general');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const sections = [
    { id: 'general', icon: SettingsIcon, label: 'General' },
    { id: 'security', icon: Shield, label: 'Security & Auth' },
    { id: 'notifications', icon: Bell, label: 'Notifications' },
    { id: 'ai-model', icon: Cpu, label: 'AI Model' },
    { id: 'storage', icon: Database, label: 'Storage' },
    { id: 'hipaa', icon: Key, label: 'HIPAA Compliance' },
    { id: 'integrations', icon: Globe, label: 'Integrations' },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="page-header">
        <h2>System Settings</h2>
        <p>Configure system preferences, security, AI model settings, and integrations</p>
      </div>

      <div className="grid-1-2">
        {/* Settings Nav */}
        <div className="card" style={{ position: 'sticky', top: 88 }}>
          <div className="card-header">
            <div className="card-title">Settings</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {sections.map(s => (
              <button
                key={s.id}
                className={`nav-link ${activeSection === s.id ? 'active' : ''}`}
                onClick={() => setActiveSection(s.id)}
              >
                <s.icon size={16} />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Settings Content */}
        <div>
          {activeSection === 'general' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">General Settings</div>
                </div>
                <div className="form-group">
                  <label className="form-label">Institution Name</label>
                  <input className="form-input" defaultValue="NeuroScan Medical Center" />
                </div>
                <div className="form-group">
                  <label className="form-label">Department</label>
                  <input className="form-input" defaultValue="Neuroradiology" />
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label">Language</label>
                    <select className="form-select">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>Hindi</option>
                      <option>Mandarin</option>
                      <option>Arabic</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ flex: 1 }}>
                    <label className="form-label">Timezone</label>
                    <select className="form-select">
                      <option>IST (UTC+5:30)</option>
                      <option>EST (UTC-5)</option>
                      <option>PST (UTC-8)</option>
                      <option>GMT (UTC+0)</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Theme</label>
                  <div style={{ display: 'flex', gap: 10 }}>
                    {[
                      { name: 'Dark (Medical)', color: '#0a0e1a', active: true },
                      { name: 'Deep Navy', color: '#0d1321', active: false },
                      { name: 'Midnight', color: '#111827', active: false },
                    ].map(t => (
                      <div
                        key={t.name}
                        style={{
                          padding: '10px 16px', borderRadius: 10, cursor: 'pointer',
                          background: t.active ? 'rgba(20,184,166,0.1)' : 'transparent',
                          border: `2px solid ${t.active ? '#14b8a6' : 'rgba(20,184,166,0.1)'}`,
                          transition: 'all 0.2s',
                        }}
                      >
                        <div style={{
                          width: 24, height: 24, borderRadius: 6,
                          background: t.color, marginBottom: 6,
                          border: '1px solid rgba(255,255,255,0.1)',
                        }} />
                        <div style={{ fontSize: '0.72rem', color: t.active ? '#14b8a6' : '#718096' }}>{t.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">Authentication & Access Control</div>
                </div>
                <div className="form-group">
                  <label className="form-label">Authentication Method</label>
                  <select className="form-select">
                    <option>JWT + OAuth2 + MFA</option>
                    <option>JWT + OAuth2</option>
                    <option>SAML 2.0</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16 }}>
                  {[
                    { label: 'Multi-Factor Authentication (MFA)', enabled: true },
                    { label: 'Session Timeout (30 min)', enabled: true },
                    { label: 'IP Whitelisting', enabled: false },
                    { label: 'Password Complexity Rules', enabled: true },
                    { label: 'Biometric Login Support', enabled: false },
                  ].map(opt => (
                    <div key={opt.label} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '10px 14px', borderRadius: 10,
                      background: 'rgba(20,184,166,0.03)',
                      border: '1px solid rgba(20,184,166,0.06)',
                    }}>
                      <span style={{ fontSize: '0.85rem', color: '#a0aec0' }}>{opt.label}</span>
                      <div style={{
                        width: 42, height: 22, borderRadius: 11,
                        background: opt.enabled ? '#14b8a6' : '#243044',
                        padding: 2, cursor: 'pointer', transition: 'all 0.2s',
                        display: 'flex', alignItems: opt.enabled ? 'center' : 'center',
                        justifyContent: opt.enabled ? 'flex-end' : 'flex-start',
                      }}>
                        <div style={{
                          width: 18, height: 18, borderRadius: '50%',
                          background: '#fff',
                          boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16 }}>
                  <div className="form-label">User Roles</div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['Admin', 'Doctor', 'Radiologist', 'Patient', 'Researcher'].map(role => (
                      <span key={role} className="badge badge-teal">{role}</span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'ai-model' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">AI Model Configuration</div>
                </div>
                <div style={{
                  padding: 16, borderRadius: 12,
                  background: 'linear-gradient(135deg, rgba(20,184,166,0.08), rgba(99,102,241,0.08))',
                  border: '1px solid rgba(20,184,166,0.2)',
                  marginBottom: 16,
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff' }}>Active Model: NeuroNet v3.2</div>
                      <div style={{ fontSize: '0.78rem', color: '#718096', marginTop: 2 }}>ResNet50 + EfficientNet-B4 Ensemble</div>
                    </div>
                    <span className="badge badge-success"><CheckCircle2 size={10} /> Active</span>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Primary Model Architecture</label>
                  <select className="form-select">
                    <option>Ensemble (ResNet50 + EfficientNet-B4)</option>
                    <option>ResNet50</option>
                    <option>EfficientNet-B4</option>
                    <option>VGG16</option>
                    <option>Custom Model</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Confidence Threshold</label>
                  <input className="form-input" type="number" defaultValue="70" min="50" max="99" />
                  <div style={{ fontSize: '0.72rem', color: '#4a5568', marginTop: 4 }}>Minimum confidence % for positive detection</div>
                </div>

                <div className="form-group">
                  <label className="form-label">XAI Method</label>
                  <select className="form-select">
                    <option>Grad-CAM</option>
                    <option>LIME</option>
                    <option>SHAP</option>
                    <option>Attention Maps</option>
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
                  {[
                    { label: 'Auto-Retrain on Override', enabled: true, desc: 'Model improves from clinical corrections' },
                    { label: 'Federated Learning', enabled: false, desc: 'Privacy-preserving collaborative training' },
                    { label: 'Multi-Modal AI Fusion', enabled: false, desc: 'Combine MRI + CT + symptoms' },
                    { label: 'Differential Diagnosis', enabled: true, desc: 'Rule out similar conditions' },
                  ].map(opt => (
                    <div key={opt.label} style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      padding: '12px 14px', borderRadius: 10,
                      background: 'rgba(20,184,166,0.03)',
                      border: '1px solid rgba(20,184,166,0.06)',
                    }}>
                      <div>
                        <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: 500 }}>{opt.label}</div>
                        <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{opt.desc}</div>
                      </div>
                      <div style={{
                        width: 42, height: 22, borderRadius: 11,
                        background: opt.enabled ? '#14b8a6' : '#243044',
                        padding: 2, cursor: 'pointer',
                        display: 'flex', alignItems: 'center',
                        justifyContent: opt.enabled ? 'flex-end' : 'flex-start',
                      }}>
                        <div style={{
                          width: 18, height: 18, borderRadius: '50%',
                          background: '#fff',
                        }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Stats */}
              <div className="card">
                <div className="card-header">
                  <div className="card-title">Model Performance</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                  {[
                    { label: 'Accuracy', value: '96.8%', color: '#14b8a6' },
                    { label: 'Sensitivity', value: '98.2%', color: '#6366f1' },
                    { label: 'Specificity', value: '95.4%', color: '#f59e0b' },
                    { label: 'F1 Score', value: '97.1%', color: '#10b981' },
                    { label: 'AUC-ROC', value: '98.5%', color: '#3b82f6' },
                    { label: 'Inference', value: '95ms', color: '#ec4899' },
                  ].map(m => (
                    <div key={m.label} style={{
                      textAlign: 'center', padding: 12, borderRadius: 10,
                      background: 'rgba(20,184,166,0.03)',
                    }}>
                      <div style={{ fontSize: '1.3rem', fontWeight: 800, color: m.color }}>{m.value}</div>
                      <div style={{ fontSize: '0.72rem', color: '#4a5568', marginTop: 2 }}>{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'notifications' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card">
                <div className="card-header"><div className="card-title">Notification Preferences</div></div>
                {[
                  { label: 'Critical Tumor Detection', desc: 'Immediate alert on critical findings', email: true, sms: true, push: true },
                  { label: 'Scan Processing Complete', desc: 'When AI analysis finishes', email: true, sms: false, push: true },
                  { label: 'Pending Review Reminder', desc: 'Unreviewed scans after 1 hour', email: true, sms: false, push: true },
                  { label: 'Second Opinion Requests', desc: 'When doctor requests second opinion', email: true, sms: true, push: true },
                  { label: 'System Updates', desc: 'Model updates and maintenance', email: true, sms: false, push: false },
                ].map(n => (
                  <div key={n.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 0', borderBottom: '1px solid rgba(20,184,166,0.06)',
                  }}>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff' }}>{n.label}</div>
                      <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{n.desc}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 12 }}>
                      {['Email', 'SMS', 'Push'].map((ch, i) => {
                        const on = [n.email, n.sms, n.push][i];
                        return (
                          <div key={ch} style={{ textAlign: 'center' }}>
                            <div style={{ fontSize: '0.65rem', color: '#4a5568', marginBottom: 4 }}>{ch}</div>
                            <div style={{
                              width: 32, height: 18, borderRadius: 9,
                              background: on ? '#14b8a6' : '#243044',
                              padding: 1.5, cursor: 'pointer',
                              display: 'flex', alignItems: 'center',
                              justifyContent: on ? 'flex-end' : 'flex-start',
                            }}>
                              <div style={{ width: 15, height: 15, borderRadius: '50%', background: '#fff' }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'storage' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header"><div className="card-title">Storage Configuration</div></div>
                <div className="form-group">
                  <label className="form-label">Primary Storage</label>
                  <select className="form-select">
                    <option>AWS S3 (HIPAA-compliant)</option>
                    <option>Azure Blob Storage</option>
                    <option>Google Cloud Storage</option>
                    <option>Local DICOM Server (Orthanc)</option>
                  </select>
                </div>
                <div style={{
                  padding: 16, borderRadius: 10,
                  background: 'rgba(20,184,166,0.05)',
                  border: '1px solid rgba(20,184,166,0.1)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                    <span style={{ fontSize: '0.85rem', color: '#a0aec0' }}>Storage Used</span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fff' }}>247 GB / 1 TB</span>
                  </div>
                  <div className="progress-bar" style={{ height: 8 }}>
                    <div className="progress-bar-fill" style={{ width: '24.7%' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                    <span style={{ fontSize: '0.72rem', color: '#4a5568' }}>DICOM: 180 GB • Reports: 15 GB • Models: 52 GB</span>
                    <span style={{ fontSize: '0.72rem', color: '#14b8a6' }}>24.7% used</span>
                  </div>
                </div>
              </div>
              <div className="card">
                <div className="card-header"><div className="card-title">Database</div></div>
                {[
                  { name: 'PostgreSQL', status: 'Connected', desc: 'Primary relational database', icon: <Database size={18} color="#14b8a6" /> },
                  { name: 'Redis', status: 'Connected', desc: 'Cache & session store', icon: <Server size={18} color="#ef4444" /> },
                  { name: 'MongoDB', status: 'Connected', desc: 'Unstructured data store', icon: <HardDrive size={18} color="#10b981" /> },
                ].map(db => (
                  <div key={db.name} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 0', borderBottom: '1px solid rgba(20,184,166,0.06)',
                  }}>
                    {db.icon}
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff' }}>{db.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{db.desc}</div>
                    </div>
                    <span className="badge badge-success">{db.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'hipaa' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                  <div className="card-title">HIPAA Compliance Dashboard</div>
                  <span className="badge badge-success"><Shield size={10} /> Compliant</span>
                </div>
                {[
                  { label: 'Data Encryption (AES-256)', status: 'Active', ok: true },
                  { label: 'Audit Logging', status: 'Active', ok: true },
                  { label: 'Access Control (RBAC)', status: 'Active', ok: true },
                  { label: 'PHI De-identification', status: 'Active', ok: true },
                  { label: 'Data Backup (Daily)', status: 'Active', ok: true },
                  { label: 'Breach Notification System', status: 'Active', ok: true },
                  { label: 'Business Associate Agreements', status: 'Pending Review', ok: false },
                ].map(c => (
                  <div key={c.label} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '12px 0', borderBottom: '1px solid rgba(20,184,166,0.06)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {c.ok ? <CheckCircle2 size={16} color="#10b981" /> : <AlertTriangle size={16} color="#f59e0b" />}
                      <span style={{ fontSize: '0.88rem', color: '#a0aec0' }}>{c.label}</span>
                    </div>
                    <span className={`badge ${c.ok ? 'badge-success' : 'badge-warning'}`}>{c.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeSection === 'integrations' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="card">
                <div className="card-header">
                  <div className="card-title">External Integrations</div>
                </div>
                {[
                  { name: 'HL7 FHIR EHR', status: 'Connected', desc: 'Electronic Health Records integration' },
                  { name: 'Twilio / SendGrid', status: 'Connected', desc: 'SMS & Email notifications' },
                  { name: 'DICOM Server (Orthanc)', status: 'Connected', desc: 'Medical imaging storage' },
                  { name: 'Hyperledger Fabric', status: 'Configured', desc: 'Blockchain medical records' },
                  { name: 'Apple HealthKit', status: 'Available', desc: 'Wearable device data sync' },
                  { name: 'Surescripts / DrFirst', status: 'Available', desc: 'E-prescriptions & pharmacy' },
                  { name: 'Insurance Pre-Auth API', status: 'Available', desc: 'Automated pre-authorization' },
                  { name: 'Telemedicine (WebRTC)', status: 'Connected', desc: 'Video consultations' },
                ].map(int => (
                  <div key={int.name} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '14px 0', borderBottom: '1px solid rgba(20,184,166,0.06)',
                  }}>
                    <div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#fff' }}>{int.name}</div>
                      <div style={{ fontSize: '0.72rem', color: '#4a5568' }}>{int.desc}</div>
                    </div>
                    <span className={`badge ${
                      int.status === 'Connected' ? 'badge-success' :
                      int.status === 'Configured' ? 'badge-teal' : 'badge-info'
                    }`}>
                      {int.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Save Button */}
          <div style={{ marginTop: 20, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button className="btn btn-secondary">Cancel</button>
            <button className="btn btn-primary" onClick={handleSave} id="save-settings-btn">
              {saved ? <><CheckCircle2 size={16} /> Saved!</> : <><Save size={16} /> Save Changes</>}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
