"""
Stock ML Analysis Pipeline - Core Engine
"""

class StockMLAnalyzer:
    """ML Analysis Engine for Stock Fundamental Analysis"""

    def __init__(self):
        self.thresholds = {
            'debt_to_equity_excellent': 0.1,
            'debt_to_equity_good': 0.5,
            'roi_good': 12,
            'profit_margin_good': 15,
            'pe_ratio_undervalued': 20,
            'revenue_growth_good': 8
        }

    def analyze_company(self, ticker, company_data):
        """Main analysis function"""
        print(f"\n{'='*70}")
        print(f"📊 ANALYZING: {company_data.get('company_name', ticker)}")
        print(f"{'='*70}")

        pros = self._get_pros(company_data)
        cons = self._get_cons(company_data)
        score = self._calculate_score(pros, cons)
        recommendation = self._get_recommendation(score)

        print(f"\n✅ PROS (Strengths):")
        print("-" * 70)
        for pro in pros:
            print(f"   {pro}")

        print(f"\n❌ CONS (Weaknesses):")
        print("-" * 70)
        for con in cons:
            print(f"   {con}")

        print(f"\n📈 Analysis Score: {score:.2f}/100")
        print(f"💡 Recommendation: {recommendation}")
        print(f"{'='*70}\n")

        return {
            'ticker': ticker,
            'score': score,
            'pros': pros,
            'cons': cons,
            'recommendation': recommendation
        }

    def _get_pros(self, data):
        """Extract positive factors"""
        pros = []

        if data.get('revenue_growth', 0) > self.thresholds['revenue_growth_good']:
            pros.append(f"✓ Strong Revenue Growth: +{data['revenue_growth']:.1f}% YoY")

        if data.get('profit_margin', 0) > self.thresholds['profit_margin_good']:
            pros.append(f"✓ Healthy Profit Margins: {data['profit_margin']:.1f}%")

        dte = data.get('debt_to_equity', 0)
        if dte < self.thresholds['debt_to_equity_excellent']:
            pros.append(f"✓ Excellent Financial Health: D/E {dte:.2f}")

        if data.get('roi_percentage', 0) > self.thresholds['roi_good']:
            pros.append(f"✓ Strong ROI: {data['roi_percentage']:.1f}%")

        return pros if pros else ["✓ Basic stability maintained"]

    def _get_cons(self, data):
        """Extract risk factors"""
        cons = []

        dte = data.get('debt_to_equity', 0)
        if dte > self.thresholds['debt_to_equity_good']:
            cons.append(f"✗ High Leverage: D/E {dte:.2f}")

        if data.get('profit_margin', 0) < 10:
            cons.append(f"✗ Low Profit Margins: {data['profit_margin']:.1f}%")

        if data.get('revenue_growth', 0) < 5:
            cons.append(f"✗ Slowing Growth: +{data['revenue_growth']:.1f}%")

        return cons if cons else ["✗ Market competition remains"]

    def _calculate_score(self, pros, cons):
        """Calculate final analysis score (0-100)"""
        base_score = 50
        score = base_score + (len(pros) * 7) + (len(cons) * -5)
        return max(0, min(100, score))

    def _get_recommendation(self, score):
        """Get BUY/HOLD/SELL recommendation"""
        if score >= 75:
            return "🟢 BUY (Strong Fundamentals)"
        elif score >= 55:
            return "🟡 HOLD (Fair Valuation)"
        else:
            return "🔴 SELL (Weak Fundamentals)"


def main():
    """Main execution"""
    companies = [
        {
            'ticker': 'RELIANCE',
            'company_name': 'Reliance Industries Limited',
            'revenue_growth': 12.5,
            'profit_margin': 18.3,
            'debt_to_equity': 0.08,
            'roi_percentage': 15.3,
        },
        {
            'ticker': 'TCS',
            'company_name': 'Tata Consultancy Services',
            'revenue_growth': 9.2,
            'profit_margin': 20.3,
            'debt_to_equity': 0.12,
            'roi_percentage': 18.7,
        }
    ]

    analyzer = StockMLAnalyzer()
    for company in companies:
        analyzer.analyze_company(company['ticker'], company)


if __name__ == "__main__":
    main()
