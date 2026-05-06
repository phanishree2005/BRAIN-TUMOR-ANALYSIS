import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, TrendingUp, Users, Brain, Globe, Calendar,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, RadarChart, Radar, PolarGrid,
  PolarAngleAxis, PolarRadiusAxis, Legend
} from 'recharts';

const monthlyDetections = [
  { month: 'Jan', glioma: 12, meningioma: 8, pituitary: 5, noTumor: 25 },
  { month: 'Feb', glioma: 15, meningioma: 10, pituitary: 7, noTumor: 28 },
  { month: 'Mar', glioma: 11, meningioma: 12, pituitary: 4, noTumor: 32 },
  { month: 'Apr', glioma: 18, meningioma: 9, pituitary: 8, noTumor: 22 },
  { month: 'May', glioma: 14, meningioma: 11, pituitary: 6, noTumor: 30 },
  { month: 'Jun', glioma: 20, meningioma: 13, pituitary: 9, noTumor: 27 },
  { month: 'Jul', glioma: 16, meningioma: 7, pituitary: 5, noTumor: 35 },
  { month: 'Aug', glioma: 22, meningioma: 14, pituitary: 10, noTumor: 24 },
  { month: 'Sep', glioma: 13, meningioma: 10, pituitary: 6, noTumor: 31 },
  { month: 'Oct', glioma: 17, meningioma: 12, pituitary: 8, noTumor: 29 },
  { month: 'Nov', glioma: 19, meningioma: 15, pituitary: 7, noTumor: 26 },
  { month: 'Dec', glioma: 21, meningioma: 11, pituitary: 9, noTumor: 33 },
];

const ageDistribution = [
  { age: '0-20', male: 5, female: 3 },
  { age: '21-30', male: 12, female: 10 },
  { age: '31-40', male: 18, female: 22 },
  { age: '41-50', male: 28, female: 25 },
  { age: '51-60', male: 35, female: 30 },
  { age: '61-70', male: 22, female: 18 },
  { age: '70+', male: 15, female: 12 },
];

const accuracyTrend = [
  { version: 'v1.0', accuracy: 82.5, sensitivity: 80.1, specificity: 84.2 },
  { version: 'v1.5', accuracy: 87.3, sensitivity: 85.8, specificity: 88.1 },
  { version: 'v2.0', accuracy: 91.8, sensitivity: 90.2, specificity: 92.7 },
  { version: 'v2.5', accuracy: 94.2, sensitivity: 93.1, specificity: 95.0 },
  { version: 'v3.0', accuracy: 95.9, sensitivity: 96.5, specificity: 94.8 },
  { version: 'v3.2', accuracy: 96.8, sensitivity: 98.2, specificity: 95.4 },
];

const modelComparison = [
  { metric: 'Accuracy', ResNet50: 95.2, EfficientNet: 96.1, Ensemble: 96.8, VGG16: 91.3 },
  { metric: 'Sensitivity', ResNet50: 96.8, EfficientNet: 97.2, Ensemble: 98.2, VGG16: 90.1 },
  { metric: 'Specificity', ResNet50: 93.5, EfficientNet: 94.8, Ensemble: 95.4, VGG16: 92.5 },
  { metric: 'F1 Score', ResNet50: 95.0, EfficientNet: 96.5, Ensemble: 97.1, VGG16: 90.8 },
  { metric: 'AUC-ROC', ResNet50: 97.1, EfficientNet: 97.8, Ensemble: 98.5, VGG16: 93.2 },
  { metric: 'Speed (ms)', ResNet50: 85, EfficientNet: 72, Ensemble: 95, VGG16: 110 },
];

const regionData = [
  { name: 'North America', value: 320, color: '#14b8a6' },
  { name: 'Europe', value: 280, color: '#6366f1' },
  { name: 'Asia Pacific', value: 410, color: '#f59e0b' },
  { name: 'South America', value: 95, color: '#10b981' },
  { name: 'Africa', value: 75, color: '#ef4444' },
  { name: 'Middle East', value: 60, color: '#8b5cf6' },
];

const tooltipStyle = {
  background: '#1a2332',
  border: '1px solid rgba(20,184,166,0.2)',
  borderRadius: 10,
  color: '#fff',
  fontSize: 12,
};

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('12m');

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div className="page-header" style={{ marginBottom: 0 }}>
          <h2>Analytics & Intelligence</h2>
          <p>Comprehensive detection trends, accuracy metrics, and population analytics</p>
        </div>
        <div className="tabs" style={{ marginBottom: 0 }}>
          {['7d', '30d', '12m', 'All'].map(r => (
            <button key={r} className={`tab ${timeRange === r ? 'active' : ''}`} onClick={() => setTimeRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="stats-grid" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Scans', value: '2,847', change: '+12.5%', up: true, cls: 'teal', icon: <Brain size={22} /> },
          { label: 'Detection Rate', value: '34.2%', change: '+2.1%', up: true, cls: 'purple', icon: <TrendingUp size={22} /> },
          { label: 'Avg. Confidence', value: '94.6%', change: '+1.8%', up: true, cls: 'info', icon: <BarChart3 size={22} /> },
          { label: 'Patients Served', value: '1,203', change: '+8.3%', up: true, cls: 'danger', icon: <Users size={22} /> },
        ].map(s => (
          <div className={`stat-card ${s.cls}`} key={s.label}>
            <div className="stat-card-top">
              <div className="stat-card-icon">{s.icon}</div>
              <span className={`stat-card-change ${s.up ? 'up' : 'down'}`}>
                {s.up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />} {s.change}
              </span>
            </div>
            <div className="stat-card-value">{s.value}</div>
            <div className="stat-card-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Detection Trends */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Detection Trends by Type</div>
              <div className="card-subtitle">Monthly classification breakdown</div>
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyDetections}>
                <defs>
                  <linearGradient id="gGlioma" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gMeningioma" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gPituitary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,184,166,0.08)" />
                <XAxis dataKey="month" stroke="#4a5568" fontSize={11} />
                <YAxis stroke="#4a5568" fontSize={11} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Area type="monotone" dataKey="glioma" name="Glioma" stroke="#ef4444" fill="url(#gGlioma)" strokeWidth={2} />
                <Area type="monotone" dataKey="meningioma" name="Meningioma" stroke="#f59e0b" fill="url(#gMeningioma)" strokeWidth={2} />
                <Area type="monotone" dataKey="pituitary" name="Pituitary" stroke="#6366f1" fill="url(#gPituitary)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Age/Gender Distribution */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Age & Gender Distribution</div>
              <div className="card-subtitle">Patient demographics breakdown</div>
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ageDistribution} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,184,166,0.08)" />
                <XAxis dataKey="age" stroke="#4a5568" fontSize={11} />
                <YAxis stroke="#4a5568" fontSize={11} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="male" name="Male" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="female" name="Female" fill="#ec4899" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Model Performance */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">AI Model Accuracy Over Versions</div>
              <div className="card-subtitle">Continuous improvement trajectory</div>
            </div>
          </div>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accuracyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(20,184,166,0.08)" />
                <XAxis dataKey="version" stroke="#4a5568" fontSize={11} />
                <YAxis domain={[78, 100]} stroke="#4a5568" fontSize={11} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line type="monotone" dataKey="accuracy" name="Accuracy" stroke="#14b8a6" strokeWidth={2.5} dot={{ fill: '#14b8a6', r: 4 }} />
                <Line type="monotone" dataKey="sensitivity" name="Sensitivity" stroke="#6366f1" strokeWidth={2} dot={{ fill: '#6366f1', r: 3 }} />
                <Line type="monotone" dataKey="specificity" name="Specificity" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Distribution */}
        <div className="card">
          <div className="card-header">
            <div>
              <div className="card-title">Global Detection Distribution</div>
              <div className="card-subtitle">Cases by region (epidemiology)</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 200, height: 250 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={regionData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value" stroke="none">
                    {regionData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div style={{ flex: 1 }}>
              {regionData.map(r => (
                <div key={r.name} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
                  <span style={{ flex: 1, fontSize: '0.82rem', color: '#a0aec0' }}>{r.name}</span>
                  <span style={{ fontWeight: 700, color: '#fff', fontSize: '0.88rem' }}>{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Model Comparison Table */}
      <div className="card">
        <div className="card-header">
          <div>
            <div className="card-title">🤖 Model Benchmark Comparison</div>
            <div className="card-subtitle">Side-by-side performance of different AI architectures</div>
          </div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Metric</th>
              <th>ResNet50</th>
              <th>EfficientNet-B4</th>
              <th>Ensemble (Active)</th>
              <th>VGG16</th>
            </tr>
          </thead>
          <tbody>
            {modelComparison.map(row => (
              <tr key={row.metric}>
                <td style={{ fontWeight: 600, color: '#fff' }}>{row.metric}</td>
                <td>{row.ResNet50}{row.metric !== 'Speed (ms)' ? '%' : 'ms'}</td>
                <td>{row.EfficientNet}{row.metric !== 'Speed (ms)' ? '%' : 'ms'}</td>
                <td>
                  <span style={{ color: '#14b8a6', fontWeight: 700 }}>
                    {row.Ensemble}{row.metric !== 'Speed (ms)' ? '%' : 'ms'}
                  </span>
                  {row.metric !== 'Speed (ms)' && ' ✓'}
                </td>
                <td style={{ color: '#718096' }}>{row.VGG16}{row.metric !== 'Speed (ms)' ? '%' : 'ms'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
