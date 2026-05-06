import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Activity, Brain, AlertTriangle, Clock, TrendingUp,
  Upload, Zap, Eye, Users, FileText, BarChart3, Box,
  MessageCircle, Settings, ScanSearch, Stethoscope
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts';

const weeklyData = [
  { day: 'Mon', scans: 12, detected: 4 },
  { day: 'Tue', scans: 18, detected: 6 },
  { day: 'Wed', scans: 15, detected: 3 },
  { day: 'Thu', scans: 22, detected: 8 },
  { day: 'Fri', scans: 20, detected: 7 },
  { day: 'Sat', scans: 8,  detected: 2 },
  { day: 'Sun', scans: 5,  detected: 1 },
];

const tumorDistribution = [
  { name: 'Glioma',     value: 35, color: '#f5576c' },
  { name: 'Meningioma', value: 28, color: '#fa709a' },
  { name: 'Pituitary',  value: 18, color: '#667eea' },
  { name: 'No Tumor',   value: 19, color: '#43e97b' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.07 } }
};

const itemVariants = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } }
};

/**
 * Quick-action icon tiles (app-launcher style) — the core of the UI4 image.
 */
const quickLinks = [
  { to: '/scan-upload',     icon: Upload,       label: 'Upload Scan',    gradient: 'var(--tile-teal)' },
  { to: '/scan-results',    icon: ScanSearch,   label: 'Results',        gradient: 'var(--tile-pink)' },
  { to: '/patients',        icon: Users,        label: 'Patients',       gradient: 'var(--tile-purple)' },
  { to: '/doctor-portal',   icon: Stethoscope,  label: 'Doctor',         gradient: 'var(--tile-orange)' },
  { to: '/analytics',       icon: BarChart3,    label: 'Analytics',      gradient: 'var(--tile-blue)' },
  { to: '/reports',         icon: FileText,     label: 'Reports',        gradient: 'var(--tile-green)' },
  { to: '/3d-visualization',icon: Box,          label: '3D View',        gradient: 'var(--tile-sky)' },
  { to: '/ai-chat',         icon: MessageCircle,label: 'AI Chat',        gradient: 'var(--tile-coral)' },
];

export default function Dashboard() {
  const { stats, queue, notifications, scans } = useApp();

  return (
    <motion.div variants={containerVariants} initial="hidden" animate="visible">

      {/* Page Header */}
      <motion.div variants={itemVariants} style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h2 style={{
              fontSize: '1.7rem', fontWeight: 800, color: '#1a1a2e',
              letterSpacing: '-0.5px', marginBottom: 4
            }}>
              Good morning, Dr. Patel 👋
            </h2>
            <p style={{ color: '#718096', fontSize: '0.9rem' }}>
              Here's what's happening in your department today.
            </p>
          </div>
          <Link to="/scan-upload" className="btn btn-primary btn-lg" style={{ textDecoration: 'none' }}>
            <Upload size={18} /> Upload New Scan
          </Link>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div className="stats-grid" variants={itemVariants}>
        <div className="stat-card teal">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Activity size={22} /></div>
            <span className="stat-card-change up">↑ 12%</span>
          </div>
          <div className="stat-card-value">{stats.totalScans}</div>
          <div className="stat-card-label">Total Scans Today</div>
        </div>
        <div className="stat-card purple">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Brain size={22} /></div>
            <span className="stat-card-change up">↑ 8%</span>
          </div>
          <div className="stat-card-value">{stats.detectedCases}</div>
          <div className="stat-card-label">Detected Cases</div>
        </div>
        <div className="stat-card danger">
          <div className="stat-card-top">
            <div className="stat-card-icon"><AlertTriangle size={22} /></div>
          </div>
          <div className="stat-card-value">{stats.criticalCases}</div>
          <div className="stat-card-label">Critical Cases</div>
        </div>
        <div className="stat-card info">
          <div className="stat-card-top">
            <div className="stat-card-icon"><Clock size={22} /></div>
            <span className="stat-card-change down">↑ 3</span>
          </div>
          <div className="stat-card-value">{stats.pendingReviews}</div>
          <div className="stat-card-label">Pending Reviews</div>
        </div>
      </motion.div>

      {/* ── Quick Launch — App Icon Grid (UI4 style) ────────── */}
      <motion.div variants={itemVariants} style={{ marginBottom: 24 }}>
        <div style={{ marginBottom: 14 }}>
          <span style={{
            fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase',
            letterSpacing: '1.5px', color: 'rgba(100,116,139,0.7)',
          }}>Quick Access</span>
        </div>

        {/* Glass launcher panel */}
        <div style={{
          background: 'rgba(255,255,255,0.38)',
          border: '1px solid rgba(255,255,255,0.6)',
          borderRadius: 28,
          padding: '24px 20px 20px',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 8px 32px rgba(100,100,200,0.13)',
          position: 'relative',
          overflow: 'hidden',
        }}>
          {/* inner highlight */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: 1,
            background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)',
          }} />

          <div className="icon-grid">
            {quickLinks.map((link, i) => (
              <motion.div
                key={link.to}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 * i, duration: 0.4, ease: 'easeOut' }}
              >
                <Link to={link.to} className="icon-tile" style={{ textDecoration: 'none' }}>
                  <div className="icon-tile-icon" style={{ background: link.gradient }}>
                    <link.icon size={24} />
                  </div>
                  <span className="icon-tile-label">{link.label}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Charts Row */}
      <motion.div className="grid-2" variants={itemVariants} style={{ marginBottom: 24 }}>
        {/* Weekly Scans Chart */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Weekly Scan Activity</div>
              <div className="card-subtitle">Scans processed this week</div>
            </div>
            <span className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <TrendingUp size={11} /> +15%
            </span>
          </div>
          <div style={{ height: 240 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="gradScans" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#667eea" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#667eea" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradDetected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#f5576c" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#f5576c" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,126,234,0.08)" />
                <XAxis dataKey="day" stroke="rgba(100,116,139,0.5)" fontSize={12} />
                <YAxis stroke="rgba(100,116,139,0.5)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.85)',
                    border: '1px solid rgba(102,126,234,0.2)',
                    borderRadius: 12,
                    color: '#1a1a2e',
                    fontSize: 13,
                    backdropFilter: 'blur(12px)',
                    boxShadow: '0 8px 24px rgba(100,100,200,0.15)',
                  }}
                />
                <Area type="monotone" dataKey="scans"    stroke="#667eea" strokeWidth={2.5} fill="url(#gradScans)"    dot={false} />
                <Area type="monotone" dataKey="detected" stroke="#f5576c" strokeWidth={2.5} fill="url(#gradDetected)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tumor Distribution */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Tumor Type Distribution</div>
              <div className="card-subtitle">Classification breakdown</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <div style={{ width: 190, height: 190, flexShrink: 0 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={tumorDistribution}
                    cx="50%" cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {tumorDistribution.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(255,255,255,0.85)',
                      border: '1px solid rgba(102,126,234,0.2)',
                      borderRadius: 12,
                      color: '#1a1a2e',
                      fontSize: 13,
                      backdropFilter: 'blur(12px)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              {tumorDistribution.map(item => (
                <div key={item.name} style={{
                  display: 'flex', alignItems: 'center', gap: 10, marginBottom: 13
                }}>
                  <div style={{
                    width: 10, height: 10, borderRadius: '50%',
                    background: item.color, flexShrink: 0,
                    boxShadow: `0 2px 6px ${item.color}55`
                  }} />
                  <span style={{ flex: 1, fontSize: '0.86rem', color: '#718096' }}>{item.name}</span>
                  <span style={{ fontWeight: 800, color: '#1a1a2e', fontSize: '0.95rem' }}>{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row */}
      <motion.div className="grid-2" variants={itemVariants}>
        {/* Patient Queue */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Patient Queue</div>
              <div className="card-subtitle">{queue.length} patients in queue</div>
            </div>
            <span className="badge badge-info animate-pulse" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Zap size={11} /> Live
            </span>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Scan Type</th>
                <th>Priority</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {queue.map(item => (
                <tr key={item.id}>
                  <td style={{ fontWeight: 600, color: '#1a1a2e' }}>{item.patient}</td>
                  <td>{item.scanType}</td>
                  <td>
                    <span className={`badge ${
                      item.priority === 'Critical' ? 'badge-critical' :
                      item.priority === 'High'     ? 'badge-warning'  : 'badge-info'
                    }`}>
                      {item.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${
                      item.status === 'Processing'        ? 'badge-teal'    :
                      item.status === 'Ready for Review' ? 'badge-warning' : 'badge-info'
                    }`}>
                      {item.status === 'Processing' && <span className="animate-spin" style={{ display: 'inline-block' }}>⟳ </span>}
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Alerts */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Recent Alerts</div>
              <div className="card-subtitle">Critical notifications</div>
            </div>
          </div>
          <div>
            {notifications.slice(0, 5).map(notif => (
              <div key={notif.id} className={`notification-item ${!notif.read ? 'unread' : ''}`}>
                <div className={`notification-dot ${notif.type}`} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>
                    {notif.title}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#718096', lineHeight: 1.45 }}>
                    {notif.message}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(113,128,150,0.6)', marginTop: 4 }}>
                    {notif.time}
                  </div>
                </div>
                {!notif.read && (
                  <div style={{
                    width: 7, height: 7, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#667eea,#764ba2)',
                    alignSelf: 'center', flexShrink: 0,
                    boxShadow: '0 2px 6px rgba(102,126,234,0.4)',
                  }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* AI Model Banner */}
      <motion.div variants={itemVariants} style={{ marginTop: 24 }}>
        <div className="card" style={{
          background: 'linear-gradient(135deg, rgba(102,126,234,0.08), rgba(118,75,162,0.08))',
          border: '1px solid rgba(102,126,234,0.2)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 50, height: 50, borderRadius: 14,
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', boxShadow: '0 4px 16px rgba(102,126,234,0.35)',
              }}>
                🤖
              </div>
              <div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: '#1a1a2e' }}>
                  AI Model: NeuroNet v3.2 — ResNet50 + EfficientNet Ensemble
                </div>
                <div style={{ fontSize: '0.8rem', color: '#718096', marginTop: 2 }}>
                  Overall Accuracy: <span style={{ color: '#667eea', fontWeight: 800 }}>96.8%</span> •
                  Last Updated: Apr 10, 2026 •
                  Trained on 48,000+ annotated MRI scans
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {[
                { label: 'Sensitivity', value: '98.2%', color: '#4facfe' },
                { label: 'Specificity', value: '95.4%', color: '#764ba2' },
                { label: 'F1 Score',    value: '97.1%', color: '#f5576c' },
              ].map(m => (
                <div key={m.label} style={{
                  textAlign: 'center', padding: '8px 18px',
                  background: 'rgba(255,255,255,0.5)',
                  borderRadius: 14,
                  border: '1px solid rgba(255,255,255,0.65)',
                  backdropFilter: 'blur(10px)',
                }}>
                  <div style={{ fontSize: '1.25rem', fontWeight: 900, color: m.color }}>{m.value}</div>
                  <div style={{ fontSize: '0.62rem', color: '#718096', textTransform: 'uppercase', letterSpacing: '0.8px', marginTop: 2 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
}
