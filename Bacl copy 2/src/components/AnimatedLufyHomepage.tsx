import React, { useState, useEffect } from 'react';
import { 
  useScrollAnimation, 
  useStaggeredAnimation, 
  useCounterAnimation,
  useTypingAnimation,
  useReducedMotion 
} from '../hooks/useScrollAnimation';
import './LufyHomepage.css';

// Animated Navigation Component
const AnimatedNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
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

// Animated Hero Section
const AnimatedHeroSection = () => {
  const { ref: heroRef, isVisible } = useScrollAnimation({ threshold: 0.3 });
  const { displayText: typedTitle } = useTypingAnimation(
    "Build Your Music Empire. Own Your Fans. Scale Your Sound.",
    30,
    true
  );
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-container">
        <div className={`hero-content ${isVisible && !prefersReducedMotion ? 'fade-in-up visible' : ''}`}>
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

// Animated Social Proof Section
const AnimatedSocialProofSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation();
  const { ref: statsRef, count: artistCount } = useCounterAnimation(10000, 2000);
  const { ref: revenueRef, count: revenueCount } = useCounterAnimation(2, 2000);
  const { ref: fansRef, count: fansCount } = useCounterAnimation(500, 2000);
  const prefersReducedMotion = useReducedMotion();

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
    if (!prefersReducedMotion) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [prefersReducedMotion]);

  return (
    <section className="social-proof-section" ref={sectionRef}>
      <div className="container">
        <div className={`stats-grid ${isVisible && !prefersReducedMotion ? 'fade-in-up visible' : ''}`}>
          <div className="stat-item" ref={statsRef}>
            <div className="stat-number">{artistCount.toLocaleString()}+</div>
            <div className="stat-label">Artists</div>
          </div>
          <div className="stat-item" ref={revenueRef}>
            <div className="stat-number">${revenueCount}M+</div>
            <div className="stat-label">Revenue</div>
          </div>
          <div className="stat-item" ref={fansRef}>
            <div className="stat-number">{fansCount}K+</div>
            <div className="stat-label">Fans Connected</div>
          </div>
        </div>

        <div className={`testimonial-carousel ${isVisible && !prefersReducedMotion ? 'fade-in visible' : ''}`}>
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

        <div className={`trusted-by ${isVisible && !prefersReducedMotion ? 'fade-in-up visible' : ''}`}>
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

// Animated Problem/Solution Section
const AnimatedProblemSolutionSection = () => {
  const { ref: sectionRef, visibleItems } = useStaggeredAnimation(3, 200);
  const prefersReducedMotion = useReducedMotion();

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
    <section className="problem-solution-section" ref={sectionRef}>
      <div className="container">
        <div className="problem-statement">
          <h2>Stop juggling 10 different platforms. Stop losing fans to algorithms. Stop giving away your profits.</h2>
        </div>
        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <div 
              key={index} 
              className={`solution-card ${
                (visibleItems.has(index) && !prefersReducedMotion) ? 'fade-in-up visible' : ''
              }`}
              style={!prefersReducedMotion ? { 
                transitionDelay: `${index * 200}ms` 
              } : {}}
            >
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

// Animated Features Section
const AnimatedFeaturesSection = () => {
  const { ref: sectionRef, visibleItems } = useStaggeredAnimation(8, 100);
  const prefersReducedMotion = useReducedMotion();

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
    <section className="features-section" ref={sectionRef}>
      <div className="container">
        <h2>Everything You Need to Succeed</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card ${
                (visibleItems.has(index) && !prefersReducedMotion) ? 'fade-in-up visible' : ''
              }`}
              style={!prefersReducedMotion ? { 
                transitionDelay: `${index * 100}ms` 
              } : {}}
            >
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

// Main Animated Homepage Component
const AnimatedLufyHomepage = () => {
  return (
    <div className="lufy-homepage">
      <AnimatedNavigation />
      <AnimatedHeroSection />
      <AnimatedSocialProofSection />
      <AnimatedProblemSolutionSection />
      <AnimatedFeaturesSection />
      {/* Additional sections would be added here with animations */}
    </div>
  );
};

export default AnimatedLufyHomepage;
