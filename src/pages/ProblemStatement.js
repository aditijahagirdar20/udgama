import React from 'react';
import { motion } from 'framer-motion';
import { 
  Brain, 
  DollarSign, 
  Shield, 
  TrendingUp, 
  Users, 
  Zap,
  Target,
  Lightbulb,
  Code,
  Database,
  Smartphone,
  AlertTriangle,
  Eye,
  BarChart3
} from 'lucide-react';
import './ProblemStatement.css';

const ProblemStatement = () => {
  const problems = [
    {
      id: 1,
      title: 'AI Kavach - Financial Fraud Protection',
      category: 'Security & AI',
      difficulty: 'Advanced',
      icon: <Shield className="problem-icon" />,
      description: 'Develop an AI-powered app that monitors phone activities, detecting fraud risks like phishing and scam websites in real-time. Using predictive analytics, it evolves with emerging threats, ensuring proactive protection of sensitive financial data and transactions.',
      requirements: [
        'Detection and Prevention of fraud attempts',
        'Authentication tools for secure transactions',
        'Reporting and Tracking of suspicious activities',
        'User-friendly interfaces for easy navigation',
        'Real-time monitoring of phone activities',
        'Predictive analytics for emerging threats'
      ]
    },
    {
      id: 2,
      title: 'AI-Powered Credit Risk Assessment',
      category: 'Credit & ML',
      difficulty: 'Advanced',
      icon: <Brain className="problem-icon" />,
      description: 'Create an intelligent system that analyzes alternative data sources to assess creditworthiness, helping financial institutions make better lending decisions while expanding access to credit for underserved populations.',
      requirements: [
        'Alternative data analysis and processing',
        'Machine learning model for risk assessment',
        'Explainable AI for transparency',
        'Bias detection and mitigation',
        'Real-time credit scoring',
        'Compliance with financial regulations'
      ]
    },
    {
      id: 3,
      title: 'Smart Investment Portfolio Optimizer',
      category: 'Investment & AI',
      difficulty: 'Intermediate',
      icon: <TrendingUp className="problem-icon" />,
      description: 'Build an AI-driven investment platform that provides personalized portfolio recommendations based on market conditions, risk tolerance, and financial goals, helping users make informed investment decisions.',
      requirements: [
        'Market trend analysis and prediction',
        'Risk assessment algorithms',
        'Portfolio optimization strategies',
        'Real-time market data integration',
        'Personalized investment recommendations',
        'Performance tracking and analytics'
      ]
    },
    {
      id: 4,
      title: 'Voice-Enabled Banking Assistant',
      category: 'Voice AI & Banking',
      difficulty: 'Intermediate',
      icon: <Users className="problem-icon" />,
      description: 'Develop a voice-activated banking assistant that can handle common banking operations through natural language processing, making banking more accessible and user-friendly.',
      requirements: [
        'Speech-to-text conversion',
        'Natural language processing',
        'Secure authentication methods',
        'Multi-language support',
        'Voice biometrics integration',
        'Seamless banking API integration'
      ]
    },
    {
      id: 5,
      title: 'AI-Powered Expense Analytics',
      category: 'Personal Finance & AI',
      difficulty: 'Beginner',
      icon: <DollarSign className="problem-icon" />,
      description: 'Create an intelligent expense tracking application that automatically categorizes expenses, provides spending insights, and offers personalized financial advice to help users manage their finances better.',
      requirements: [
        'Automatic expense categorization',
        'Receipt scanning and OCR',
        'Spending pattern analysis',
        'Budget recommendations',
        'Financial goal tracking',
        'Data visualization and insights'
      ]
    },
    {
      id: 6,
      title: 'Blockchain-Based Microfinance Platform',
      category: 'Blockchain & FinTech',
      difficulty: 'Advanced',
      icon: <Zap className="problem-icon" />,
      description: 'Build a decentralized microfinance platform that connects lenders with borrowers using smart contracts, ensuring transparency and reducing transaction costs for financial inclusion.',
      requirements: [
        'Smart contract development',
        'Decentralized identity verification',
        'Credit scoring on blockchain',
        'Automated loan processing',
        'Transparent transaction history',
        'Mobile-first design approach'
      ]
    }
  ];

  const categories = [
    { name: 'Security & AI', color: '#ff6b35' },
    { name: 'Credit & ML', color: '#00d4ff' },
    { name: 'Investment & AI', color: '#00ff88' },
    { name: 'Voice AI & Banking', color: '#ffd700' },
    { name: 'Personal Finance & AI', color: '#ff69b4' },
    { name: 'Blockchain & FinTech', color: '#9370db' }
  ];

  const getCategoryColor = (category) => {
    const cat = categories.find(c => c.name === category);
    return cat ? cat.color : '#00d4ff';
  };

  return (
    <div className="problem-statement">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">Problem Statements</h1>
          
          <div className="problem-intro">
            <p>
              In this phase, participants are given real-world problems that require technical solutions. 
              Problem statements are curated by giving detailed attention to people's problems, sponsor's objectives, 
              and major missing needs in the market. Choose from our carefully curated problem statements that combine 
              cutting-edge AI technologies with real-world financial challenges.
            </p>
          </div>

          <div className="problems-grid">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.id}
                className="problem-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="problem-header">
                  <div className="problem-icon-wrapper" style={{ '--category-color': getCategoryColor(problem.category) }}>
                    {problem.icon}
                  </div>
                  <div className="problem-meta">
                    <h3>{problem.title}</h3>
                    <div className="problem-tags">
                      <span className="category-tag" style={{ backgroundColor: getCategoryColor(problem.category) }}>
                        {problem.category}
                      </span>
                      <span className="difficulty-tag">
                        {problem.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="problem-description">{problem.description}</p>

                <div className="problem-requirements">
                  <h4>Your solution should aim at:</h4>
                  <ul>
                    {problem.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="problem-guidelines">
            <h3>Submission Guidelines</h3>
            <div className="guidelines-grid">
              <div className="guideline-card">
                <Target className="guideline-icon" />
                <h4>Solution Requirements</h4>
                <ul>
                  <li>Working prototype or MVP</li>
                  <li>Clear documentation</li>
                  <li>Demo video (2-3 minutes)</li>
                  <li>Source code on GitHub</li>
                </ul>
              </div>
              <div className="guideline-card">
                <Lightbulb className="guideline-icon" />
                <h4>Innovation Criteria</h4>
                <ul>
                  <li>Novel approach to the problem</li>
                  <li>Use of cutting-edge technologies</li>
                  <li>Scalability and market potential</li>
                  <li>User experience and design</li>
                </ul>
              </div>
              <div className="guideline-card">
                <Code className="guideline-icon" />
                <h4>Technical Excellence</h4>
                <ul>
                  <li>Clean, maintainable code</li>
                  <li>Proper error handling</li>
                  <li>Security best practices</li>
                  <li>Performance optimization</li>
                </ul>
              </div>
              <div className="guideline-card">
                <Database className="guideline-icon" />
                <h4>Data & Analytics</h4>
                <ul>
                  <li>Data-driven insights</li>
                  <li>Model accuracy and validation</li>
                  <li>Real-time processing capabilities</li>
                  <li>Comprehensive testing</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="problem-cta">
            <h3>Ready to Build?</h3>
            <p>Choose your problem statement and start building the future of AI + FinTech!</p>
            <div className="cta-buttons">
              <a href="#problems" className="btn-primary">View All Problems</a>
              <a href="/registration" className="btn-secondary">Register Now</a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default ProblemStatement; 