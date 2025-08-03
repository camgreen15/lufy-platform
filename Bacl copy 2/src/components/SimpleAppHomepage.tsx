import React, { useState, useEffect } from 'react';
import './AppLikeHomepage.css';

// Simple Navigation Component
const SimpleNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`app-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-content">
        <div className="nav-logo">
          <span className="logo-text">LUFY</span>
        </div>
        <div className="nav-actions">
          <button className="nav-btn secondary">Login</button>
          <button className="nav-btn primary">Start Building</button>
        </div>
      </div>
    </nav>
  );
};

// Simple Hero Section
const SimpleHeroSection = () => {
  return (
    <section className="app-hero">
      <div className="content-box hero-box">
        <h1 className="hero-title">
          Build Your Music Empire.<br />
          Own Your Fans.<br />
          <span className="gradient-text">Scale Your Sound.</span>
        </h1>
        
        <p className="hero-subtitle">
          The all-in-one platform where artists and producers create branded mini-sites 
          for music, beats, merch, events, and fan engagement
        </p>
        
        <div className="hero-actions">
          <button className="cta-btn primary large">
            Start Building Your Empire
          </button>
          <button className="cta-btn secondary large">
            See How It Works
          </button>
        </div>
      </div>
    </section>
  );
};

// Simple Stats Section
const SimpleStatsSection = () => {
  const stats = [
    { number: '10,000+', label: 'Artists' },
    { number: '$2M+', label: 'Revenue' },
    { number: '500K+', label: 'Fans Connected' }
  ];

  return (
    <section className="app-stats">
      <div className="content-box wide">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple Problem/Solution Section
const SimpleProblemSolutionSection = () => {
  const solutions = [
    {
      icon: '🎯',
      title: 'Your Brand, Your Rules',
      description: 'Custom sites with your branding'
    },
    {
      icon: '💰',
      title: 'Keep More Revenue',
      description: 'Direct sales, no middleman fees'
    },
    {
      icon: '🚀',
      title: 'All-in-One Platform',
      description: 'Music, beats, merch, events, analytics'
    }
  ];

  return (
    <section className="app-problem-solution">
      <div className="content-box">
        <h2 className="section-title">
          Stop juggling 10 different platforms. Stop losing fans to algorithms. Stop giving away your profits.
        </h2>
        
        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <div key={index} className="solution-card">
              <div className="solution-icon">{solution.icon}</div>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple Features Section
const SimpleFeaturesSection = () => {
  const features = [
    { icon: '🎵', title: 'Music & Beat Stream', description: 'High-quality streaming with instant previews' },
    { icon: '🛍️', title: 'E-Commerce Store', description: 'Sell beats, merch, and digital products' },
    { icon: '📅', title: 'Event Management', description: 'Promote shows and manage ticket sales' },
    { icon: '📊', title: 'Analytics Dashboard', description: 'Deep insights into fan behavior' },
    { icon: '💳', title: 'Instant Payouts', description: 'Get paid immediately, no waiting' },
    { icon: '📱', title: 'PWA Experience', description: 'App-like experience on any device' }
  ];

  return (
    <section className="app-features">
      <div className="content-box wide">
        <h2 className="section-title">
          Everything You Need to Succeed
        </h2>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple Demo Section
const SimpleDemoSection = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <section className="app-demo">
      <div className="content-box">
        <h2 className="section-title">
          See Lufy in Action
        </h2>
        
        <div className="demo-preview">
          <div className="demo-transformation">
            <div className="before-after">
              <div className="before">
                <h4>BEFORE: Scattered</h4>
                <div className="scattered-platforms">
                  <div className="platform-icon">Spotify</div>
                  <div className="platform-icon">Instagram</div>
                  <div className="platform-icon">Bandcamp</div>
                  <div className="platform-icon">PayPal</div>
                </div>
              </div>
              <div className="arrow">→</div>
              <div className="after">
                <h4>AFTER: Unified Empire</h4>
                <div className="unified-platform">
                  <div className="lufy-mockup">Your Lufy Site</div>
                </div>
              </div>
            </div>
          </div>
          <button className="demo-cta" onClick={onDemoClick}>
            Try the Demo Site
          </button>
        </div>
      </div>
    </section>
  );
};

// Simple Pricing Section
const SimplePricingSection = () => {
  const plans = [
    {
      name: 'STARTER',
      price: '$29/mo',
      features: ['Basic features', 'lufy.com subdomain', '5GB storage', 'Email support'],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'PRO',
      price: '$79/mo',
      features: ['Advanced features', 'Custom domain', '50GB storage', 'Priority support', 'Analytics'],
      cta: 'Get Started',
      popular: true
    },
    {
      name: 'ENTERPRISE',
      price: 'Custom',
      features: ['White-label', 'Unlimited everything', 'Dedicated support', 'Custom integrations'],
      cta: 'Contact Us',
      popular: false
    }
  ];

  return (
    <section className="app-pricing">
      <div className="content-box wide">
        <h2 className="section-title">
          Choose Your Plan
        </h2>
        
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && (
                <div className="popular-badge">
                  Most Popular
                </div>
              )}
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
              <button className={`pricing-cta ${plan.popular ? 'primary' : 'secondary'}`}>
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Simple Final CTA Section
const SimpleFinalCTASection = () => {
  return (
    <section className="app-final-cta">
      <div className="content-box">
        <h2 className="section-title">
          Ready to Build Your Music Empire?
        </h2>
        
        <p className="cta-subtitle">
          Join 10,000+ artists already building empires
        </p>
        
        <p className="guarantee">
          30-day money-back guarantee
        </p>
        
        <div className="final-actions">
          <button className="cta-btn primary large">
            Get Started Now
          </button>
          <button className="cta-btn secondary large">
            Book a Demo
          </button>
        </div>
      </div>
    </section>
  );
};

// Simple Powered by Badge
const SimplePoweredByBadge = () => {
  return (
    <div className="lufy-powered-by">
      Powered by LUFY
    </div>
  );
};

// Main Simple App Homepage Component
const SimpleAppHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <div className="app-homepage">
      <SimpleNavigation />
      <SimpleHeroSection />
      <SimpleStatsSection />
      <SimpleProblemSolutionSection />
      <SimpleFeaturesSection />
      <SimpleDemoSection onDemoClick={onDemoClick} />
      <SimplePricingSection />
      <SimpleFinalCTASection />
      <SimplePoweredByBadge />
    </div>
  );
};

export default SimpleAppHomepage;
