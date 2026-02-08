import React from 'react';

const StatsCard = ({ title, value, change, icon, color, delay }) => {
  const isPositive = change.includes('+');
  
  return (
    <div 
      className="stat-card"
      style={{
        animationDelay: `${delay}ms`,
        borderLeft: `4px solid ${color}`
      }}
    >
      <div className="stat-header">
        <span className="stat-icon" style={{ fontSize: '1.5rem' }}>
          {icon}
        </span>
        <h3 className="stat-title">{title}</h3>
      </div>
      <div className="stat-value" style={{ color }}>
        {value}
      </div>
      <div className="stat-change" style={{ color: isPositive ? '#10b981' : '#ef4444' }}>
        <span className="change-arrow">
          {isPositive ? '↗' : '↘'}
        </span>
        {change} from last month
      </div>
    </div>
  );
};

export default StatsCard;