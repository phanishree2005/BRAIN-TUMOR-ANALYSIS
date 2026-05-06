import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard, Upload, ScanSearch, Users, Stethoscope,
  BarChart3, FileText, Box, MessageCircle, Settings,
  Bell, Search, ChevronDown
} from 'lucide-react';

export default function Layout({ children }) {
  const { currentUser, unreadCount } = useApp();
  const location = useLocation();

  const pageTitle = {
    '/': 'Dashboard',
    '/scan-upload': 'MRI Scan Upload',
    '/scan-results': 'Detection Results',
    '/patients': 'Patient Management',
    '/doctor-portal': 'Doctor Portal',
    '/analytics': 'Analytics & Insights',
    '/reports': 'Report Generator',
    '/3d-visualization': '3D Tumor Visualization',
    '/ai-chat': 'AI Medical Assistant',
    '/settings': 'System Settings',
  }[location.pathname] || 'Brain Tumor Detection';

  const navItems = [
    { section: 'Main', items: [
      { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/scan-upload', icon: Upload, label: 'Upload Scan' },
      { to: '/scan-results', icon: ScanSearch, label: 'Detection Results' },
    ]},
    { section: 'Clinical', items: [
      { to: '/patients', icon: Users, label: 'Patients' },
      { to: '/doctor-portal', icon: Stethoscope, label: 'Doctor Portal', badge: 3 },
      { to: '/reports', icon: FileText, label: 'Reports' },
    ]},
    { section: 'Advanced', items: [
      { to: '/analytics', icon: BarChart3, label: 'Analytics' },
      { to: '/3d-visualization', icon: Box, label: '3D Visualization' },
      { to: '/ai-chat', icon: MessageCircle, label: 'AI Assistant' },
    ]},
    { section: 'System', items: [
      { to: '/settings', icon: Settings, label: 'Settings' },
    ]},
  ];

  return (
    <div className="app-layout">
      {/* Animated background blobs */}
      <div className="blob-extra" />

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="sidebar-logo">
            <div className="sidebar-logo-icon">🧠</div>
            <div className="sidebar-logo-text">
              <h1>NeuroScan AI</h1>
              <span>v2.0 Pro</span>
            </div>
          </div>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(section => (
            <div className="nav-section" key={section.section}>
              <div className="nav-section-title">{section.section}</div>
              {section.items.map(item => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  end={item.to === '/'}
                >
                  <item.icon className="nav-icon" size={18} />
                  {item.label}
                  {item.badge && <span className="nav-badge">{item.badge}</span>}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User profile at bottom */}
        <div style={{
          padding: '16px 16px 20px',
          borderTop: '1px solid rgba(255,255,255,0.4)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 11,
            padding: '10px 12px',
            borderRadius: 14,
            background: 'rgba(255,255,255,0.55)',
            border: '1px solid rgba(255,255,255,0.6)',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.8rem', fontWeight: 700, color: '#fff',
              boxShadow: '0 4px 12px rgba(102,126,234,0.3)',
              flexShrink: 0,
            }}>
              {currentUser.initials}
            </div>
            <div>
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a1a2e' }}>{currentUser.name}</div>
              <div style={{ fontSize: '0.68rem', color: '#667eea', fontWeight: 500 }}>{currentUser.role}</div>
            </div>
          </div>
        </div>
      </aside>

      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div>
            <div className="header-title">{pageTitle}</div>
            <div className="header-subtitle">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </div>
          </div>
        </div>
        <div className="header-right">
          <div style={{ position: 'relative', marginRight: 4 }}>
            <Search size={15} style={{
              position: 'absolute', left: 12, top: '50%',
              transform: 'translateY(-50%)', color: 'rgba(113,128,150,0.7)'
            }} />
            <input
              type="text"
              placeholder="Search patients, scans..."
              className="form-input"
              style={{ paddingLeft: 36, width: 230, fontSize: '0.82rem' }}
            />
          </div>
          <button className="header-btn" id="notifications-btn">
            <Bell size={18} />
            {unreadCount > 0 && <span className="badge-dot" />}
          </button>
          <div className="header-profile">
            <div className="header-avatar">{currentUser.initials}</div>
            <div className="header-profile-info">
              <div className="header-profile-name">{currentUser.name}</div>
              <div className="header-profile-role">{currentUser.role}</div>
            </div>
            <ChevronDown size={13} style={{ color: 'rgba(100,116,139,0.6)' }} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="page-container">
          {children}
        </div>
      </main>
    </div>
  );
}
