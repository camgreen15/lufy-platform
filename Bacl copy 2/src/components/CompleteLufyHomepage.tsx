import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation } from 'framer-motion';
import './CompleteLufyHomepage.css';

// Animation variants
const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 30,
    scale: 0.95
  },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: 'easeInOut'
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const scaleOnHover = {
  scale: 1.02,
  transition: { duration: 0.2 }
};

// 1. Navigation Bar Component
const NavigationBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className={`lufy-nav ${isScrolled ? 'scrolled' : ''}`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="nav-content">
        <motion.div 
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="logo-text">LUFY</span>
        </motion.div>
        
        <div className="nav-menu">
          <a href="#features" className="nav-link">Features</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#demo" className="nav-link">Demo</a>
          <a href="#login" className="nav-link">Login</a>
        </div>

        <motion.button 
          className="nav-cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Get Started Free
        </motion.button>
      </div>
    </motion.nav>
  );
};

// 2. Hero Section Component
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const floatingVariants = {
    hidden: { opacity: 0, y: 50, rotate: -5 },
    visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  return (
    <section className="lufy-hero" ref={ref}>
      <motion.div 
        className="content-box hero-box"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h1 
          className="hero-title"
          variants={fadeInUp}
        >
          Build Your Music Empire
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle"
          variants={fadeInUp}
        >
          The all-in-one platform for artists and producers to create branded mini-sites, 
          sell music, manage fans, and grow their business
        </motion.p>
        
        <motion.div 
          className="hero-actions"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.button 
            className="cta-btn primary large"
            variants={fadeInUp}
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0 8px 30px rgba(14, 165, 233, 0.4)' 
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building Free
          </motion.button>
          <motion.button 
            className="cta-btn secondary large"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Watch Demo
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Floating Neon Cards */}
      <motion.div className="floating-card neon-glow" style={{ top: '20%', left: '10%' }} variants={floatingVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
        <h3>Maanrol</h3>
        <p>PO 30</p>
      </motion.div>
      <motion.div className="floating-card neon-glow" style={{ top: '30%', right: '15%' }} variants={floatingVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} transition={{ delay: 0.2 }}>
        <h3>SSL</h3>
      </motion.div>
      <motion.div className="floating-card neon-glow" style={{ bottom: '25%', left: '20%' }} variants={floatingVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} transition={{ delay: 0.4 }}>
        <h3>PC</h3>
      </motion.div>
      <motion.div className="floating-card neon-glow" style={{ bottom: '15%', right: '10%' }} variants={floatingVariants} initial="hidden" animate={isInView ? "visible" : "hidden"} transition={{ delay: 0.6 }}>
        <h3>Ryanrol</h3>
        <p>Social</p>
      </motion.div>
    </section>
  );
};

// 3. Stats Section Component
const StatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  
  const stats = [
    { number: '10,000+', label: 'Artists Building' },
    { number: '$2M+', label: 'Revenue Generated' },
    { number: '50+', label: 'Countries Reached' },
    { number: '99.9%', label: 'Uptime SLA' }
  ];

  return (
    <section className="lufy-stats" ref={ref}>
      <motion.div 
        className="content-box wide"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              className="stat-card"
              variants={fadeInUp}
              whileHover={scaleOnHover}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// 4. Problem/Solution Section Component
const ProblemSolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  
  const problems = [
    'Scattered platforms',
    'High fees',
    'No control',
    'Complex setup'
  ];

  const solutions = [
    'Unified platform',
    'Keep 100% profits',
    'Full ownership',
    '5-min setup'
  ];

  return (
    <section className="lufy-problem-solution" ref={ref}>
      <motion.div 
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="problem-solution-grid">
          <motion.div className="problems-side" variants={fadeInUp}>
            <h3 className="side-title problems-title">Problems</h3>
            <div className="items-list">
              {problems.map((problem, index) => (
                <motion.div 
                  key={index}
                  className="problem-item"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <span className="problem-icon">❌</span>
                  {problem}
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="solutions-side" variants={fadeInUp}>
            <h3 className="side-title solutions-title">Solutions</h3>
            <div className="items-list">
              {solutions.map((solution, index) => (
                <motion.div 
                  key={index}
                  className="solution-item"
                  variants={fadeInUp}
                  whileHover={{ x: 5 }}
                >
                  <span className="solution-icon">✅</span>
                  {solution}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

// 5. Features Section Component
const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  
  const features = [
    { 
      icon: '🎵', 
      title: 'Music Streaming & Sales', 
      description: 'High-quality streaming with instant downloads and licensing options' 
    },
    { 
      icon: '🛍️', 
      title: 'Merchandise Store', 
      description: 'Sell branded merch, vinyl, and physical products with integrated fulfillment' 
    },
    { 
      icon: '📅', 
      title: 'Event Management', 
      description: 'Promote shows, manage ticket sales, and engage with your live audience' 
    },
    { 
      icon: '💬', 
      title: 'Fan Engagement Tools', 
      description: 'Direct messaging, exclusive content, and community building features' 
    },
    { 
      icon: '📊', 
      title: 'Analytics Dashboard', 
      description: 'Deep insights into fan behavior, revenue streams, and growth metrics' 
    },
    { 
      icon: '🎨', 
      title: 'Custom Branding', 
      description: 'Full control over design, colors, and branding to match your style' 
    }
  ];

  return (
    <section className="lufy-features" ref={ref} id="features">
      <motion.div 
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 
          className="section-title"
          variants={fadeInUp}
        >
          Everything You Need to Succeed
        </motion.h2>
        
        <motion.div 
        className="features-grid"
        variants={staggerContainer}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {features.map((feature, index) => (
          <motion.div 
            key={index}
            className="feature-card neon-border"
            variants={fadeInUp}
            whileHover={{ ...scaleOnHover, boxShadow: '0 0 20px var(--neon-cyan)' }}
          >
            <div className="feature-icon neon-glow">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-description">{feature.description}</p>
          </motion.div>
        ))}
      </motion.div>
      </motion.div>
    </section>
  );
};

// 6. Demo Section Component
const DemoSection = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section className="lufy-demo" ref={ref} id="demo">
      <motion.div
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2
          className="section-title"
          variants={fadeInUp}
        >
          See Lufy in Action
        </motion.h2>

        <motion.div
          className="demo-mockup"
          variants={fadeInUp}
        >
          <div className="mockup-frame">
            <div className="mockup-header">
              <div className="mockup-tabs">
                <span className="tab active">Dashboard</span>
                <span className="tab">Music</span>
                <span className="tab">Analytics</span>
                <span className="tab">Store</span>
              </div>
            </div>
            <div className="mockup-content">
              <div className="dashboard-preview">
                <div className="revenue-card">
                  <h4>Revenue</h4>
                  <div className="revenue-amount">$2,847</div>
                </div>
                <div className="streams-card">
                  <h4>Streams</h4>
                  <div className="streams-amount">1,234</div>
                </div>
                <div className="fans-card">
                  <h4>Fans</h4>
                  <div className="fans-amount">567</div>
                </div>
                <div className="waveform-card">
                  <div className="waveform">
                    <div className="wave-bar"></div>
                    <div className="wave-bar"></div>
                    <div className="wave-bar"></div>
                    <div className="wave-bar"></div>
                    <div className="wave-bar"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="demo-actions"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.button
            className="cta-btn primary"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Visit Lufy Site
          </motion.button>
          <motion.button
            className="cta-btn secondary"
            variants={fadeInUp}
            onClick={onDemoClick}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Try the Demo Site
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// 7. Social Proof Section Component
const SocialProofSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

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

  const trustedLogos = ['Spotify', 'SoundCloud', 'Bandcamp', 'DistroKid'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="lufy-social-proof" ref={ref}>
      <motion.div
        className="content-box"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div className="testimonial-container" variants={fadeInUp}>
          <motion.div
            key={currentTestimonial}
            className="testimonial"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <blockquote>"{testimonials[currentTestimonial].quote}"</blockquote>
            <cite>
              <strong>{testimonials[currentTestimonial].author}</strong>
              <span>{testimonials[currentTestimonial].role}</span>
            </cite>
          </motion.div>

          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === currentTestimonial ? 'active' : ''}`}
                onClick={() => setCurrentTestimonial(index)}
              />
            ))}
          </div>
        </motion.div>

        <motion.div className="trusted-by" variants={fadeInUp}>
          <h4>Trusted by</h4>
          <div className="trusted-logos">
            {trustedLogos.map((logo, index) => (
              <span key={index} className="trusted-logo">{logo}</span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// 8. Pricing Section Component
const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      features: ['Basic music streaming', 'lufy.com subdomain', '1GB storage', 'Community support'],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$29/mo',
      features: ['Advanced features', 'Custom domain', '50GB storage', 'Priority support', 'Analytics dashboard', 'E-commerce store'],
      cta: 'Start Pro Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: '$99/mo',
      features: ['White-label solution', 'Unlimited storage', 'Dedicated support', 'Custom integrations', 'Advanced analytics', 'Multi-artist management'],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  return (
    <section className="lufy-pricing" ref={ref} id="pricing">
      <motion.div
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2
          className="section-title"
          variants={fadeInUp}
        >
          Choose Your Plan
        </motion.h2>

        <motion.div
          className="pricing-grid"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              variants={fadeInUp}
              whileHover={scaleOnHover}
            >
              {plan.popular && (
                <motion.div
                  className="popular-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring" }}
                >
                  Most Popular
                </motion.div>
              )}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">{plan.price}</div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <span className="checkmark">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.button
                className={`pricing-cta ${plan.popular ? 'primary' : 'secondary'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// 9. Trust & Security Section Component
const TrustSecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const securityBadges = [
    { icon: '🔒', label: 'SSL Secured' },
    { icon: '💳', label: 'PCI Compliant' },
    { icon: '🛡️', label: 'GDPR Ready' }
  ];

  return (
    <section className="lufy-trust-security" ref={ref}>
      <motion.div
        className="content-box compact"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div className="security-badges" variants={staggerContainer}>
          {securityBadges.map((badge, index) => (
            <motion.div key={index} className="security-badge" variants={fadeInUp}>
              <span className="badge-icon">{badge.icon}</span>
              <span className="badge-label">{badge.label}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.div className="trust-stats" variants={fadeInUp}>
          <p>99.9% Uptime SLA • Your data stays yours • Multi-tenant isolation</p>
        </motion.div>
      </motion.div>
    </section>
  );
};

// 10. Final CTA Section Component
const FinalCTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="lufy-final-cta" ref={ref}>
      <motion.div
        className="content-box"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2
          className="section-title"
          variants={fadeInUp}
        >
          Ready to Build Your Music Empire?
        </motion.h2>

        <motion.p
          className="cta-subtitle"
          variants={fadeInUp}
        >
          Join thousands of artists already growing with Lufy
        </motion.p>

        <motion.div
          className="final-actions"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.button
            className="cta-btn primary large"
            variants={fadeInUp}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 8px 30px rgba(14, 165, 233, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building Free
          </motion.button>
        </motion.div>

        <motion.p
          className="disclaimer"
          variants={fadeInUp}
        >
          No credit card required
        </motion.p>
      </motion.div>
    </section>
  );
};

// 11. Footer Component
const Footer = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const footerLinks = {
    product: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Demo', href: '#demo' },
      { label: 'API', href: '#api' }
    ],
    company: [
      { label: 'About', href: '#about' },
      { label: 'Blog', href: '#blog' },
      { label: 'Careers', href: '#careers' },
      { label: 'Contact', href: '#contact' }
    ],
    legal: [
      { label: 'Privacy Policy', href: '#privacy' },
      { label: 'Terms of Service', href: '#terms' },
      { label: 'Cookie Policy', href: '#cookies' },
      { label: 'GDPR', href: '#gdpr' }
    ]
  };

  const socialLinks = [
    { label: 'Twitter', href: '#twitter', icon: '🐦' },
    { label: 'Instagram', href: '#instagram', icon: '📸' },
    { label: 'YouTube', href: '#youtube', icon: '📺' },
    { label: 'Discord', href: '#discord', icon: '💬' }
  ];

  return (
    <footer className="lufy-footer" ref={ref}>
      <motion.div
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <div className="footer-content">
          <motion.div className="footer-brand" variants={fadeInUp}>
            <div className="footer-logo">
              <span className="logo-text">LUFY</span>
            </div>
            <p className="footer-tagline">
              Empowering artists to build their music empires
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="social-link"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <span>{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div className="footer-links" variants={staggerContainer}>
            <motion.div className="link-group" variants={fadeInUp}>
              <h4>Product</h4>
              <ul>
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="link-group" variants={fadeInUp}>
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div className="link-group" variants={fadeInUp}>
              <h4>Legal</h4>
              <ul>
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          <motion.div className="newsletter-signup" variants={fadeInUp}>
            <h4>Stay Updated</h4>
            <p>Get the latest updates and tips for growing your music business</p>
            <div className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <motion.button
                className="newsletter-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div className="footer-bottom" variants={fadeInUp}>
          <div className="footer-copyright">
            <p>&copy; 2024 Lufy. All rights reserved.</p>
          </div>
          <div className="footer-powered">
            <span>Built with ❤️ for artists worldwide</span>
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
};

// New Integrations Section Component
const IntegrationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const integrations = [
    { name: 'Spotify', icon: '🎶' },
    { name: 'Apple Music', icon: '🍏' },
    { name: 'TikTok', icon: '🎵' },
    { name: 'Instagram', icon: '📸' }
  ];

  return (
    <section className="lufy-integrations" ref={ref}>
      <motion.div 
        className="content-box wide"
        variants={fadeInUp}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.h2 className="section-title" variants={fadeInUp}>
          Seamless Integrations
        </motion.h2>
        <motion.div className="integrations-grid" variants={staggerContainer}>
          {integrations.map((int, index) => (
            <motion.div key={index} className="integration-card neon-glow" variants={fadeInUp} whileHover={scaleOnHover}>
              <span className="int-icon">{int.icon}</span>
              <p>{int.name}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// Main Component
const CompleteLufyHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <div className="lufy-homepage">
      <NavigationBar />
      <HeroSection />
      <StatsSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <IntegrationsSection />
      <DemoSection onDemoClick={onDemoClick} />
      <SocialProofSection />
      <PricingSection />
      <TrustSecuritySection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default CompleteLufyHomepage;
