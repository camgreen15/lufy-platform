import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './SuperDesignerHomepage.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

// Navigation Component
const Navigation = () => {
  const [logoClickCount, setLogoClickCount] = React.useState(0);

  const handleLogoClick = () => {
    setLogoClickCount(prev => prev + 1);
    if (logoClickCount >= 4) {
      // After 5 clicks, navigate to SuperAdmin
      window.location.hash = 'superadmin';
    }
  };

  return (
    <motion.header
      className="lufy-nav"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <motion.div
          className="nav-logo"
          whileHover={{ scale: 1.05 }}
          onClick={handleLogoClick}
          style={{ cursor: 'pointer' }}
        >
          <span className="logo-text">Lufy</span>
        </motion.div>

        <div className="nav-menu">
          <motion.span className="nav-link" whileHover={{ color: '#00ffff' }}>Features</motion.span>
          <motion.span className="nav-link" whileHover={{ color: '#00ffff' }}>Pricing</motion.span>
          <motion.span
            className="nav-link"
            whileHover={{ color: '#00ffff' }}
            onClick={() => window.location.hash = 'superadmin'}
            style={{ cursor: 'pointer' }}
          >
            Admin
          </motion.span>
        </div>

        <motion.button
          className="nav-cta"
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)'
          }}
          whileTap={{ scale: 0.95 }}
        >
          Start Free Trial
        </motion.button>
      </div>
    </motion.header>
  );
};

// Hero Section Component
const HeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="hero-section" ref={ref}>
      <div className="content-box">
        <div className="hero-container">
          <div className="hero-content">
            <motion.h1
              className="hero-title"
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              Your Music <span className="neon-text">Empire</span> Starts Here
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              variants={fadeInUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.2 }}
            >
              The all-in-one platform where artists and producers build their branded digital presence,
              sell music & merch, and connect with fans—all under one roof
            </motion.p>

            <motion.div
              className="hero-actions"
              variants={staggerContainer}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
            >
              <motion.button
                className="cta-btn primary"
                variants={fadeInUp}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Free Site
              </motion.button>

              <motion.button
                className="cta-btn secondary"
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                See How It Works
              </motion.button>
            </motion.div>
          </div>

          <div className="hero-visual">
            <motion.div
              className="hero-image"
              variants={scaleIn}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: 0.4 }}
            >
              <img
                src="https://storage.googleapis.com/uxpilot-auth.appspot.com/4bf98f6c1e-c6fdf3848ed23fbf1d71.png"
                alt="futuristic dark music platform interface showing artist mini-site on mobile and desktop with neon cyan accents"
                className="hero-mockup"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Social Proof Section
const SocialProofSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="social-proof-section" ref={ref}>
      <div className="content-box">
        <motion.div
          className="social-proof-container"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Trusted by 10,000+ Artists & Producers Worldwide</h2>

          <div className="avatars-grid">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`https://storage.googleapis.com/uxpilot-auth.appspot.com/avatars/avatar-${i}.jpg`}
                className="avatar-img"
                alt={`Artist ${i}`}
              />
            ))}
          </div>

          <motion.div
            className="stats-grid"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div className="stat-card" variants={fadeInUp}>
              <div className="stat-number">500K+</div>
              <div className="stat-label">Tracks Uploaded</div>
            </motion.div>
            <motion.div className="stat-card" variants={fadeInUp}>
              <div className="stat-number">2M+</div>
              <div className="stat-label">Fan Connections</div>
            </motion.div>
            <motion.div className="stat-card" variants={fadeInUp}>
              <div className="stat-number">$5M+</div>
              <div className="stat-label">Creator Revenue</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Problem Solution Section
const ProblemSolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const solutions = [
    {
      icon: 'fas fa-globe',
      title: 'Your Branded Mini-Site',
      description: 'Custom domain, themes, and complete branding control'
    },
    {
      icon: 'fas fa-shopping-cart',
      title: 'Sell Everything',
      description: 'Music, beats, merch, and event tickets in one place'
    },
    {
      icon: 'fas fa-users',
      title: 'Engage Fans',
      description: 'Streaming, comments, and exclusive content sharing'
    }
  ];

  return (
    <section className="problem-solution-section" ref={ref}>
      <div className="content-box">
        <motion.div
          className="section-header"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Stop juggling 10 different tools to run your music business</h2>
        </motion.div>

        <motion.div
          className="solutions-grid"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              className="solution-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <i className={`${solution.icon} solution-icon`}></i>
              <h3 className="solution-title">{solution.title}</h3>
              <p className="solution-description">{solution.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Features Section Component
const FeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: 'fas fa-link',
      title: 'Custom Mini-Sites',
      description: 'artistname.lufy.com'
    },
    {
      icon: 'fas fa-music',
      title: 'Music & Beat Streaming',
      description: 'High-quality audio streaming'
    },
    {
      icon: 'fas fa-store',
      title: 'E-Commerce Store',
      description: 'Built-in payment processing'
    },
    {
      icon: 'fas fa-calendar',
      title: 'Event Management',
      description: 'Concerts and virtual events'
    },
    {
      icon: 'fas fa-heart',
      title: 'Fan Engagement Tools',
      description: 'Connect with your audience'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Real-Time Analytics',
      description: 'Track your performance'
    }
  ];

  return (
    <section className="features-section" ref={ref} id="features">
      <div className="content-box">
        <motion.div
          className="section-header"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Everything You Need in One Platform</h2>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              variants={fadeInUp}
              whileHover={{ scale: 1.02 }}
            >
              <i className={`${feature.icon} feature-icon`}></i>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// User Types Section
const UserTypesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="user-types-section" ref={ref}>
      <div className="content-box">
        <motion.div
          className="user-types-grid"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="user-type-card" variants={fadeInUp}>
            <i className="fas fa-microphone user-type-icon"></i>
            <h3 className="user-type-title">For Artists</h3>
            <p className="user-type-description">Showcase music, sell merch, manage events</p>
            <motion.button
              className="user-type-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start as Artist
            </motion.button>
          </motion.div>

          <motion.div className="user-type-card" variants={fadeInUp}>
            <i className="fas fa-sliders-h user-type-icon"></i>
            <h3 className="user-type-title">For Producers</h3>
            <p className="user-type-description">Sell beats, manage licenses, track revenue</p>
            <motion.button
              className="user-type-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start as Producer
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Trust & Security Section
const TrustSecuritySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const trustItems = [
    { icon: 'fab fa-stripe', text: 'Stripe Payments' },
    { icon: 'fas fa-shield-alt', text: 'SSL Encryption' },
    { icon: 'fas fa-mobile-alt', text: 'PWA Optimized' },
    { icon: 'fas fa-lock', text: 'Data Protection' }
  ];

  return (
    <section className="trust-security-section" ref={ref}>
      <div className="content-box">
        <motion.div
          className="trust-container"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Built for Scale & Security</h2>
          <div className="trust-badges">
            {trustItems.map((item, index) => (
              <div key={index} className="trust-badge">
                <i className={`${item.icon} trust-icon`}></i>
                <span className="trust-text">{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Pricing Section
const PricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="pricing-section" ref={ref} id="pricing">
      <div className="content-box">
        <motion.div
          className="pricing-container"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Start Free, Scale as You Grow</h2>
          <p className="pricing-subtitle">No setup fees • Cancel anytime • 14-day free trial</p>

          <div className="pricing-card">
            <div className="pricing-price">FREE</div>
            <div className="pricing-period">to start</div>
            <ul className="pricing-features">
              <li><i className="fas fa-check"></i>Custom mini-site</li>
              <li><i className="fas fa-check"></i>Music streaming</li>
              <li><i className="fas fa-check"></i>Basic analytics</li>
              <li><i className="fas fa-check"></i>Fan engagement tools</li>
            </ul>
            <motion.button
              className="pricing-btn"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Free Trial
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Final CTA Section
const FinalCTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="final-cta-section" ref={ref}>
      <div className="content-box">
        <motion.div
          className="final-cta-container"
          variants={fadeInUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <h2 className="section-title">Join the Future of Music Business</h2>
          <p className="final-cta-subtitle">Get your branded mini-site in under 5 minutes</p>

          <div className="final-cta-card">
            <motion.button
              className="final-cta-btn"
              whileHover={{
                scale: 1.05,
                boxShadow: '0 0 20px rgba(0, 255, 255, 0.3)'
              }}
              whileTap={{ scale: 0.95 }}
            >
              Create Your Site Now
            </motion.button>
            <p className="final-cta-note">No credit card required • Setup in minutes</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="lufy-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">Lufy</div>
          <p className="footer-text">Empowering music creators worldwide</p>
        </div>
      </div>
    </footer>
  );
};

// Main SuperDesigner Homepage Component
const SuperDesignerHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <div className="superdesigner-homepage">
      <Navigation />
      <HeroSection />
      <SocialProofSection />
      <ProblemSolutionSection />
      <FeaturesSection />
      <UserTypesSection />
      <TrustSecuritySection />
      <PricingSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default SuperDesignerHomepage;
