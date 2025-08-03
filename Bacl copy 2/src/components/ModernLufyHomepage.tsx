import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import Lenis from 'lenis';
import './ImmersiveLufyHomepage.css';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

// Scroll-driven animation variants
const scaleOnScroll = {
  initial: { scale: 0.8, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }
};

const rotateOnScroll = {
  initial: { rotateY: -45, opacity: 0 },
  animate: { rotateY: 0, opacity: 1 },
  transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }
};

// Immersive Navigation Component
const ImmersiveNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [0.9, 0.95]);
  const navBlur = useTransform(scrollY, [0, 100], [10, 20]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      className={`immersive-nav ${isScrolled ? 'scrolled' : ''}`}
      style={{
        opacity: navOpacity,
        backdropFilter: `blur(${navBlur}px)`,
        background: 'rgba(0, 0, 0, 0.1)'
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <motion.div
          className="nav-logo"
          whileHover={{ scale: 1.05, rotateY: 10 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <span className="logo-icon">🎵</span>
          <span className="logo-text">Lufy</span>
        </motion.div>

        <div className="nav-menu">
          <motion.a href="#entrance" className="nav-link" whileHover={{ y: -2 }}>Journey</motion.a>
          <motion.a href="#revelation" className="nav-link" whileHover={{ y: -2 }}>Power</motion.a>
          <motion.a href="#demo" className="nav-link" whileHover={{ y: -2 }}>Experience</motion.a>
          <motion.a href="#community" className="nav-link" whileHover={{ y: -2 }}>Artists</motion.a>
          <motion.a href="#call" className="nav-link" whileHover={{ y: -2 }}>Empire</motion.a>
        </div>

        <motion.button
          className="nav-cta"
          whileHover={{
            scale: 1.05,
            boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)',
            rotateX: 5
          }}
          whileTap={{ scale: 0.95 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          Start Empire
        </motion.button>
      </div>
    </motion.nav>
  );
};

// Scene 1: The Entrance (0-20%)
const EntranceScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const heroRotateX = useTransform(scrollYProgress, [0, 0.2], [0, 5]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15, 0.2], [1, 0.8, 0.6]);

  const particleX = useTransform(mouseX, [-500, 500], [-50, 50]);
  const particleY = useTransform(mouseY, [-500, 500], [-50, 50]);

  const springConfig = { damping: 25, stiffness: 700 };
  const heroSpring = useSpring(heroScale, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="entrance-scene content-box" ref={ref} id="entrance">
      <div className="scene-container">
        {/* Floating Particles */}
        <div className="particle-field">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                x: particleX,
                y: particleY,
                scale: heroSpring,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>

        <motion.div
          className="hero-content"
          style={{
            scale: heroSpring,
            rotateX: heroRotateX,
            opacity: heroOpacity,
            transformStyle: 'preserve-3d'
          }}
        >
          <motion.h1
            className="hero-title-3d"
            initial={{ opacity: 0, z: -100 }}
            animate={{ opacity: 1, z: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.span
              className="title-word"
              whileHover={{ rotateY: 10, scale: 1.05 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Build
            </motion.span>
            <motion.span
              className="title-word"
              whileHover={{ rotateY: 10, scale: 1.05 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Your
            </motion.span>
            <motion.span
              className="title-word music-word"
              whileHover={{ rotateY: 15, scale: 1.1 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Music
            </motion.span>
            <motion.span
              className="title-word empire-word gradient-text-3d"
              whileHover={{ rotateY: 20, scale: 1.15 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              Empire
            </motion.span>
          </motion.h1>

          <motion.p
            className="hero-subtitle-immersive"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Transform from unknown artist to music mogul. Every scroll reveals new power.
          </motion.p>

          <motion.div
            className="hero-cards-preview"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            {['Revenue', 'Fans', 'Streams'].map((metric, i) => (
              <motion.div
                key={metric}
                className="preview-card"
                whileHover={{
                  rotateY: 10,
                  scale: 1.05,
                  boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
                }}
                style={{ transformStyle: 'preserve-3d' }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2 + i * 0.3,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              >
                <div className="card-glow" />
                <span className="card-label">{metric}</span>
                <span className="card-value">↗</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

// Scene 2: The Revelation (20-40%)
const RevelationScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const [countsStarted, setCountsStarted] = useState(false);
  const isInView = useInView(ref, { threshold: 0.3 });

  const cardRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [45, 0, -45]);
  const parallaxY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const scaleProgress = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.8, 1, 1, 0.9]);

  useEffect(() => {
    if (isInView && !countsStarted) {
      setCountsStarted(true);
    }
  }, [isInView, countsStarted]);

  const stats = [
    {
      number: 500,
      suffix: "+",
      label: "Artists Empowered",
      detail: "Building empires daily",
      icon: "👑",
      color: "from-purple-500 to-pink-500"
    },
    {
      number: 50000,
      prefix: "$",
      suffix: "+",
      label: "Monthly Revenue",
      detail: "Generated by creators",
      icon: "💎",
      color: "from-blue-500 to-cyan-500"
    },
    {
      number: 99.9,
      suffix: "%",
      label: "Uptime Power",
      detail: "Unstoppable platform",
      icon: "⚡",
      color: "from-yellow-500 to-orange-500"
    },
    {
      number: 24,
      suffix: "/7",
      label: "Global Reach",
      detail: "Worldwide domination",
      icon: "🌍",
      color: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section className="revelation-scene content-box" ref={ref} id="revelation">
      <motion.div
        className="revelation-container"
        style={{ scale: scaleProgress }}
      >
        <motion.div
          className="revelation-header"
          style={{ y: parallaxY }}
        >
          <motion.h2
            className="scene-title"
            initial={{ opacity: 0, rotateX: -45 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            The <span className="gradient-text-3d">Power</span> Revealed
          </motion.h2>
          <motion.p
            className="scene-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Watch your empire's metrics come alive
          </motion.p>
        </motion.div>

        <motion.div
          className="stats-grid-3d"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card-3d"
              style={{
                rotateY: cardRotateY,
                transformStyle: 'preserve-3d'
              }}
              variants={rotateOnScroll}
              whileHover={{
                rotateY: 15,
                scale: 1.05,
                boxShadow: '0 25px 50px rgba(139, 92, 246, 0.4)'
              }}
              transition={{ duration: 0.3 }}
            >
              <div className={`card-gradient bg-gradient-to-br ${stat.color}`} />
              <div className="card-content">
                <motion.div className="stat-icon-3d">{stat.icon}</motion.div>
                <motion.div
                  className="stat-number-3d"
                  initial={{ scale: 0 }}
                  animate={countsStarted ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  {stat.prefix}
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={countsStarted ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 2, delay: index * 0.2 }}
                  >
                    {countsStarted ? stat.number : 0}
                  </motion.span>
                  {stat.suffix}
                </motion.div>
                <div className="stat-label-3d">{stat.label}</div>
                <div className="stat-detail-3d">{stat.detail}</div>
              </div>
              <div className="card-reflection" />
            </motion.div>
          ))}
        </motion.div>

        {/* Floating Elements */}
        <div className="floating-elements">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="floating-orb"
              style={{ y: parallaxY }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

// Scene 3: The Demo (40-60%)
const DemoScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const [activeFeature, setActiveFeature] = useState(0);
  const cardFlipY = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [180, 0, 0, -180]);
  const revenueGrowth = useTransform(scrollYProgress, [0.2, 0.8], [0, 100]);

  const features = [
    {
      icon: "🎵",
      title: "Music Empire",
      description: "Sell beats, tracks, and exclusive content",
      preview: "Live Studio Interface",
      revenue: "$2,400",
      color: "from-purple-600 to-blue-600"
    },
    {
      icon: "🛍️",
      title: "Merch Kingdom",
      description: "Branded merchandise and vinyl sales",
      preview: "Store Dashboard",
      revenue: "$1,800",
      color: "from-pink-600 to-purple-600"
    },
    {
      icon: "🎫",
      title: "Event Domination",
      description: "Ticket sales and show promotion",
      preview: "Event Manager",
      revenue: "$3,200",
      color: "from-orange-600 to-red-600"
    },
    {
      icon: "📊",
      title: "Analytics Power",
      description: "Real-time insights and fan data",
      preview: "Growth Dashboard",
      revenue: "$5,600",
      color: "from-green-600 to-teal-600"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <section className="demo-scene content-box" ref={ref} id="demo">
      <div className="demo-container">
        <motion.div
          className="demo-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="scene-title">
            Experience the <span className="gradient-text-3d">Platform</span>
          </h2>
          <p className="scene-subtitle">
            Interactive preview of your music empire in action
          </p>
        </motion.div>

        {/* Interactive Lufy Preview */}
        <motion.div
          className="lufy-preview-container"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <motion.div
            className="preview-screen"
            style={{
              rotateY: cardFlipY,
              transformStyle: 'preserve-3d'
            }}
            whileHover={{ scale: 1.02, rotateX: 5 }}
          >
            <div className="screen-glow" />
            <div className="screen-content">
              <div className="preview-header">
                <div className="preview-logo">🎵 {features[activeFeature].title}</div>
                <div className="preview-revenue">
                  <motion.span
                    key={activeFeature}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {features[activeFeature].revenue}/mo
                  </motion.span>
                </div>
              </div>
              <div className="preview-body">
                <motion.div
                  className="feature-showcase"
                  key={activeFeature}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="showcase-icon">{features[activeFeature].icon}</div>
                  <div className="showcase-title">{features[activeFeature].preview}</div>
                  <div className="showcase-description">{features[activeFeature].description}</div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Feature Cards that Flip */}
        <motion.div
          className="feature-cards-grid"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className={`feature-card-3d ${index === activeFeature ? 'active' : ''}`}
              variants={rotateOnScroll}
              style={{
                rotateY: index === activeFeature ? 0 : 15,
                transformStyle: 'preserve-3d'
              }}
              whileHover={{
                rotateY: 0,
                scale: 1.05,
                boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
              }}
              onClick={() => setActiveFeature(index)}
            >
              <div className={`card-gradient bg-gradient-to-br ${feature.color}`} />
              <div className="card-front">
                <div className="feature-icon-3d">{feature.icon}</div>
                <h3 className="feature-title-3d">{feature.title}</h3>
                <p className="feature-description-3d">{feature.description}</p>
              </div>
              <div className="card-back">
                <div className="revenue-visualization">
                  <motion.div
                    className="revenue-bar"
                    style={{
                      height: `${(index + 1) * 25}%`,
                      background: `linear-gradient(to top, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})`
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${(index + 1) * 25}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                  />
                  <span className="revenue-label">{feature.revenue}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Revenue Growth Visualization */}
        <motion.div
          className="revenue-growth-viz"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="viz-title">Your Empire's Growth</h3>
          <motion.div
            className="growth-chart"
            style={{
              width: `${revenueGrowth}%`,
            }}
          />
          <div className="growth-labels">
            <span>Unknown Artist</span>
            <span>Music Mogul</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Scene 4: The Community (60-80%)
const CommunityScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const cascadeY = useTransform(scrollYProgress, [0, 1], [200, -200]);
  const networkOpacity = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  const artists = [
    { name: "Sarah Chen", genre: "Electronic", revenue: "$3.2K", avatar: "🎧", status: "rising" },
    { name: "Marcus Rivera", genre: "Hip-Hop", revenue: "$5.8K", avatar: "🎤", status: "star" },
    { name: "DJ Phoenix", genre: "House", revenue: "$2.1K", avatar: "🔥", status: "growing" },
    { name: "Luna Beats", genre: "Ambient", revenue: "$4.3K", avatar: "🌙", status: "star" },
    { name: "Bass King", genre: "Dubstep", revenue: "$6.1K", avatar: "👑", status: "legend" },
    { name: "Melody Rose", genre: "Pop", revenue: "$3.9K", avatar: "🌹", status: "rising" }
  ];

  const partners = [
    { name: "Spotify", logo: "🎵", connection: "streaming" },
    { name: "Stripe", logo: "💳", connection: "payments" },
    { name: "Shopify", logo: "🛍️", connection: "commerce" },
    { name: "Discord", logo: "💬", connection: "community" }
  ];

  return (
    <section className="community-scene content-box" ref={ref} id="community">
      <div className="community-container">
        <motion.div
          className="community-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="scene-title">
            Join the <span className="gradient-text-3d">Empire</span>
          </h2>
          <p className="scene-subtitle">
            Connect with artists building their music empires worldwide
          </p>
        </motion.div>

        {/* Artist Profiles Cascade */}
        <motion.div
          className="artist-cascade"
          style={{ y: cascadeY }}
        >
          {artists.map((artist, index) => (
            <motion.div
              key={artist.name}
              className={`artist-profile ${artist.status}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                rotateY: 10,
                boxShadow: '0 20px 40px rgba(139, 92, 246, 0.3)'
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="profile-avatar">{artist.avatar}</div>
              <div className="profile-info">
                <h4 className="profile-name">{artist.name}</h4>
                <p className="profile-genre">{artist.genre}</p>
                <div className="profile-revenue">{artist.revenue}/mo</div>
              </div>
              <div className="profile-status">
                <div className={`status-indicator ${artist.status}`} />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Network Connections Visualization */}
        <motion.div
          className="network-visualization"
          style={{ opacity: networkOpacity }}
        >
          <div className="network-center">
            <motion.div
              className="network-hub"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              🎵 Lufy
            </motion.div>
          </div>

          {artists.map((artist, index) => (
            <motion.div
              key={`connection-${index}`}
              className="network-connection"
              style={{
                transform: `rotate(${(360 / artists.length) * index}deg) translateY(-120px)`,
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
              }}
            >
              <div className="connection-node">{artist.avatar}</div>
              <div className="connection-line" />
            </motion.div>
          ))}
        </motion.div>

        {/* Partner Logos Animation */}
        <motion.div
          className="partners-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="partners-title">Powered by Industry Leaders</h3>
          <div className="partners-grid">
            {partners.map((partner, index) => (
              <motion.div
                key={partner.name}
                className="partner-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, rotateY: 10 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="partner-logo">{partner.logo}</div>
                <div className="partner-name">{partner.name}</div>
                <div className="partner-connection">{partner.connection}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Scene 5: The Call (80-100%)
const CallScene = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const ctaScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.2, 1]);
  const lightingIntensity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const convergenceX = useTransform(mouseX, [-500, 500], [-20, 20]);
  const convergenceY = useTransform(mouseY, [-500, 500], [-20, 20]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section className="call-scene content-box" ref={ref} id="call">
      <div className="call-container">
        {/* Dramatic Lighting */}
        <motion.div
          className="dramatic-lighting"
          style={{ opacity: lightingIntensity }}
        >
          <div className="light-beam light-beam-1" />
          <div className="light-beam light-beam-2" />
          <div className="light-beam light-beam-3" />
        </motion.div>

        {/* Converging Elements */}
        <div className="converging-elements">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="converging-particle"
              style={{
                x: convergenceX,
                y: convergenceY,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
        </div>

        <motion.div
          className="call-content"
          style={{
            scale: ctaScale,
            transformStyle: 'preserve-3d'
          }}
        >
          <motion.h2
            className="call-title"
            initial={{ opacity: 0, rotateX: -45 }}
            whileInView={{ opacity: 1, rotateX: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            Your <span className="gradient-text-3d">Empire</span> Awaits
          </motion.h2>

          <motion.p
            className="call-subtitle"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            Join 500+ artists who've transformed their passion into profit.
            <br />
            Your music revolution starts now.
          </motion.p>

          <motion.div
            className="call-actions"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.button
              className="cta-btn-empire primary"
              whileHover={{
                scale: 1.1,
                rotateY: 10,
                boxShadow: '0 30px 60px rgba(139, 92, 246, 0.5)'
              }}
              whileTap={{ scale: 0.95 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="btn-text">Build My Empire</span>
              <span className="btn-glow" />
            </motion.button>

            <motion.button
              className="cta-btn-empire secondary"
              whileHover={{
                scale: 1.05,
                rotateY: -5,
                boxShadow: '0 20px 40px rgba(255, 255, 255, 0.1)'
              }}
              whileTap={{ scale: 0.95 }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <span className="btn-text">Watch Demo</span>
            </motion.button>
          </motion.div>

          <motion.div
            className="call-features"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            viewport={{ once: true }}
          >
            <div className="feature-badge">
              <span className="badge-icon">⚡</span>
              <span className="badge-text">Setup in 5 minutes</span>
            </div>
            <div className="feature-badge">
              <span className="badge-icon">💳</span>
              <span className="badge-text">No credit card required</span>
            </div>
            <div className="feature-badge">
              <span className="badge-icon">🚀</span>
              <span className="badge-text">Launch immediately</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Particle Anticipation Effects */}
        <div className="anticipation-particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="anticipation-particle"
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 4 + i * 0.3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// Main Immersive Homepage Component
const ModernLufyHomepage = ({ onDemoClick }: { onDemoClick?: () => void }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false, // Keep native touch scroll on mobile
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="immersive-lufy-homepage">
      <ImmersiveNavigation />
      <EntranceScene />
      <RevelationScene />
      <DemoScene />
      <CommunityScene />
      <CallScene />
    </div>
  );
};

export default ModernLufyHomepage;
