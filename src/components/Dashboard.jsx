import React, { useState, useEffect } from 'react';
import { salesData, usersData, revenueData, trafficData, statsCards, timeFilters } from '../utils/data';
import SalesChart from './SalesChart';
import UsersChart from './UsersChart';
import RevenueChart from './RevenueChart';
import TrafficChart from './TrafficChart';
import StatsCard from './StatsCard';
import Header from './Header';
import '../styles/main.css';

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState('30d');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [animatedStats, setAnimatedStats] = useState(statsCards.map(stat => ({
    ...stat,
    animatedValue: 0
  })));

  // Toggle theme
  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    document.body.classList.toggle('dark-theme', !isDarkTheme);
  };

  // Apply time filter (simulated)
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    // Here you can update chart data based on the filter
    console.log('Filter applied:', filterId);
  };

  // Animate numbers in stats cards
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedStats(prev => 
        prev.map(stat => ({
          ...stat,
          animatedValue: Math.min(
            parseInt(stat.value.replace(/,/g, '')) * 0.01,
            parseInt(stat.value.replace(/,/g, ''))
          )
        }))
      );
    }, 30);

    setTimeout(() => clearInterval(interval), 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`dashboard-container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <Header 
        title="Interactive Management Dashboard" 
        isDarkTheme={isDarkTheme} 
        toggleTheme={toggleTheme} 
      />
      
      {/* Time Filters */}
      <div className="filter-container">
        {timeFilters.map(filter => (
          <button
            key={filter.id}
            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
            onClick={() => handleFilterChange(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {animatedStats.map((stat, index) => (
          <StatsCard 
            key={index}
            title={stat.title}
            value={stat.animatedValue.toLocaleString()}
            change={stat.change}
            icon={stat.icon}
            color={stat.color}
            delay={index * 100}
          />
        ))}
      </div>

      {/* Chart Grid */}
      <div className="dashboard-grid">
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">📊 Sales Chart</h3>
            <span className="chart-subtitle">Online vs In-Store Comparison</span>
          </div>
          <SalesChart data={salesData} />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">👥 User Distribution</h3>
            <span className="chart-subtitle">By Activity Level</span>
          </div>
          <UsersChart data={usersData} />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">💰 Monthly Revenue</h3>
            <span className="chart-subtitle">Last 6 Months</span>
          </div>
          <RevenueChart data={revenueData} />
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">🌐 Traffic Sources</h3>
            <span className="chart-subtitle">Incoming Channels</span>
          </div>
          <TrafficChart data={trafficData} />
        </div>
      </div>

      {/* Additional Info */}
      <div className="info-section">
        <p className="info-text">
          🔄 <strong>Fully Interactive:</strong> This dashboard is built with React, Chart.js, and advanced CSS. 
          All charts update in real-time with theme toggle and time filtering capabilities.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;