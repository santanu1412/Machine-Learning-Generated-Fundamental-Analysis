# 🚀 Quick Start Guide

Get your Stock ML Analysis system running in **5 minutes**.

## Prerequisites

- Python 3.8+
- Node.js 14+
- MySQL (optional, for database)

## One-Command Setup (Mac/Linux)

```bash
chmod +x setup.sh
./setup.sh
```

## Step-by-Step Setup

### 1. Python Backend

```bash
# Create virtual environment
python -m venv venv

# Activate it
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate     # Windows

# Install dependencies
pip install -r requirements.txt

# Run ML analysis
cd data_pipeline
python ml_analyzer.py
```

**Expected Output:**
```
✅ PROS (Strengths):
   ✓ Strong Revenue Growth: +12.5% YoY
   ✓ Healthy Profit Margins: 18.3%

❌ CONS (Weaknesses):
   ✗ Exposed to Crude Oil Price Volatility

📈 Analysis Score: 85.50/100
💡 Recommendation: 🟢 BUY (Strong Fundamentals)
```

### 2. React Frontend

```bash
cd web_dashboard
npm install
npm start
```

Browser opens at: http://localhost:3000

### 3. View Dashboard

- Beautiful gradient header
- Company cards with scores
- Click card for detailed analysis
- Green/Orange/Red badges for recommendations

## 📁 What You Have

**Backend:**
- `ml_analyzer.py` - ML analysis engine
- `data_fetcher.py` - Data fetching
- `config.py` - Configuration

**Frontend:**
- `App.js` - Main component
- `Dashboard.js` - List view
- `CompanyAnalysis.js` - Detail view

**Database:**
- `ml_schema.sql` - Table structure
- `sample_data.json` - Sample output

## 🔧 Common Tasks

### Add New ML Rule

Edit `data_pipeline/ml_analyzer.py`, method `_get_pros()`:

```python
if data.get('dividend_yield', 0) > 5:
    pros.append(f"✓ Strong Dividend: {yield}%")
```

### Add New Stock

Edit `data_pipeline/ml_analyzer.py`, list `companies`:

```python
{
    'ticker': 'NEWSTOCK',
    'company_name': 'New Company',
    'revenue_growth': 10.5,
    # ... other metrics
}
```

### Change Colors

Edit `web_dashboard/src/App.css`:

```css
.App-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| ModuleNotFoundError | `pip install -r requirements.txt` |
| npm: command not found | Install Node.js from nodejs.org |
| Port 3000 in use | `PORT=3001 npm start` |
| MySQL connection error | Check credentials in .env |

## ✅ Verification

- [ ] Backend runs without errors
- [ ] Frontend displays dashboard
- [ ] Company cards visible
- [ ] Click card shows details
- [ ] Scores calculated
- [ ] All files present

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `FINAL-SETUP-GUIDE.md` - Detailed setup
- `PROJECT_STRUCTURE.md` - File layout
- Code comments - Inline explanations

---

**Everything works!** Ready to submit? 🎉
