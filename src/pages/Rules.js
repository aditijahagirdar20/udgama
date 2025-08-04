import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Users, 
  Clock, 
  Code, 
  AlertTriangle, 
  CheckCircle,
  XCircle,
  Info,
  Award,
  FileText
} from 'lucide-react';
import './Rules.css';

const Rules = () => {
  const generalRules = [
    {
      icon: <Users className="rule-icon" />,
      title: 'Team Formation',
      description: 'Teams must consist of 2-4 members. All team members must be currently enrolled students.',
      type: 'required'
    },
    {
      icon: <Clock className="rule-icon" />,
      title: 'Time Limit',
      description: 'All development must be completed within the 24-hour hackathon period. No pre-built solutions allowed.',
      type: 'required'
    },
    {
      icon: <Code className="rule-icon" />,
      title: 'Original Work',
      description: 'All code must be written during the hackathon. Use of open-source libraries and APIs is encouraged.',
      type: 'required'
    },
    {
      icon: <Shield className="rule-icon" />,
      title: 'Code of Conduct',
      description: 'All participants must follow the hackathon code of conduct. Harassment or discrimination will not be tolerated.',
      type: 'required'
    }
  ];

  const technicalRules = [
    {
      icon: <FileText className="rule-icon" />,
      title: 'Documentation',
      description: 'Provide clear documentation including README, API documentation, and setup instructions.',
      type: 'required'
    },
    {
      icon: <Award className="rule-icon" />,
      title: 'Demo Requirements',
      description: 'Prepare a 3-5 minute demo presentation showcasing your solution\'s key features and functionality.',
      type: 'required'
    },
    {
      icon: <Info className="rule-icon" />,
      title: 'GitHub Repository',
      description: 'All code must be pushed to a public GitHub repository with proper commit history.',
      type: 'required'
    },
    {
      icon: <CheckCircle className="rule-icon" />,
      title: 'Working Prototype',
      description: 'Submit a working prototype or MVP that demonstrates the core functionality of your solution.',
      type: 'required'
    }
  ];

  const prohibitedActions = [
    'Using pre-built solutions or templates',
    'Plagiarizing code from other sources',
    'Violating intellectual property rights',
    'Using inappropriate or offensive content',
    'Attempting to hack or disrupt the event',
    'Sharing solutions with other teams',
    'Using multiple accounts or fake identities',
    'Violating platform terms of service'
  ];

  const judgingCriteria = [
    {
      category: 'Innovation & Creativity',
      weight: '25%',
      description: 'How unique and creative is the solution? Does it address the problem in a novel way?'
    },
    {
      category: 'Technical Implementation',
      weight: '30%',
      description: 'Quality of code, architecture, and technical complexity of the solution.'
    },
    {
      category: 'User Experience',
      weight: '20%',
      description: 'How intuitive and user-friendly is the interface? Is the design appealing?'
    },
    {
      category: 'Business Potential',
      weight: '15%',
      description: 'Market viability, scalability, and potential impact of the solution.'
    },
    {
      category: 'Presentation',
      weight: '10%',
      description: 'Quality of demo presentation, communication skills, and clarity of explanation.'
    }
  ];

  const getRuleIcon = (type) => {
    switch (type) {
      case 'required':
        return <CheckCircle className="status-icon required" />;
      case 'prohibited':
        return <XCircle className="status-icon prohibited" />;
      default:
        return <Info className="status-icon info" />;
    }
  };

  return (
    <div className="rules">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Rules & Guidelines</h1>
          
          <div className="rules-intro">
            <p>
              To ensure a fair and enjoyable hackathon experience for all participants, 
              please carefully review and follow these rules and guidelines.
            </p>
          </div>

          <div className="rules-content">
            {/* General Rules */}
            <div className="rules-section">
              <h2>General Rules</h2>
              <div className="rules-grid">
                {generalRules.map((rule, index) => (
                  <motion.div
                    key={index}
                    className="rule-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="rule-header">
                      {rule.icon}
                      <div className="rule-title-section">
                        <h3>{rule.title}</h3>
                        {getRuleIcon(rule.type)}
                      </div>
                    </div>
                    <p>{rule.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Technical Rules */}
            <div className="rules-section">
              <h2>Technical Requirements</h2>
              <div className="rules-grid">
                {technicalRules.map((rule, index) => (
                  <motion.div
                    key={index}
                    className="rule-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="rule-header">
                      {rule.icon}
                      <div className="rule-title-section">
                        <h3>{rule.title}</h3>
                        {getRuleIcon(rule.type)}
                      </div>
                    </div>
                    <p>{rule.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Prohibited Actions */}
            <div className="rules-section">
              <h2>Prohibited Actions</h2>
              <div className="prohibited-actions">
                <div className="prohibited-header">
                  <AlertTriangle className="prohibited-icon" />
                  <h3>The following actions are strictly prohibited:</h3>
                </div>
                <div className="prohibited-list">
                  {prohibitedActions.map((action, index) => (
                    <motion.div
                      key={index}
                      className="prohibited-item"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                    >
                      <XCircle className="prohibited-marker" />
                      <span>{action}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Judging Criteria */}
            <div className="rules-section">
              <h2>Judging Criteria</h2>
              <div className="judging-criteria">
                {judgingCriteria.map((criterion, index) => (
                  <motion.div
                    key={index}
                    className="criterion-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="criterion-header">
                      <h3>{criterion.category}</h3>
                      <span className="criterion-weight">{criterion.weight}</span>
                    </div>
                    <p>{criterion.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Important Notes */}
            <div className="important-notes">
              <h2>Important Notes</h2>
              <div className="notes-grid">
                <div className="note-card">
                  <h3>🏆 Prizes</h3>
                  <p>Winners will be announced during the closing ceremony. Prizes will be distributed within 30 days of the event.</p>
                </div>
                <div className="note-card">
                  <h3>📝 Submission</h3>
                  <p>All submissions must be completed by the deadline. Late submissions will not be considered.</p>
                </div>
                <div className="note-card">
                  <h3>🔍 Verification</h3>
                  <p>All submissions will be reviewed for compliance with rules. Violations may result in disqualification.</p>
                </div>
                <div className="note-card">
                  <h3>📞 Support</h3>
                  <p>For questions about rules or technical issues, contact the organizing team through Discord or email.</p>
                </div>
              </div>
            </div>

            {/* Code of Conduct */}
            <div className="code-of-conduct">
              <h2>Code of Conduct</h2>
              <div className="conduct-content">
                <p>
                  We are committed to providing a harassment-free experience for everyone, regardless of gender, 
                  gender identity and expression, age, sexual orientation, disability, physical appearance, 
                  body size, race, ethnicity, nationality, or religion.
                </p>
                <p>
                  We do not tolerate harassment of participants in any form. Sexual language and imagery is not 
                  appropriate for any venue, including talks, workshops, parties, and online media.
                </p>
                <p>
                  Participants violating these rules may be sanctioned or expelled from the hackathon at the 
                  discretion of the organizers.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Rules; 