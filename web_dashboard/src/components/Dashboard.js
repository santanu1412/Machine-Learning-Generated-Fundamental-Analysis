import React from 'react';
import './Dashboard.css';

const Dashboard = ({ companies, onSelectCompany }) => {
  const buyCount = companies.filter(c => c.recommendation === 'BUY').length;
  const holdCount = companies.filter(c => c.recommendation === 'HOLD').length;
  const sellCount = companies.filter(c => c.recommendation === 'SELL').length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Market Overview</h2>
        <p>Real-time analysis of {companies.length} leading Indian stocks</p>
      </div>

      <div className="stats-container">
        <div className="stat-card buy">
          <div className="stat-number">{buyCount}</div>
          <div className="stat-label">🟢 BUY Signals</div>
        </div>
        <div className="stat-card hold">
          <div className="stat-number">{holdCount}</div>
          <div className="stat-label">🟡 HOLD Signals</div>
        </div>
        <div className="stat-card sell">
          <div className="stat-number">{sellCount}</div>
          <div className="stat-label">🔴 SELL Signals</div>
        </div>
        <div className="stat-card avg">
          <div className="stat-number">{(companies.reduce((a, c) => a + c.score, 0) / companies.length).toFixed(1)}</div>
          <div className="stat-label">📊 Avg Score</div>
        </div>
      </div>

      <div className="companies-grid">
        {companies.map(company => (
          <div 
            key={company.id}
            className={`company-card recommendation-${company.recommendation.toLowerCase()}`}
            onClick={() => onSelectCompany(company)}
          >
            <div className="card-header">
              <div className="company-emoji">{company.image}</div>
              <div className="company-info">
                <h3>{company.name}</h3>
                <span className="ticker">{company.ticker}</span>
              </div>
              <div className="recommendation-badge">
                {company.recommendation === 'BUY' && '🟢'}
                {company.recommendation === 'HOLD' && '🟡'}
                {company.recommendation === 'SELL' && '🔴'}
              </div>
            </div>

            <div className="card-body">
              <div className="score-circle">
                <div className="score-value">{company.score}</div>
                <div className="score-label">/100</div>
              </div>

              <div className="metrics">
                <div className="metric">
                  <span className="metric-label">P/E</span>
                  <span className="metric-value">{company.pe}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">D/E</span>
                  <span className="metric-value">{company.debt_equity.toFixed(2)}</span>
                </div>
                <div className="metric">
                  <span className="metric-label">ROI</span>
                  <span className="metric-value">{company.roi}%</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Growth</span>
                  <span className="metric-value">{company.revenue_growth}%</span>
                </div>
              </div>

              <div className="sector">
                <span className="sector-badge">{company.sector}</span>
              </div>
            </div>

            <div className="card-footer">
              <button className="view-btn">View Analysis →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
