import React from 'react';
import './CompanyAnalysis.css';

const CompanyAnalysis = ({ company, onBack }) => {
  return (
    <div className="company-analysis">
      <button className="back-button" onClick={onBack}>
        ← Back to Dashboard
      </button>

      <div className="analysis-header">
        <div className="header-top">
          <h2>{company.name}</h2>
          <div className="ticker-badge">{company.ticker}</div>
        </div>
        <p className="sector-text">{company.sector}</p>
      </div>

      <div className="metrics-grid">
        <div className="metric-card">
          <h3>Overall Score</h3>
          <div className={`score-display ${company.score >= 75 ? 'high' : company.score >= 55 ? 'medium' : 'low'}`}>
            {company.score.toFixed(1)}
            <span>/100</span>
          </div>
          <p className="recommendation">
            {company.recommendation === 'BUY' && '🟢 BUY - Strong Buy'}
            {company.recommendation === 'HOLD' && '🟡 HOLD - Fair Value'}
            {company.recommendation === 'SELL' && '🔴 SELL - Sell'}
          </p>
        </div>

        <div className="metric-card">
          <h3>P/E Ratio</h3>
          <div className="metric-value">{company.pe}</div>
          <p className="metric-desc">Price to Earnings</p>
        </div>

        <div className="metric-card">
          <h3>D/E Ratio</h3>
          <div className={`metric-value ${company.debt_equity < 0.1 ? 'excellent' : company.debt_equity < 0.5 ? 'good' : 'risky'}`}>
            {company.debt_equity.toFixed(2)}
          </div>
          <p className="metric-desc">Debt to Equity</p>
        </div>

        <div className="metric-card">
          <h3>ROI</h3>
          <div className="metric-value">{company.roi}%</div>
          <p className="metric-desc">Return on Investment</p>
        </div>

        <div className="metric-card">
          <h3>Revenue Growth</h3>
          <div className="metric-value">{company.revenue_growth}%</div>
          <p className="metric-desc">YoY Growth Rate</p>
        </div>
      </div>

      <div className="analysis-section">
        <h3 className="section-title">✅ Strengths (PROS)</h3>
        <ul className="pros-list">
          {company.pros.map((pro, idx) => (
            <li key={idx} className="pro-item">
              <span className="pro-badge">✓</span>
              {pro}
            </li>
          ))}
        </ul>
      </div>

      <div className="analysis-section">
        <h3 className="section-title">❌ Weaknesses (CONS)</h3>
        <ul className="cons-list">
          {company.cons.map((con, idx) => (
            <li key={idx} className="con-item">
              <span className="con-badge">✗</span>
              {con}
            </li>
          ))}
        </ul>
      </div>

      <div className="recommendation-box">
        <h3>Final Recommendation</h3>
        <div className={`recommendation-content ${company.recommendation.toLowerCase()}`}>
          <div className="recommendation-emoji">
            {company.recommendation === 'BUY' && '🟢'}
            {company.recommendation === 'HOLD' && '🟡'}
            {company.recommendation === 'SELL' && '🔴'}
          </div>
          <div className="recommendation-text">
            <h2>{company.recommendation}</h2>
            <p>
              {company.recommendation === 'BUY' && 'Strong fundamentals warrant a BUY recommendation'}
              {company.recommendation === 'HOLD' && 'Fair valuation suggests a HOLD position'}
              {company.recommendation === 'SELL' && 'Weak fundamentals warrant a SELL recommendation'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyAnalysis;
