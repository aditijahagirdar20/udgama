import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Megaphone, 
  Trophy, 
  Users, 
  Calendar,
  Search,
  Filter,
  Award,
  Star,
  CheckCircle,
  Clock
} from 'lucide-react';
import './Announcements.css';

const Announcements = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const announcements = [
    {
      id: 1,
      title: 'UDGAMA 2025 Registration Open',
      content: 'Registration for UDGAMA 2025 is now open! Join the first-of-its-kind student-led AI + FinTech hackathon.',
      date: '2025-08-20',
      type: 'important',
      icon: <Megaphone className="announcement-icon" />
    },
    {
      id: 2,
      title: 'Top 30 Teams Shortlisted',
      content: 'The top 30 teams have been shortlisted for the NOVA phase. Check the table below for the complete list.',
      date: '2025-08-30',
      type: 'results',
      icon: <Trophy className="announcement-icon" />
    },
    {
      id: 3,
      title: 'EMBER Phase Completed',
      content: 'The EMBER phase has been successfully completed. Teams presented their ideas through virtual presentations.',
      date: '2025-09-05',
      type: 'workshop',
      icon: <Users className="announcement-icon" />
    },
    {
      id: 4,
      title: 'NOVA Phase Schedule',
      content: 'The NOVA phase will be held on May 23-24, 2025 at SJCE campus. Get ready for the 24-hour build day!',
      date: '2024-09-15',
      type: 'mentor',
      icon: <Award className="announcement-icon" />
    }
  ];

  const shortlistedTeams = [
    {
      teamName: 'AI Kavach Warriors',
      teamLeader: 'Rahul Sharma',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI Kavach - Financial Fraud Protection',
      status: 'shortlisted'
    },
    {
      teamName: 'FinTech Innovators',
      teamLeader: 'Priya Patel',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Credit Risk Assessment',
      status: 'shortlisted'
    },
    {
      teamName: 'Smart Investment Squad',
      teamLeader: 'Arjun Singh',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Smart Investment Portfolio Optimizer',
      status: 'shortlisted'
    },
    {
      teamName: 'Voice Banking Experts',
      teamLeader: 'Anjali Desai',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Voice-Enabled Banking Assistant',
      status: 'shortlisted'
    },
    {
      teamName: 'Expense Analytics Team',
      teamLeader: 'Karan Malhotra',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Expense Analytics',
      status: 'shortlisted'
    },
    {
      teamName: 'Blockchain Finance',
      teamLeader: 'Zara Khan',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Blockchain-Based Microfinance Platform',
      status: 'shortlisted'
    },
    {
      teamName: 'AI Security Masters',
      teamLeader: 'Vikram Kumar',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI Kavach - Financial Fraud Protection',
      status: 'shortlisted'
    },
    {
      teamName: 'Credit Risk Analysts',
      teamLeader: 'Sneha Singh',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Credit Risk Assessment',
      status: 'shortlisted'
    },
    {
      teamName: 'Portfolio Optimizers',
      teamLeader: 'Aditya Joshi',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Smart Investment Portfolio Optimizer',
      status: 'shortlisted'
    },
    {
      teamName: 'Voice AI Pioneers',
      teamLeader: 'Meera Patel',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Voice-Enabled Banking Assistant',
      status: 'shortlisted'
    },
    {
      teamName: 'Expense Trackers',
      teamLeader: 'Rohan Singh',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Expense Analytics',
      status: 'shortlisted'
    },
    {
      teamName: 'Microfinance Innovators',
      teamLeader: 'Tanvi Sharma',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Blockchain-Based Microfinance Platform',
      status: 'shortlisted'
    },
    {
      teamName: 'Fraud Detection Experts',
      teamLeader: 'Dhruv Kumar',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI Kavach - Financial Fraud Protection',
      status: 'shortlisted'
    },
    {
      teamName: 'Credit Scoring Specialists',
      teamLeader: 'Ishita Patel',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Credit Risk Assessment',
      status: 'shortlisted'
    },
    {
      teamName: 'Investment Strategists',
      teamLeader: 'Aryan Gupta',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Smart Investment Portfolio Optimizer',
      status: 'shortlisted'
    },
    {
      teamName: 'Banking Voice AI',
      teamLeader: 'Kavya Reddy',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Voice-Enabled Banking Assistant',
      status: 'shortlisted'
    },
    {
      teamName: 'Financial Analytics',
      teamLeader: 'Rohit Sharma',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Expense Analytics',
      status: 'shortlisted'
    },
    {
      teamName: 'Blockchain Finance Lab',
      teamLeader: 'Neha Kapoor',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Blockchain-Based Microfinance Platform',
      status: 'shortlisted'
    },
    {
      teamName: 'AI Protection Squad',
      teamLeader: 'Amit Kumar',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI Kavach - Financial Fraud Protection',
      status: 'shortlisted'
    },
    {
      teamName: 'Risk Assessment Team',
      teamLeader: 'Pooja Singh',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Credit Risk Assessment',
      status: 'shortlisted'
    },
    {
      teamName: 'Investment Analytics',
      teamLeader: 'Raj Malhotra',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Smart Investment Portfolio Optimizer',
      status: 'shortlisted'
    },
    {
      teamName: 'Voice Banking Lab',
      teamLeader: 'Sanya Gupta',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Voice-Enabled Banking Assistant',
      status: 'shortlisted'
    },
    {
      teamName: 'Expense Management',
      teamLeader: 'Vivek Sharma',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Expense Analytics',
      status: 'shortlisted'
    },
    {
      teamName: 'Microfinance Solutions',
      teamLeader: 'Ananya Patel',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Blockchain-Based Microfinance Platform',
      status: 'shortlisted'
    },
    {
      teamName: 'Financial Security AI',
      teamLeader: 'Kartik Singh',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI Kavach - Financial Fraud Protection',
      status: 'shortlisted'
    },
    {
      teamName: 'Credit Analysis Team',
      teamLeader: 'Divya Kumar',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Credit Risk Assessment',
      status: 'shortlisted'
    },
    {
      teamName: 'Portfolio Management',
      teamLeader: 'Siddharth Joshi',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Smart Investment Portfolio Optimizer',
      status: 'shortlisted'
    },
    {
      teamName: 'Voice AI Banking',
      teamLeader: 'Riya Sharma',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Voice-Enabled Banking Assistant',
      status: 'shortlisted'
    },
    {
      teamName: 'Expense Intelligence',
      teamLeader: 'Arnav Gupta',
      college: 'SJCE - JSSSTU',
      problemStatement: 'AI-Powered Expense Analytics',
      status: 'shortlisted'
    },
    {
      teamName: 'Blockchain Microfinance',
      teamLeader: 'Ishaan Patel',
      college: 'SJCE - JSSSTU',
      problemStatement: 'Blockchain-Based Microfinance Platform',
      status: 'shortlisted'
    }
  ];

  const filteredTeams = shortlistedTeams.filter(team => {
    const matchesSearch = team.teamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.teamLeader.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         team.college.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || team.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'shortlisted':
        return <CheckCircle className="status-icon shortlisted" />;
      case 'winner':
        return <Trophy className="status-icon winner" />;
      case 'runner-up':
        return <Star className="status-icon runner-up" />;
      default:
        return <Clock className="status-icon pending" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'shortlisted':
        return '#00ff88';
      case 'winner':
        return '#ffd700';
      case 'runner-up':
        return '#c0c0c0';
      default:
        return '#666';
    }
  };

  return (
    <div className="announcements">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Latest Announcement</h1>

          {/* Announcements Section */}
          <div className="announcements-section">
            <div className="announcements-grid">
              {announcements.map((announcement, index) => (
                <motion.div
                  key={announcement.id}
                  className={`announcement-card ${announcement.type}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <div className="announcement-header">
                    {announcement.icon}
                    <div className="announcement-meta">
                      <h3>{announcement.title}</h3>
                      <span className="announcement-date">{announcement.date}</span>
                    </div>
                  </div>
                  <p>{announcement.content}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Shortlisted Teams Section */}
          <div className="teams-section">
            <h2>Shortlisted Teams</h2>
            <p className="teams-description">
              Congratulations to the top 30 teams that have been shortlisted for the NOVA phase! 
              These teams will compete in the main hackathon event on May 23-24, 2025.
            </p>

            {/* Search and Filter */}
            <div className="search-filter">
              <div className="search-box">
                <Search className="search-icon" />
                <input
                  type="text"
                  placeholder="Search teams, leaders, or colleges..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="filter-box">
                <Filter className="filter-icon" />
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                >
                  <option value="all">All Teams</option>
                  <option value="shortlisted">Shortlisted</option>
                  <option value="winner">Winners</option>
                  <option value="runner-up">Runner-ups</option>
                </select>
              </div>
            </div>

            {/* Teams Table */}
            <div className="teams-table-container">
              <table className="teams-table">
                <thead>
                  <tr>
                    <th>Team Name</th>
                    <th>Team Leader</th>
                    <th>College</th>
                    <th>Problem Statement</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTeams.map((team, index) => (
                    <motion.tr
                      key={index}
                      className="team-row"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                    >
                      <td className="team-name">{team.teamName}</td>
                      <td className="team-leader">{team.teamLeader}</td>
                      <td className="college">{team.college}</td>
                      <td className="problem-statement">{team.problemStatement}</td>
                      <td className="status-cell">
                        <div className="status-indicator" style={{ '--status-color': getStatusColor(team.status) }}>
                          {getStatusIcon(team.status)}
                          <span>{team.status}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Results Summary */}
            <div className="results-summary">
              <h3>Results Summary</h3>
              <div className="summary-stats">
                <div className="stat-card">
                  <Trophy className="stat-icon" />
                  <div>
                    <h4>Total Teams</h4>
                    <p>30 Shortlisted</p>
                  </div>
                </div>
                <div className="stat-card">
                  <Users className="stat-icon" />
                  <div>
                    <h4>Participants</h4>
                    <p>120+ Students</p>
                  </div>
                </div>
                <div className="stat-card">
                  <Award className="stat-icon" />
                  <div>
                    <h4>College</h4>
                    <p>SJCE - JSSSTU</p>
                  </div>
                </div>
                <div className="stat-card">
                  <Star className="stat-icon" />
                  <div>
                    <h4>Problem Statements</h4>
                    <p>6 Categories</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Announcements; 