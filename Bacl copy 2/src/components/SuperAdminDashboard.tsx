import React, { useState } from 'react';
import './SuperAdminDashboard.css';

// Sidebar Navigation Component
const AdminSidebar = ({ activeSection, setActiveSection }: { 
  activeSection: string; 
  setActiveSection: (section: string) => void; 
}) => {
  return (
    <div className="admin-sidebar">
      <div className="sidebar-content">
        {/* Logo */}
        <div className="sidebar-logo">
          <h1 className="logo-text">LUFY</h1>
          <div className="logo-glow"></div>
        </div>

        {/* Navigation Menu */}
        <nav className="sidebar-nav">
          <div 
            className={`nav-item ${activeSection === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveSection('dashboard')}
          >
            <i className="fas fa-tachometer-alt"></i>
            <span>Dashboard</span>
            {activeSection === 'dashboard' && <div className="active-indicator"></div>}
          </div>
          
          <div 
            className={`nav-item primary ${activeSection === 'homepage' ? 'active' : ''}`}
            onClick={() => setActiveSection('homepage')}
          >
            <i className="fas fa-home"></i>
            <span>Homepage Editor</span>
            {activeSection === 'homepage' && <div className="active-indicator"></div>}
          </div>
          
          <div className="nav-item disabled">
            <i className="fas fa-cog"></i>
            <span>Platform Settings</span>
            <span className="coming-soon">Coming Soon</span>
          </div>
        </nav>

        {/* User Info */}
        <div className="sidebar-user">
          <div className="user-avatar">
            <i className="fas fa-user-shield"></i>
          </div>
          <span className="user-role">Super Admin</span>
        </div>
      </div>
    </div>
  );
};

// Header Component
const AdminHeader = () => {
  return (
    <div className="admin-header">
      <div className="header-content">
        <div className="header-title">
          <h1>Welcome to Lufy Super Admin</h1>
          <p>Manage your music platform</p>
        </div>
        <div className="header-profile">
          <div className="profile-avatar">
            <i className="fas fa-user-circle"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

// Dashboard Content Component
const DashboardContent = ({ setActiveSection }: { setActiveSection: (section: string) => void }) => {
  return (
    <div className="dashboard-content">
      <div className="content-grid">
        <div className="main-card">
          <div className="card-header">
            <h2>Homepage Management</h2>
            <div className="card-icon">
              <i className="fas fa-edit"></i>
            </div>
          </div>
          <div className="card-body">
            <p className="card-description">
              Update hero text, section titles, and main content for your music platform homepage
            </p>
            <div className="card-actions">
              <button 
                className="btn-primary"
                onClick={() => setActiveSection('homepage')}
              >
                <i className="fas fa-edit"></i>
                Edit Homepage
              </button>
            </div>
            <div className="card-meta">
              <span className="last-updated">
                <i className="fas fa-clock"></i>
                Last updated: {new Date().toLocaleDateString()} at {new Date().toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Homepage Editor Component
const HomepageEditor = ({ onClose }: { onClose: () => void }) => {
  const [formData, setFormData] = useState({
    heroTitle: 'Build Your Music Empire',
    heroSubtitle: 'The all-in-one platform where artists and producers create branded mini-sites for music, beats, merch, events, and fan engagement',
    ctaButtonText: 'Start Building Your Empire',
    sectionTitle1: 'Features',
    sectionTitle2: 'Pricing',
    sectionTitle3: 'About'
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    // Show success message or close editor
    onClose();
  };

  return (
    <div className="homepage-editor">
      <div className="editor-header">
        <h2>Homepage Editor</h2>
        <button className="close-btn" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
      </div>
      
      <div className="editor-content">
        <div className="form-section">
          <label className="form-label">Hero Title</label>
          <input
            type="text"
            className="form-input large"
            value={formData.heroTitle}
            onChange={(e) => handleInputChange('heroTitle', e.target.value)}
            placeholder="Enter hero title"
          />
        </div>

        <div className="form-section">
          <label className="form-label">Hero Subtitle</label>
          <textarea
            className="form-textarea"
            value={formData.heroSubtitle}
            onChange={(e) => handleInputChange('heroSubtitle', e.target.value)}
            placeholder="Enter hero subtitle"
            rows={3}
          />
        </div>

        <div className="form-section">
          <label className="form-label">Main CTA Button Text</label>
          <input
            type="text"
            className="form-input"
            value={formData.ctaButtonText}
            onChange={(e) => handleInputChange('ctaButtonText', e.target.value)}
            placeholder="Enter button text"
          />
        </div>

        <div className="form-row">
          <div className="form-section">
            <label className="form-label">Section Title 1</label>
            <input
              type="text"
              className="form-input"
              value={formData.sectionTitle1}
              onChange={(e) => handleInputChange('sectionTitle1', e.target.value)}
              placeholder="Enter section title"
            />
          </div>
          <div className="form-section">
            <label className="form-label">Section Title 2</label>
            <input
              type="text"
              className="form-input"
              value={formData.sectionTitle2}
              onChange={(e) => handleInputChange('sectionTitle2', e.target.value)}
              placeholder="Enter section title"
            />
          </div>
        </div>

        <div className="editor-actions">
          <button className="btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button 
            className={`btn-primary ${isSaving ? 'loading' : ''}`}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <i className="fas fa-spinner fa-spin"></i>
                Saving...
              </>
            ) : (
              <>
                <i className="fas fa-save"></i>
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Main Super Admin Dashboard Component
const SuperAdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [showEditor, setShowEditor] = useState(false);

  React.useEffect(() => {
    if (activeSection === 'homepage') {
      setShowEditor(true);
    } else {
      setShowEditor(false);
    }
  }, [activeSection]);

  return (
    <div className="super-admin-dashboard">
      <AdminSidebar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />
      
      <div className="admin-main">
        <AdminHeader />
        
        <div className="admin-content">
          {activeSection === 'dashboard' && (
            <DashboardContent setActiveSection={setActiveSection} />
          )}
        </div>
      </div>

      {/* Homepage Editor Modal */}
      {showEditor && (
        <div className="editor-overlay">
          <HomepageEditor onClose={() => {
            setShowEditor(false);
            setActiveSection('dashboard');
          }} />
        </div>
      )}
    </div>
  );
};

export default SuperAdminDashboard;
