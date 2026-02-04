import { MonthlyBudgetResult } from '../logic/monthlyBudgetCalculations';
interface Props { result: MonthlyBudgetResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Monthly Budget Balance</h2>
        <div className="hero-number">{fmt(result.balanceLow)} &ndash; {fmt(result.balanceHigh)}</div>
        <div className="hero-label">Estimated remaining balance after expenses and savings</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.totalExpensesLow)}</div><div className="stat-label">Expenses Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgBalance)}</div><div className="stat-label">Midpoint Balance</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.discretionaryHigh)}</div><div className="stat-label">Discretionary High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not financial advice.</p>
    </div>);
}
