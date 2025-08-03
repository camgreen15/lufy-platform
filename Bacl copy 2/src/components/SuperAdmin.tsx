import React, { useState } from 'react';
import './SuperAdmin.css';

// Navigation Component
const SuperAdminNavigation = () => {
  return (
    <nav className="super-admin-nav">
      <div className="nav-container">
        <div className="nav-brand">
          <div className="brand-icon">
            <i className="fas fa-crown"></i>
          </div>
          <span className="brand-text">Lufy SuperAdmin</span>
        </div>
        
        <div className="nav-actions">
          <button className="nav-btn">
            <i className="fas fa-bell"></i>
            <span className="notification-badge">3</span>
          </button>
          <button className="nav-btn">
            <i className="fas fa-user-shield"></i>
          </button>
        </div>
      </div>
    </nav>
  );
};

// Hero Section Component
const SuperAdminHero = () => {
  return (
    <section className="super-admin-hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-shield-alt"></i>
            <span>Super Administrator</span>
          </div>
          
          <h1 className="hero-title">
            Platform <span className="gradient-text">Command Center</span>
          </h1>
          
          <p className="hero-subtitle">
            Manage your entire music platform ecosystem with advanced controls, 
            analytics, and administrative tools designed for scale.
          </p>
          
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">2,847</div>
              <div className="stat-label">Active Artists</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">$127K</div>
              <div className="stat-label">Monthly Revenue</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Quick Actions Section
const QuickActions = () => {
  const actions = [
    {
      icon: 'fas fa-users',
      title: 'User Management',
      description: 'Manage artists, producers, and platform users',
      color: 'cyan'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Analytics Dashboard',
      description: 'View platform metrics and performance data',
      color: 'purple'
    },
    {
      icon: 'fas fa-cog',
      title: 'System Settings',
      description: 'Configure platform-wide settings and features',
      color: 'pink'
    },
    {
      icon: 'fas fa-dollar-sign',
      title: 'Financial Overview',
      description: 'Monitor payments, subscriptions, and revenue',
      color: 'green'
    }
  ];

  return (
    <section className="quick-actions-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Quick Actions</h2>
          <p className="section-subtitle">Access key administrative functions</p>
        </div>
        
        <div className="actions-grid">
          {actions.map((action, index) => (
            <div key={index} className={`action-card ${action.color}`}>
              <div className="card-icon">
                <i className={action.icon}></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">{action.title}</h3>
                <p className="card-description">{action.description}</p>
              </div>
              <div className="card-arrow">
                <i className="fas fa-arrow-right"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// System Status Section
const SystemStatus = () => {
  const statusItems = [
    { label: 'API Status', status: 'operational', value: '100%' },
    { label: 'Database', status: 'operational', value: '99.9%' },
    { label: 'CDN', status: 'operational', value: '100%' },
    { label: 'Payment Gateway', status: 'warning', value: '98.2%' }
  ];

  return (
    <section className="system-status-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">System Status</h2>
          <p className="section-subtitle">Real-time platform health monitoring</p>
        </div>
        
        <div className="status-grid">
          {statusItems.map((item, index) => (
            <div key={index} className="status-card">
              <div className="status-header">
                <span className="status-label">{item.label}</span>
                <div className={`status-indicator ${item.status}`}>
                  <div className="status-dot"></div>
                </div>
              </div>
              <div className="status-value">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Recent Activity Section
const RecentActivity = () => {
  const activities = [
    { type: 'user', message: 'New artist registration: DJ Nexus', time: '2 minutes ago' },
    { type: 'payment', message: 'Payment processed: $299 subscription', time: '5 minutes ago' },
    { type: 'system', message: 'Database backup completed successfully', time: '15 minutes ago' },
    { type: 'security', message: 'Security scan completed - no issues found', time: '1 hour ago' }
  ];

  return (
    <section className="recent-activity-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">Recent Activity</h2>
          <p className="section-subtitle">Latest platform events and notifications</p>
        </div>
        
        <div className="activity-list">
          {activities.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className={`activity-icon ${activity.type}`}>
                <i className={`fas fa-${
                  activity.type === 'user' ? 'user-plus' :
                  activity.type === 'payment' ? 'credit-card' :
                  activity.type === 'system' ? 'server' : 'shield-alt'
                }`}></i>
              </div>
              <div className="activity-content">
                <p className="activity-message">{activity.message}</p>
                <span className="activity-time">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Main SuperAdmin Component
const SuperAdmin = () => {
  return (
    <div className="super-admin-page">
      <SuperAdminNavigation />
      <SuperAdminHero />
      <QuickActions />
      <SystemStatus />
      <RecentActivity />
    </div>
  );
};

export default SuperAdmin;
