import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import './AppLikeHomepage.css';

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
      ease: [0.25, 0.46, 0.45, 0.94]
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

// Animated Navigation Component
const AnimatedNavigation = () => {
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
      className={`app-nav ${isScrolled ? 'scrolled' : ''}`}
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
        
        <div className="nav-actions">
          <motion.button 
            className="nav-btn secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Login
          </motion.button>
          <motion.button 
            className="nav-btn primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

// Animated Hero Section
const AnimatedHeroSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section className="app-hero" ref={ref}>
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
          Build Your Music Empire.<br />
          Own Your Fans.<br />
          <span className="gradient-text">Scale Your Sound.</span>
        </motion.h1>
        
        <motion.p 
          className="hero-subtitle"
          variants={fadeInUp}
        >
          The all-in-one platform where artists and producers create branded mini-sites 
          for music, beats, merch, events, and fan engagement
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
              boxShadow: '0 8px 30px rgba(0, 212, 255, 0.4)' 
            }}
            whileTap={{ scale: 0.95 }}
          >
            Start Building Your Empire
          </motion.button>
          <motion.button 
            className="cta-btn secondary large"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See How It Works
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Animated Stats Section
const AnimatedStatsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  
  const stats = [
    { number: '10,000+', label: 'Artists' },
    { number: '$2M+', label: 'Revenue' },
    { number: '500K+', label: 'Fans Connected' }
  ];

  return (
    <section className="app-stats" ref={ref}>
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
              className="stat-item"
              variants={fadeInUp}
              whileHover={{ 
                y: -4,
                boxShadow: '0 8px 25px rgba(0, 212, 255, 0.2)' 
              }}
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

// Animated Problem/Solution Section
const AnimatedProblemSolutionSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.2 });
  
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
    <section className="app-problem-solution" ref={ref}>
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
          Stop juggling 10 different platforms. Stop losing fans to algorithms. Stop giving away your profits.
        </motion.h2>
        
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
              whileHover={{ 
                y: -4,
                boxShadow: '0 8px 25px rgba(0, 212, 255, 0.2)' 
              }}
            >
              <div className="solution-icon">{solution.icon}</div>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// Animated Features Section
const AnimatedFeaturesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });
  
  const features = [
    { icon: '🎵', title: 'Music & Beat Stream', description: 'High-quality streaming with instant previews' },
    { icon: '🛍️', title: 'E-Commerce Store', description: 'Sell beats, merch, and digital products' },
    { icon: '📅', title: 'Event Management', description: 'Promote shows and manage ticket sales' },
    { icon: '📊', title: 'Analytics Dashboard', description: 'Deep insights into fan behavior' },
    { icon: '💳', title: 'Instant Payouts', description: 'Get paid immediately, no waiting' },
    { icon: '📱', title: 'PWA Experience', description: 'App-like experience on any device' }
  ];

  return (
    <section className="app-features" ref={ref}>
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
              className="feature-card"
              variants={fadeInUp}
              whileHover={{ 
                y: -4,
                boxShadow: '0 8px 25px rgba(139, 92, 246, 0.2)' 
              }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

// Powered by Badge
const AnimatedPoweredByBadge = () => {
  return (
    <motion.div 
      className="lufy-powered-by"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      Powered by LUFY
    </motion.div>
  );
};

// Animated Demo Section
const AnimatedDemoSection = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section className="app-demo" ref={ref}>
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
          See Lufy in Action
        </motion.h2>

        <motion.div
          className="demo-preview"
          variants={fadeInUp}
        >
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
          <motion.button
            className="demo-cta"
            onClick={onDemoClick}
            whileHover={{
              scale: 1.05,
              boxShadow: '0 8px 30px rgba(139, 92, 246, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Try the Demo Site
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Animated Pricing Section
const AnimatedPricingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.1 });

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
    <section className="app-pricing" ref={ref}>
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
              whileHover={{
                y: -4,
                boxShadow: '0 12px 30px rgba(0, 212, 255, 0.3)'
              }}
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
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              <ul className="features-list">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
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

// Animated Final CTA Section
const AnimatedFinalCTASection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  return (
    <section className="app-final-cta" ref={ref}>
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
          Join 10,000+ artists already building empires
        </motion.p>

        <motion.p
          className="guarantee"
          variants={fadeInUp}
        >
          30-day money-back guarantee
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
              boxShadow: '0 8px 30px rgba(0, 212, 255, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started Now
          </motion.button>
          <motion.button
            className="cta-btn secondary large"
            variants={fadeInUp}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book a Demo
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Main Animated App Homepage Component
const AnimatedAppHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  return (
    <div className="app-homepage">
      <AnimatedNavigation />
      <AnimatedHeroSection />
      <AnimatedStatsSection />
      <AnimatedProblemSolutionSection />
      <AnimatedFeaturesSection />
      <AnimatedDemoSection onDemoClick={onDemoClick} />
      <AnimatedPricingSection />
      <AnimatedFinalCTASection />
      <AnimatedPoweredByBadge />
    </div>
  );
};

export default AnimatedAppHomepage;
