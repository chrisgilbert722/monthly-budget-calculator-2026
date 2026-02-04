import { MonthlyBudgetResult, MonthlyBudgetInput } from '../logic/monthlyBudgetCalculations';
interface Props { result: MonthlyBudgetResult; inputs: MonthlyBudgetInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const varLabels = { low: 'Low', moderate: 'Moderate', high: 'High' } as const;
    const savLabels = { minimal: 'Minimal (5–10%)', moderate: 'Moderate (10–20%)', aggressive: 'Aggressive (20–30%)' } as const;
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Monthly Income</td><td style={{ textAlign: 'right' }}>{fmt(inputs.monthlyIncome)}</td></tr>
        <tr><td>Fixed Expenses</td><td style={{ textAlign: 'right' }}>{fmt(inputs.fixedExpenses)}</td></tr>
        <tr><td>Variable Expenses</td><td style={{ textAlign: 'right' }}>{varLabels[inputs.variableExpenses]}</td></tr>
        <tr><td>Savings Target</td><td style={{ textAlign: 'right' }}>{savLabels[inputs.savingsTarget]}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Total Expenses</td><td style={{ textAlign: 'right' }}>{fmt(result.totalExpensesLow)} &ndash; {fmt(result.totalExpensesHigh)}</td></tr>
        <tr><td>Discretionary Range</td><td style={{ textAlign: 'right' }}>{fmt(result.discretionaryLow)} &ndash; {fmt(result.discretionaryHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Budget Balance</td><td style={{ textAlign: 'right' }}>{fmt(result.balanceLow)} &ndash; {fmt(result.balanceHigh)}</td></tr>
        </tbody></table></div>);
}
