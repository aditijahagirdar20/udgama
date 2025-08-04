import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  User, 
  Crown, 
  Star, 
  Award,
  Mail,
  Linkedin,
  Github,
  Phone
} from 'lucide-react';
import './About.css';

const About = () => {
  const hod = {
    name: 'Dr. S P Shiva Prakash',
    position: 'Head of Department',
    department: 'Information Science & Engineering',
    linkedin: 'https://linkedin.com/in/dr-sp-shiva-prakash',
    image: '/images/faculty/sp.jpg',
    description: 'Leading the department with over 15 years of experience in academia and research.'
  };

  const facultyIncharge = {
    name: 'Dr. H Y Vani',
    position: 'Faculty Incharge',
    department: 'Information Science & Engineering',
    linkedin: 'https://linkedin.com/in/prof-priya-sharma',
    image: '/images/faculty/vhy.jpg',
    description: 'Coordinating the hackathon with expertise in AI and machine learning.'
  };

  const facultyIncharge2 = {
    name: 'Dr.Umesh K K',
    position: 'Faculty Incharge',
    department: 'Information Science & Engineering',
    linkedin: 'https://linkedin.com/in/umesh-kumar',
    image: '/images/faculty/ukk.jpg',
    description: 'Supporting the hackathon with expertise in information systems and technology.'
  };

  const teams = [
    {
      name: 'Technical Team',
      lead: 'Aditi & Akhilesh K M',
      members: ['Amit Patel', 'Sneha Singh', 'Vikram Kumar', 'Priya Gupta'],
      description: 'Handling all technical aspects including platform development, API integration, and technical support.',
      color: '#00d4ff'
    },
    {
      name: 'Event Team',
      lead: 'Divitha & Priyanaka',
      members: ['Rohit Sharma', 'Neha Kapoor', 'Arjun Singh', 'Kavya Reddy'],
      description: 'Managing event logistics, venue coordination, and participant experience.',
      color: '#00ff88'
    },
    {
      name: 'Publicity Team',
      lead: 'Parva & Sapandeep',
      members: ['Zara Khan', 'Aditya Joshi', 'Meera Patel', 'Rohan Singh'],
      description: 'Handling marketing, social media, and promotional activities.',
      color: '#ffd700'
    },
    {
      name: 'Editorial Team',
      lead: 'Sonal & Vedank',
      members: ['Aryan Gupta', 'Tanvi Sharma', 'Dhruv Kumar', 'Ishita Patel'],
      description: 'Managing content creation, documentation, and communication materials.',
      color: '#ff69b4'
    },
    {
      name: 'Finance Team',
      lead: 'Bhuvan N Shanbhag & Suhani S K',
      members: ['Ananya Sharma', 'Rajat Kumar', 'Pooja Patel', 'Siddharth Singh'],
      description: 'Managing budget allocation, sponsorship coordination, and financial planning for the event.',
      color: '#ff6b35'
    }
  ];

  const coreTeam = [
    {
      name: 'Aditi',
      position: 'Technical Team Lead',
      linkedin: 'https://linkedin.com/in/aditi',
      image: '/api/placeholder/120/120',
      category: 'Technical'
    },
    {
      name: 'Akhilesh K M',
      position: 'Technical Team Lead',
      linkedin: 'https://linkedin.com/in/akhilesh-km',
      image: '/api/placeholder/120/120',
      category: 'Technical'
    },
    {
      name: 'Divitha',
      position: 'Event Team Lead',
      linkedin: 'https://linkedin.com/in/divitha',
      image: '/api/placeholder/120/120',
      category: 'Event'
    },
    {
      name: 'Priyanaka',
      position: 'Event Team Lead',
      linkedin: 'https://linkedin.com/in/priyanaka',
      image: '/api/placeholder/120/120',
      category: 'Event'
    },
    {
      name: 'Parva',
      position: 'Publicity Team Lead',
      linkedin: 'https://linkedin.com/in/parva',
      image: '/api/placeholder/120/120',
      category: 'Publicity'
    },
    {
      name: 'Sapandeep',
      position: 'Publicity Team Lead',
      linkedin: 'https://linkedin.com/in/sapandeep',
      image: '/api/placeholder/120/120',
      category: 'Publicity'
    },
    {
      name: 'Sonal',
      position: 'Editorial Team Lead',
      linkedin: 'https://linkedin.com/in/sonal',
      image: '/api/placeholder/120/120',
      category: 'Editorial'
    },
    {
      name: 'Vedank',
      position: 'Editorial Team Lead',
      linkedin: 'https://linkedin.com/in/vedank',
      image: '/api/placeholder/120/120',
      category: 'Editorial'
    },
    {
      name: 'Bhuvan N Shanbhag',
      position: 'Finance Team Lead',
      linkedin: 'https://linkedin.com/in/bhuvan-shanbhag',
      image: '/api/placeholder/120/120',
      category: 'Finance'
    },
    {
      name: 'Suhani S K',
      position: 'Finance Team Lead',
      linkedin: 'https://linkedin.com/in/suhani-sk',
      image: '/api/placeholder/120/120',
      category: 'Finance'
    },
    {
      name: 'Kiran N',
      position: 'Core Coordinator',
      linkedin: 'https://linkedin.com/in/rahul-kumar',
      image: '/api/placeholder/120/120',
      category: 'Coordination'
    },
    {
      name: 'Anirudh Bhat',
      position: 'Core Coordinator',
      linkedin: 'https://linkedin.com/in/anjali-sharma',
      image: '/api/placeholder/120/120',
      category: 'Coordination'
    },
    {
      name: 'Chinmaye Holla',
      position: 'Core Coordinator',
      linkedin: 'https://linkedin.com/in/vikram-singh',
      image: '/api/placeholder/120/120',
      category: 'Coordination'
    },
    {
      name: 'Harish Hebbar',
      position: 'Core Coordinator',
      linkedin: 'https://linkedin.com/in/priya-patel',
      image: '/api/placeholder/120/120',
      category: 'Coordination'
    }
    // {
    //   name: 'Arjun Mehta',
    //   position: 'Core Coordinator',
    //   linkedin: 'https://linkedin.com/in/arjun-mehta',
    //   image: '/api/placeholder/120/120',
    //   category: 'Coordination'
    // }
  ];

  // Group core team by category
  const groupedCoreTeam = coreTeam.reduce((acc, member) => {
    if (!acc[member.category]) {
      acc[member.category] = [];
    }
    acc[member.category].push(member);
    return acc;
  }, {});

  // Define the order for displaying categories
  const categoryOrder = ['Coordination', 'Technical', 'Event', 'Publicity', 'Editorial', 'Finance'];

  return (
    <div className="about">
      <section className="section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="section-title">About Us</h1>
          
          <div className="about-intro">
            <p>
              Udhgaam is organized by the Information Science & Engineering Department, 
              bringing together students, faculty, and industry experts to create 
              innovative solutions at the intersection of AI and FinTech.
            </p>
          </div>

          {/* HOD Section */}
          <div className="leadership-section">
            <h2>Leadership</h2>
            
            {/* HOD - Full Width */}
            <motion.div
              className="leadership-card hod"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="leadership-header">
                <Crown className="leadership-icon" />
                <h3>Head of Department</h3>
              </div>
              <div className="leadership-content">
                <div className="leadership-image">
                  <img src={hod.image} alt={hod.name} />
                </div>
                <div className="leadership-info">
                  <h4>{hod.name}</h4>
                  <p className="position">{hod.position}</p>
                  <p className="department">{hod.department}</p>
                  <p className="description">{hod.description}</p>
                  <div className="contact-info">
                    <div className="contact-item">
                      <Linkedin size={16} />
                      <a href={hod.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Faculty Section - Side by Side */}
            <div className="faculty-section">
              <motion.div
                className="leadership-card faculty"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="leadership-header">
                  <Star className="leadership-icon" />
                  <h3>Faculty Incharge</h3>
                </div>
                <div className="leadership-content">
                  <div className="leadership-image">
                    <img src={facultyIncharge.image} alt={facultyIncharge.name} />
                  </div>
                  <div className="leadership-info">
                    <h4>{facultyIncharge.name}</h4>
                    <p className="position">{facultyIncharge.position}</p>
                    <p className="department">{facultyIncharge.department}</p>
                    <p className="description">{facultyIncharge.description}</p>
                    <div className="contact-info">
                      <div className="contact-item">
                        <Linkedin size={16} />
                        <a href={facultyIncharge.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="leadership-card faculty"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="leadership-header">
                  <Star className="leadership-icon" />
                  <h3>Faculty Incharge</h3>
                </div>
                <div className="leadership-content">
                  <div className="leadership-image">
                    <img src={facultyIncharge2.image} alt={facultyIncharge2.name} />
                  </div>
                  <div className="leadership-info">
                    <h4>{facultyIncharge2.name}</h4>
                    <p className="position">{facultyIncharge2.position}</p>
                    <p className="department">{facultyIncharge2.department}</p>
                    <p className="description">{facultyIncharge2.description}</p>
                    <div className="contact-info">
                      <div className="contact-item">
                        <Linkedin size={16} />
                        <a href={facultyIncharge2.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Core Team Section */}
          <div className="core-team-section">
            <h2>Core Team</h2>
            {categoryOrder.map((category, categoryIndex) => {
              const members = groupedCoreTeam[category] || [];
              if (members.length === 0) return null;
              
              return (
                <div key={category} className="core-team-category">
                  <h3 className="category-title">{category} Team</h3>
                  <div className="core-team-grid">
                    {members.map((member, index) => (
                      <motion.div
                        key={index}
                        className="core-team-card"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: (categoryIndex * 0.1) + (index * 0.05) }}
                      >
                        <div className="member-image">
                          <img src={member.image} alt={member.name} />
                        </div>
                        <div className="member-info">
                          <h4>{member.name}</h4>
                          <p className="position">{member.position}</p>
                          <div className="member-contact">
                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
                              <Linkedin size={16} />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Teams Section */}
          <div className="teams-section">
            <h2>Organizing Teams</h2>
            <div className="teams-grid">
              {teams.map((team, index) => (
                <motion.div
                  key={index}
                  className="team-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  style={{ '--team-color': team.color }}
                >
                  <div className="team-header">
                    <Users className="team-icon" />
                    <h3>{team.name}</h3>
                  </div>
                  <div className="team-lead">
                    <User className="lead-icon" />
                    <span>Team Lead: <strong>{team.lead}</strong></span>
                  </div>
                  <p className="team-description">{team.description}</p>
                  <div className="team-members">
                    <h4>Team Members:</h4>
                    <ul>
                      {team.members.map((member, idx) => (
                        <li key={idx}>{member}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="contact-section">
            <h2>Get in Touch</h2>
            <div className="contact-content">
              <p>
                Have questions about the hackathon? Reach out to our organizing team 
                and we'll be happy to help!
              </p>
              <div className="contact-methods">
                <div className="contact-method">
                  <Mail className="contact-icon" />
                  <div>
                    <h4>Email</h4>
                    <p>udhgaam@college.edu</p>
                  </div>
                </div>
                <div className="contact-method">
                  <Users className="contact-icon" />
                  <div>
                    <h4>Discord</h4>
                    <p>Join our Discord server</p>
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

export default About; 