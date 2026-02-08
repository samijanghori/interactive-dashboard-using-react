import React from 'react';

const ChartCard = ({ title, subtitle, children, icon }) => {
  return (
    <div className="chart-card">
      <div className="chart-header">
        <div className="chart-title-wrapper">
          <span className="chart-icon" style={{ marginLeft: '10px' }}>
            {icon}
          </span>
          <div>
            <h3 className="chart-title">{title}</h3>
            {subtitle && <p className="chart-subtitle">{subtitle}</p>}
          </div>
        </div>
        <button className="chart-menu-btn">
          <span>⋯</span>
        </button>
      </div>
      <div className="chart-container">
        {children}
      </div>
      <div className="chart-footer">
        <span className="update-time">Updated just now</span>
        <button className="export-btn">Export</button>
      </div>
    </div>
  );
};

export default ChartCard;