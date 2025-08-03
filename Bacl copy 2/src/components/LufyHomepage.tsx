import React, { useState, useEffect } from 'react';
import './LufyHomepage.css';

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`lufy-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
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

// Hero Section Component
const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="content-box">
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
            <button className="cta-btn primary">Start Building Your Empire</button>
            <button className="cta-btn secondary">See How It Works</button>
          </div>
        </div>
        <div className="scroll-indicator">
          <div className="scroll-arrow"></div>
        </div>
      </div>
    </section>
  );
};

// Social Proof Section
const SocialProofSection = () => {
  const stats = [
    { number: '10,000+', label: 'Artists' },
    { number: '$2M+', label: 'Revenue' },
    { number: '500K+', label: 'Fans Connected' }
  ];

  const testimonials = [
    {
      quote: "Lufy transformed my music business. I went from scattered platforms to a unified empire.",
      author: "DJ Phoenix",
      role: "Electronic Producer"
    },
    {
      quote: "Finally, a platform that lets me keep 100% of my profits while building my brand.",
      author: "Sarah Chen",
      role: "Indie Artist"
    },
    {
      quote: "The analytics alone are worth it. I understand my fans like never before.",
      author: "Marcus Rivera",
      role: "Hip-Hop Producer"
    }
  ];

  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="social-proof-section">
      <div className="content-box wide">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-item">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="testimonial-carousel">
          <div className="testimonial-content">
            <blockquote>"{testimonials[currentTestimonial].quote}"</blockquote>
            <cite>
              <strong>{testimonials[currentTestimonial].author}</strong>
              <span>{testimonials[currentTestimonial].role}</span>
            </cite>
          </div>
          <div className="carousel-indicators">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </div>

        <div className="trusted-by">
          <p>Trusted by</p>
          <div className="logo-wall">
            <div className="logo-placeholder">Spotify</div>
            <div className="logo-placeholder">SoundCloud</div>
            <div className="logo-placeholder">Bandcamp</div>
            <div className="logo-placeholder">DistroKid</div>
            <div className="logo-placeholder">ASCAP</div>
            <div className="logo-placeholder">BMI</div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Problem/Solution Section
const ProblemSolutionSection = () => {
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
    <section className="problem-solution-section">
      <div className="content-box">
        <div className="problem-statement">
          <h2>Stop juggling 10 different platforms. Stop losing fans to algorithms. Stop giving away your profits.</h2>
        </div>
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

// Features Showcase Section
const FeaturesSection = () => {
  const features = [
    { icon: '🎵', title: 'Music & Beat Stream', description: 'High-quality streaming with instant previews' },
    { icon: '🛍️', title: 'E-Commerce Store', description: 'Sell beats, merch, and digital products' },
    { icon: '📅', title: 'Event Management', description: 'Promote shows and manage ticket sales' },
    { icon: '📊', title: 'Analytics Dashboard', description: 'Deep insights into fan behavior' },
    { icon: '💳', title: 'Instant Payouts', description: 'Get paid immediately, no waiting' },
    { icon: '📱', title: 'PWA Experience', description: 'App-like experience on any device' },
    { icon: '🎨', title: 'Full Customization', description: 'Make it uniquely yours' },
    { icon: '👥', title: 'Fan Engagement', description: 'Build lasting relationships' }
  ];

  return (
    <section className="features-section">
      <div className="content-box wide">
        <h2>Everything You Need to Succeed</h2>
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

// Demo Section Component
const DemoSection = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <section className="demo-section">
      <div className="content-box">
        <h2>See Lufy in Action</h2>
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

// Pricing Section Component
const PricingSection = () => {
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
    <section className="pricing-section">
      <div className="content-box wide">
        <h2>Choose Your Plan</h2>
        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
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

// Trust & Security Section
const TrustSection = () => {
  return (
    <section className="trust-section">
      <div className="content-box compact">
        <div className="trust-badges">
          <div className="badge">🔒 SSL</div>
          <div className="badge">💳 PCI Compliance</div>
          <div className="badge">🛡️ GDPR Compliant</div>
        </div>
        <div className="trust-content">
          <p>99.9% Uptime SLA • Your data stays yours</p>
          <p>Multi-tenant isolation</p>
        </div>
      </div>
    </section>
  );
};

// Final CTA Section
const FinalCTASection = () => {
  return (
    <section className="final-cta-section">
      <div className="content-box">
        <h2>Ready to Build Your Music Empire?</h2>
        <p>Join 10,000+ artists already building empires</p>
        <p className="guarantee">30-day money-back guarantee</p>
        <div className="final-actions">
          <button className="cta-btn primary large">Get Started Now</button>
          <button className="cta-btn secondary large">Book a Demo</button>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="lufy-footer">
      <div className="content-box wide">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Product</h4>
            <ul>
              <li><a href="#">Features</a></li>
              <li><a href="#">Pricing</a></li>
              <li><a href="#">Demo</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Status</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
              <li><a href="#">Security</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="#">Twitter</a>
              <a href="#">Instagram</a>
              <a href="#">Discord</a>
            </div>
            <div className="newsletter">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Lufy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

// Main Homepage Component
const LufyHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <div className="lufy-homepage">
      <Navigation />
      <HeroSection />
      <SocialProofSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <DemoSection onDemoClick={onDemoClick} />
      <PricingSection />
      <TrustSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default LufyHomepage;
