import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { categoryColors, monthNames, formatCurrency, formatCurrencyShort } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="tooltip-label">{label}</div>
      {payload.map((p, i) => <div key={i} className="tooltip-value" style={{ color: i === 0 ? '#8792A2' : '#5306f9' }}>{p.name}: ₹{p.value?.toLocaleString('en-IN')}</div>)}
    </div>
  );
};

export default function Insights() {
  const { state } = useApp();
  const insights = useMemo(() => {
    const expenses = state.transactions.filter(t => t.type === 'expense');
    const incomes = state.transactions.filter(t => t.type === 'income');
    const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
    const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
    // Top category
    const catSpend = {};
    expenses.forEach(t => { catSpend[t.category] = (catSpend[t.category] || 0) + t.amount; });
    const topCat = Object.entries(catSpend).sort((a,b) => b[1]-a[1])[0];
    // Avg monthly
    const monthSpend = {};
    expenses.forEach(t => { const d = new Date(t.date); monthSpend[`${d.getFullYear()}-${d.getMonth()}`] = (monthSpend[`${d.getFullYear()}-${d.getMonth()}`] || 0) + t.amount; });
    const avgMonthly = Object.values(monthSpend).length ? Object.values(monthSpend).reduce((s,v)=>s+v,0) / Object.values(monthSpend).length : 0;
    // Savings rate
    const savingsRate = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100).toFixed(1) : 0;
    // Largest
    const largest = [...expenses].sort((a,b)=>b.amount-a.amount)[0];
    // Monthly comparison
    const monthlyData = {};
    state.transactions.forEach(t => {
      const d = new Date(t.date); const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      if (!monthlyData[key]) monthlyData[key] = { month: monthNames[d.getMonth()], income: 0, expense: 0 };
      if (t.type === 'income') monthlyData[key].income += t.amount; else monthlyData[key].expense += t.amount;
    });
    const comparison = Object.entries(monthlyData).sort((a,b)=>a[0].localeCompare(b[0])).map(([,v])=>v);
    // Top 5
    const top5 = Object.entries(catSpend).sort((a,b)=>b[1]-a[1]).slice(0, 5);
    const maxSpend = top5[0]?.[1] || 1;
    // Burn change
    const months = Object.entries(monthlyData).sort((a,b)=>a[0].localeCompare(b[0]));
    const last2 = months.slice(-2);
    const burnChange = last2.length === 2 && last2[0][1].expense > 0
      ? ((last2[1][1].expense - last2[0][1].expense) / last2[0][1].expense * 100).toFixed(0) : 0;

    return { topCat, avgMonthly, savingsRate, largest, comparison, top5, maxSpend, burnChange, totalInc, totalExp };
  }, [state.transactions]);

  if (!state.transactions.length) return (
    <div className="empty-state"><span className="material-symbols-outlined">lightbulb</span><h3>No insights yet</h3><p>Add transactions to generate insights.</p></div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div className="insights-headline">
        Your burn rate {Number(insights.burnChange) >= 0 ? 'increased' : 'decreased'} by {Math.abs(insights.burnChange)}% this month.
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-card-label">Highest Spending</div>
          <div className="insight-card-value">{insights.topCat?.[0] || 'N/A'}</div>
          <div className="insight-card-detail">{insights.topCat ? `${formatCurrency(insights.topCat[1])} total spent in this category` : 'No data'}</div>
          <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: '100%', background: categoryColors[insights.topCat?.[0]] || '#5306f9' }} /></div>
        </div>
        <div className="insight-card">
          <div className="insight-card-label">Savings Rate</div>
          <div className="insight-card-value">{insights.savingsRate}%</div>
          <div className="insight-card-detail">{Number(insights.savingsRate) >= 20 ? 'Excellent — above the recommended 20% threshold' : 'Below the recommended 20% — consider cutting expenses'}</div>
          <div className="progress-bar-track"><div className="progress-bar-fill" style={{ width: `${Math.min(insights.savingsRate, 100)}%`, background: Number(insights.savingsRate) >= 20 ? 'var(--emerald)' : 'var(--crimson)' }} /></div>
        </div>
        <div className="insight-card">
          <div className="insight-card-label">Avg Monthly Spending</div>
          <div className="insight-card-value">{formatCurrency(insights.avgMonthly)}</div>
          <div className="insight-card-detail">Average across all tracked months</div>
        </div>
        <div className="insight-card">
          <div className="insight-card-label">Largest Single Expense</div>
          <div className="insight-card-value">{insights.largest ? formatCurrency(insights.largest.amount) : 'N/A'}</div>
          <div className="insight-card-detail">{insights.largest?.description || ''} — {insights.largest?.category || ''}</div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        <div className="chart-card" style={{ flex: 1 }}>
          <div className="chart-card-header">
            <span className="chart-card-title">Monthly Delta</span>
            <span className="chart-period">Last vs Current</span>
          </div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights.comparison} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                <CartesianGrid stroke="#E5E7EB" strokeDasharray="0" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#8792A2', fontSize: 12, fontWeight: 600 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fill: '#8792A2', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={v => formatCurrencyShort(v)} width={55} />
                <Tooltip content={<ChartTooltip />} />
                <Bar dataKey="expense" name="Expense" fill="#E5E7EB" radius={[2,2,0,0]} />
                <Bar dataKey="income" name="Income" fill="#5306f9" radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card" style={{ flex: 1 }}>
          <div className="chart-card-header">
            <span className="chart-card-title">Top Merchants</span>
          </div>
          <div className="top-merchants-list">
            {insights.top5.map(([cat, amount], i) => (
              <div className="merchant-row" key={cat}>
                <span className="merchant-rank">{i + 1}</span>
                <div className="merchant-bar-wrap">
                  <div className="merchant-bar-bg">
                    <div className="merchant-bar-fill" style={{ width: `${(amount / insights.maxSpend) * 100}%` }} />
                    <div className="merchant-bar-text">
                      <span className="merchant-bar-name">{cat}</span>
                      <span className="merchant-bar-amount">{formatCurrency(amount)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
