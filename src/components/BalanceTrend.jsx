import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { monthNames, formatCurrencyShort } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="tooltip-label">{label}</div>
      {payload.map((p, i) => (
        <div key={i} className="tooltip-value" style={{ color: i === 0 ? '#fff' : p.color }}>
          {p.name}: ₹{p.value?.toLocaleString('en-IN')}
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrend() {
  const { state } = useApp();
  const data = useMemo(() => {
    const map = {};
    state.transactions.forEach(tx => {
      const d = new Date(tx.date);
      const key = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`;
      if (!map[key]) map[key] = { month: monthNames[d.getMonth()], income: 0, expense: 0 };
      if (tx.type === 'income') map[key].income += tx.amount;
      else map[key].expense += tx.amount;
    });
    const sorted = Object.entries(map).sort((a,b) => a[0].localeCompare(b[0]));
    let bal = 0;
    return sorted.map(([,v]) => { bal += v.income - v.expense; return { ...v, balance: bal }; });
  }, [state.transactions]);

  if (!data.length) return (
    <div className="chart-card"><div className="empty-state"><span className="material-symbols-outlined">show_chart</span><h3>No data</h3><p>Add transactions to see trends.</p></div></div>
  );

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <span className="chart-card-title">Balance Velocity</span>
        <span className="chart-period">6 Months</span>
      </div>
      <div className="chart-body">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#5306f9" stopOpacity={0.15} />
                <stop offset="100%" stopColor="#5306f9" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#E5E7EB" strokeDasharray="0" vertical={false} />
            <XAxis dataKey="month" tick={{ fill: '#8792A2', fontSize: 12, fontWeight: 600 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#8792A2', fontSize: 12 }} tickLine={false} axisLine={false} tickFormatter={v => formatCurrencyShort(v)} width={55} />
            <Tooltip content={<ChartTooltip />} />
            <Area type="linear" dataKey="balance" name="Balance" stroke="#5306f9" fill="url(#balGrad)" strokeWidth={2} dot={{ r: 3, fill: '#5306f9', strokeWidth: 0 }} activeDot={{ r: 5, fill: '#fff', stroke: '#5306f9', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
