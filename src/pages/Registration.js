import React from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import Timeline from '../components/Timeline';
import './Registration.css';

const Registration = () => {
  const handleRegister = () => {
    // Redirect to Unstop website
    window.open('https://unstop.com', '_blank');
  };

  return (
    <div className="registration">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Registration & Timeline</h1>
          
          <div className="registration-content">
            <div className="registration-info">
              <div className="info-card">
                <h3>Registration Details</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <Calendar className="info-icon" />
                    <div>
                      <h4>Event Dates</h4>
                      <p>Sept 15-16, 2025</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <Clock className="info-icon" />
                    <div>
                      <h4>Team Size</h4>
                      <p>3-4 members per team</p>
                    </div>
                  </div>
                  <div className="info-item">
                    <MapPin className="info-icon" />
                    <div>
                      <h4>Venue</h4>
                      <p>Sri Jayachamarajendra College of Engineering, JSS STU, Mysuru - 570006</p>
                    </div>
                  </div>
                </div>
                
                <div className="registration-cta">
                  <h3>Ready to Join?</h3>
                  <p>Click the button below to register on Unstop platform</p>
                  <button onClick={handleRegister} className="btn-primary register-btn">
                    Register on Unstop
                    <ExternalLink size={20} />
                  </button>
                </div>
              </div>
            </div>

            <div className="timeline-section">
              <Timeline />
            </div>
          </div>

          <div className="important-notes">
            <h3>Important Notes</h3>
            <div className="notes-grid">
              <div className="note-card">
                <h4>📋 Registration Requirements</h4>
                <ul>
                  <li>Valid college ID required</li>
                  <li>Team size: 3-4 members</li>
                  <li>All team members must register individually</li>
                  <li>Registration is free of cost</li>
                </ul>
              </div>
              <div className="note-card">
                <h4>🎯 EMBER Phase</h4>
                <ul>
                  <li>Problem statements curated for real-world challenges</li>
                  <li>Virtual presentations and online pitches</li>
                  <li>Expert evaluation and mentorship</li>
                  <li>Top 30 teams selected for NOVA</li>
                </ul>
              </div>
              <div className="note-card">
                <h4>💡 NOVA Phase</h4>
                <ul>
                  <li>24-hour offline hackathon on campus</li>
                  <li>Dedicated workspaces with high-speed internet</li>
                  <li>Comfortable resting areas and meals provided</li>
                  <li>Working demo presentation to judges</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Registration; 