# 📊 Stock ML Analysis Project

**A Full-Stack Web Application combining Fundamental Stock Analysis with Machine Learning**

**Author:** Santanu Raj  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

## 🎯 Project Overview

This project bridges **Fundamental Stock Analysis** with **Machine Learning** to provide data-driven investment recommendations for Indian stock market investors.

## ✨ Key Features

- ✅ Automated fundamental analysis of Indian stocks
- ✅ ML-based pro/con extraction from financial metrics
- ✅ Real-time dashboard with interactive company analysis
- ✅ Rule-based scoring system (0-100 scale)
- ✅ Beautiful React frontend with responsive design
- ✅ Production-ready Python backend

## 🚀 Quick Start (3 Steps)

### Step 1: Backend
```bash
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cd data_pipeline && python ml_analyzer.py
```

### Step 2: Frontend
```bash
cd web_dashboard
npm install
npm start
```

### Step 3: View Dashboard
Open http://localhost:3000 and see the analysis!

## 📁 Project Structure

```
Stock-ML-Analysis-Project/
├── data_pipeline/          # Python ML backend
├── web_dashboard/          # React frontend
├── database/               # Database schema
├── docs/                   # Documentation
├── README.md               # This file
└── requirements.txt        # Python dependencies
```

## 🏗️ Architecture

**Backend (Python):** ML analysis engine with threshold-based rules  
**Frontend (React):** Interactive dashboard with company cards  
**Database:** MySQL with JSON column design  

## 📚 Documentation

- **README.md** - Main documentation
- **QUICKSTART.md** - Fast setup guide  
- **FINAL-SETUP-GUIDE.md** - Detailed instructions
- **PROJECT_STRUCTURE.md** - File organization

## 🎓 ML Logic Explained

The system analyzes financial metrics against thresholds:

```python
if debt_to_equity < 0.1:
    pros.append("Excellent Financial Health")
elif debt_to_equity > 0.5:
    cons.append("High Leverage Risk")
```

## 🔧 Configuration

All settings in `data_pipeline/config.py`:

```python
ML_THRESHOLDS = {
    'debt_to_equity_excellent': 0.1,
    'roi_good': 12,
    'profit_margin_good': 15,
    # ... more thresholds
}
```

## 📊 Example Output

```
✅ PROS:
   ✓ Strong Revenue Growth: +12.5% YoY
   ✓ Excellent Financial Health: D/E 0.08

❌ CONS:
   ✗ Exposed to Crude Oil Volatility

📈 Score: 85.50/100
💡 Recommendation: 🟢 BUY
```

## 🆘 Troubleshooting

**Python error?** → `pip install -r requirements.txt`  
**Node error?** → Install Node.js from nodejs.org  
**Port 3000 used?** → `PORT=3001 npm start`

## 📄 License

This project is licensed under the MIT License.

---

**Ready to analyze stocks with AI!** 🚀
