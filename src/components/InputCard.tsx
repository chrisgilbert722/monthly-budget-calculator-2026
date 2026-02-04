import { MonthlyBudgetInput } from '../logic/monthlyBudgetCalculations';
interface Props { inputs: MonthlyBudgetInput; setInputs: (v: MonthlyBudgetInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: field === 'monthlyIncome' || field === 'fixedExpenses' ? Number(value) : value });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Monthly Income ($)</label><input type="number" min="1000" max="50000" step="500" value={inputs.monthlyIncome} onChange={e => u('monthlyIncome', e.target.value)} /></div>
            <div className="input-group"><label>Fixed Expenses ($)</label><input type="number" min="0" max="30000" step="100" value={inputs.fixedExpenses} onChange={e => u('fixedExpenses', e.target.value)} /></div>
            <div className="input-group"><label>Variable Expenses Level</label><select value={inputs.variableExpenses} onChange={e => u('variableExpenses', e.target.value)}><option value="low">Low</option><option value="moderate">Moderate</option><option value="high">High</option></select></div>
            <div className="input-group"><label>Savings Target</label><select value={inputs.savingsTarget} onChange={e => u('savingsTarget', e.target.value)}><option value="minimal">Minimal (5–10%)</option><option value="moderate">Moderate (10–20%)</option><option value="aggressive">Aggressive (20–30%)</option></select></div>
        </div></div>);
}
