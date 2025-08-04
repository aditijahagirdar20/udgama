import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Users, 
  Clock, 
  MapPin, 
  Zap, 
  Brain, 
  DollarSign,
  ArrowRight,
  Star,
  Award,
  Building,
  GraduationCap,
  Briefcase,
  Code,
  Database,
  Shield,
  TrendingUp,
  Globe,
  Cpu,
  Network,
  Smartphone,
  Cloud,
  Lock,
  Target
} from 'lucide-react';

import './Home.css';

const Home = () => {
  const prizes = [
    {
      position: '1st',
      amount: '₹75,000',
      icon: <Trophy className="prize-icon" />,
      color: '#FFD700'
    },
    {
      position: '2nd',
      amount: '₹50,000',
      icon: <Award className="prize-icon" />,
      color: '#C0C0C0'
    },
    {
      position: '3rd',
      amount: '₹25,000',
      icon: <Star className="prize-icon" />,
      color: '#CD7F32'
    }
  ];

  const benefits = [
    {
      icon: <GraduationCap className="feature-icon" />,
      title: 'For Students',
      description: 'Turn classroom projects into real, usable products. Build teamwork, presentation, and product development skills. Add strong value to your resume and portfolio.',
      items: [
        'Opens doors to internship and mentorship opportunities',
        'Builds teamwork and presentation skills',
        'Adds strong value to resume and portfolio',
        'Real-world problem-solving experience'
      ]
    },
    {
      icon: <Building className="feature-icon" />,
      title: 'For University',
      description: 'Shows JSS STU\'s focus on real-world learning and innovation. Supports NAAC and NBA goals by encouraging teamwork, practical problem-solving, and industry collaboration.',
      items: [
        'Demonstrates commitment to innovation',
        'Supports NAAC and NBA accreditation goals',
        'Promotes experiential learning environment',
        'Boosts academic reputation'
      ]
    },
    {
      icon: <Briefcase className="feature-icon" />,
      title: 'For Industries',
      description: 'Discover fresh ideas and tech-driven solutions from young talent. Collaborate with academia for mutually beneficial innovation and identify potential future hires.',
      items: [
        'Discover fresh ideas from young talent',
        'Collaborate with academia for innovation',
        'Increase visibility among students',
        'Identify potential interns or future hires'
      ]
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text"
          >
            <h1 className="hero-title">
              Welcome to <span className="gradient-text">UDGAMA</span>
            </h1>
            <h2 className="hero-subtitle">Leveraging AI in Financial Technology</h2>
            <p className="hero-description">
              The inaugural edition of UDGAMA, a first-of-its-kind student-led hackathon hosted by the Department of ISExCSBS of SJCE. 
              Join us in fostering innovation and solving real-world challenges in Financial Technology using Artificial Intelligence.
            </p>
            <div className="hero-buttons">
              <Link to="/registration" className="btn-primary">
                Register Now
                <ArrowRight size={20} />
              </Link>
              <Link to="/problem-statement" className="btn-secondary">
                View Problems
              </Link>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-visual"
          >
            <div className="floating-elements">
              <div className="floating-icon brain-icon">
                <Brain size={40} />
              </div>
              <div className="floating-icon dollar-icon">
                <DollarSign size={40} />
              </div>
              <div className="floating-icon zap-icon">
                <Zap size={40} />
              </div>
              <div className="floating-icon code-icon">
                <Code size={35} />
              </div>
              <div className="floating-icon database-icon">
                <Database size={35} />
              </div>
              <div className="floating-icon shield-icon">
                <Shield size={35} />
              </div>
              <div className="floating-icon trending-icon">
                <TrendingUp size={35} />
              </div>
              <div className="floating-icon globe-icon">
                <Globe size={35} />
              </div>
              <div className="floating-icon cpu-icon">
                <Cpu size={35} />
              </div>
              <div className="floating-icon network-icon">
                <Network size={35} />
              </div>
              <div className="floating-icon smartphone-icon">
                <Smartphone size={35} />
              </div>
              <div className="floating-icon cloud-icon">
                <Cloud size={35} />
              </div>
              <div className="floating-icon lock-icon">
                <Lock size={35} />
              </div>
              <div className="floating-icon target-icon">
                <Target size={35} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">About UDGAMA</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                UDGAMA is a first-of-its-kind student-led hackathon hosted by the Department of ISExCSBS of SJCE. 
                We are from SJCE - JSSSTU, being a pioneer of technical education in the cultural city, Mysuru since 1963.
              </p>
              <p>
                The inaugural edition focuses on AI-Fintech, fostering innovation and solving real-world challenges in 
                Financial Technology using Artificial Intelligence. The ISE department brings expertise in Artificial Intelligence, 
                while CSBS focuses on FinTech-related subjects, combining strengths to merge AI-driven innovation with 
                business-oriented financial solutions.
              </p>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <Clock className="stat-icon" />
                <h3>Sept 15-16</h3>
                <p>2025</p>
              </div>
              <div className="stat-card">
                <Users className="stat-icon" />
                <h3>3-4</h3>
                <p>Team members</p>
              </div>
              <div className="stat-card">
                <Trophy className="stat-icon" />
                <h3>₹1,50,000+</h3>
                <p>Prize pool</p>
              </div>
              <div className="stat-card">
                <MapPin className="stat-icon" />
                <h3>SJCE</h3>
                <p>Mysuru Campus</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>



      {/* Benefits Section */}
      <section className="section features-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">How It Helps</h2>
          <div className="features-grid">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="feature-icon-wrapper">
                  {benefit.icon}
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
                <ul className="benefit-list">
                  {benefit.items.map((item, itemIndex) => (
                    <li key={itemIndex}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Prizes Section */}
      <section className="section prizes-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title">Prizes</h2>
          <div className="prizes-grid">
            {prizes.map((prize, index) => (
              <motion.div
                key={index}
                className="prize-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                style={{ '--prize-color': prize.color }}
              >
                <div className="prize-icon-wrapper">
                  {prize.icon}
                </div>
                <h3 className="prize-position">{prize.position} Place</h3>
                <h2 className="prize-amount">{prize.amount}</h2>
                <p className="prize-description">
                  {index === 0 && 'Grand Prize Winner'}
                  {index === 1 && 'Runner Up'}
                  {index === 2 && 'Second Runner Up'}
                </p>
              </motion.div>
            ))}
          </div>
          <div className="additional-prizes">
            <h3>Additional Opportunities</h3>
            <ul>
              <li>🏆 Internship opportunities with industry partners</li>
              <li>💡 Mentorship from industry experts</li>
              <li>🎯 Networking with professionals</li>
              <li>🚀 Potential job opportunities</li>
            </ul>
          </div>
        </motion.div>
      </section>

      {/* CTA Section */}
      <section className="section cta-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="cta-content"
        >
          <h2>Ready to Build the Future of FinTech?</h2>
          <p>Join the most innovative AI + FinTech hackathon and turn your ideas into reality</p>
          <Link to="/registration" className="btn-primary pulse-effect">
            Register Now
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home; 