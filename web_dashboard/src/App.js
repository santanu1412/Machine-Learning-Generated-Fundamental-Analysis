import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import CompanyAnalysis from './components/CompanyAnalysis';
import './App.css';

function App() {
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setCompanies([
        {
          id: 1,
          ticker: 'RELIANCE',
          name: 'Reliance Industries',
          sector: 'Energy',
          score: 85.5,
          recommendation: 'BUY',
          pe: 22.5,
          debt_equity: 0.08,
          roi: 15.3,
          revenue_growth: 12.5,
          image: '🏢',
          pros: [
            'Strong Revenue Growth: +12.5% YoY',
            'Healthy Profit Margins: 18.3%',
            'Excellent Financial Health: D/E 0.08',
            'Strong ROI: 15.3%',
            'Fair Valuation: P/E 22.5'
          ],
          cons: [
            'High Capital Intensity',
            'Exposed to Crude Oil Volatility',
            'Limited International Presence'
          ]
        },
        {
          id: 2,
          ticker: 'TCS',
          name: 'Tata Consultancy Services',
          sector: 'IT Services',
          score: 78.2,
          recommendation: 'HOLD',
          pe: 28.5,
          debt_equity: 0.12,
          roi: 18.7,
          revenue_growth: 9.2,
          image: '💻',
          pros: [
            'Recurring Revenue Model',
            'Strong Profit Margins: 20.3%',
            'Low Debt Levels',
            'Global Client Base',
            'High ROI: 18.7%'
          ],
          cons: [
            'High Competition',
            'Currency Risk: 70% Foreign Revenue',
            'Higher PE Ratio: 28.5x',
            'Dependent on Client Cycles'
          ]
        },
        {
          id: 3,
          ticker: 'INFY',
          name: 'Infosys Limited',
          sector: 'IT Services',
          score: 72.1,
          recommendation: 'HOLD',
          pe: 35.2,
          debt_equity: 0.18,
          roi: 14.2,
          revenue_growth: 8.5,
          image: '🔧',
          pros: [
            'Strong Global Presence',
            'Good Profit Margins',
            'Stable Cash Flow',
            'Consistent Dividend'
          ],
          cons: [
            'Expensive Valuation',
            'Slowing Growth Rate',
            'Increased Competition'
          ]
        },
        {
          id: 4,
          ticker: 'HDFC',
          name: 'HDFC Bank',
          sector: 'Banking',
          score: 88.3,
          recommendation: 'BUY',
          pe: 20.5,
          debt_equity: 0.05,
          roi: 16.8,
          revenue_growth: 18.2,
          image: '🏦',
          pros: [
            'Exceptional Growth: +18.2% YoY',
            'Lowest D/E Ratio: 0.05',
            'Strong Profitability',
            'Market Leader',
            'High Dividend Yield: 2.8%'
          ],
          cons: [
            'Market Saturation',
            'Interest Rate Sensitivity',
            'Regulatory Changes'
          ]
        }
      ]);
      setLoading(false);
    }, 500);
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <div className="logo">📊</div>
          <div>
            <h1>Stock ML Analysis Dashboard</h1>
            <p>AI-Powered Fundamental Analysis & Smart Recommendations</p>
          </div>
        </div>
      </header>

      <main className="App-main">
        {loading ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading market analysis...</p>
          </div>
        ) : selectedCompany ? (
          <CompanyAnalysis 
            company={selectedCompany}
            onBack={() => setSelectedCompany(null)}
          />
        ) : (
          <Dashboard 
            companies={companies}
            onSelectCompany={setSelectedCompany}
          />
        )}
      </main>

      <footer className="App-footer">
        <p>© 2026 Stock ML Analysis | Real-time Fundamental Analysis</p>
      </footer>
    </div>
  );
}

export default App;
