export interface MonthlyBudgetInput {
    monthlyIncome: number;
    fixedExpenses: number;
    variableExpenses: 'low' | 'moderate' | 'high';
    savingsTarget: 'minimal' | 'moderate' | 'aggressive';
}

export interface MonthlyBudgetResult {
    balanceLow: number;
    balanceHigh: number;
    totalExpensesLow: number;
    totalExpensesHigh: number;
    discretionaryLow: number;
    discretionaryHigh: number;
    avgBalance: number;
}

export function calculateMonthlyBudget(input: MonthlyBudgetInput): MonthlyBudgetResult {
    const variableRanges = {
        low: { low: 0.15, high: 0.25 },
        moderate: { low: 0.25, high: 0.40 },
        high: { low: 0.40, high: 0.55 },
    } as const;

    const savingsRates = {
        minimal: { low: 0.05, high: 0.10 },
        moderate: { low: 0.10, high: 0.20 },
        aggressive: { low: 0.20, high: 0.30 },
    } as const;

    const varRange = variableRanges[input.variableExpenses];
    const savRange = savingsRates[input.savingsTarget];

    const variableLow = Math.round(input.monthlyIncome * varRange.low);
    const variableHigh = Math.round(input.monthlyIncome * varRange.high);

    const savingsLow = Math.round(input.monthlyIncome * savRange.low);
    const savingsHigh = Math.round(input.monthlyIncome * savRange.high);

    const totalExpensesLow = input.fixedExpenses + variableLow + savingsLow;
    const totalExpensesHigh = input.fixedExpenses + variableHigh + savingsHigh;

    const balanceLow = input.monthlyIncome - totalExpensesHigh;
    const balanceHigh = input.monthlyIncome - totalExpensesLow;

    const discretionaryLow = Math.max(0, balanceLow);
    const discretionaryHigh = Math.max(0, balanceHigh);

    const avgBalance = Math.round((balanceLow + balanceHigh) / 2);

    return { balanceLow, balanceHigh, totalExpensesLow, totalExpensesHigh, discretionaryLow, discretionaryHigh, avgBalance };
}
