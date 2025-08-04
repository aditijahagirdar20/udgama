import React from 'react';
import './Timeline.css';

const Timeline = () => {
  const timelineData = [
    {
      id: 1,
      label: "EMBER",
      sublabel: "Problem statement release",
      color: "#20B2AA" // teal/green
    },
    {
      id: 2,
      label: "Virtual Presentations",
      sublabel: "",
      color: "#8B4513" // dark brown/gold
    },
    {
      id: 3,
      label: "Evaluation and Shortlisting",
      sublabel: "",
      color: "#800080" // purple
    },
    {
      id: 4,
      label: "NOVA",
      sublabel: "Inauguration Ceremony",
      color: "#000080" // dark blue
    },
    {
      id: 5,
      label: "Judging and",
      sublabel: "Prize Distributions",
      color: "#00CED1" // light blue/cyan
    }
  ];

  return (
    <div className="timeline-container">
      <div className="timeline-wrapper">
        <h2 className="timeline-title">Event Timeline</h2>
        <div className="timeline-arrow">
          {/* Timeline points */}
          {timelineData.map((item, index) => (
            <div key={item.id} className="timeline-point" style={{ top: `${(index / (timelineData.length - 1)) * 100}%` }}>
              <div className="point-circle"></div>
              <div className="point-line"></div>
              <div className="point-label">
                <div className="label-main">{item.label}</div>
                {item.sublabel && <div className="label-sub">{item.sublabel}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timeline; 