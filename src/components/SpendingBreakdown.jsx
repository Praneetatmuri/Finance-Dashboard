import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { categoryColors, formatCurrencyShort } from '../data/mockData';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const ChartTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <div className="tooltip-label">{payload[0].name}</div>
      <div className="tooltip-value">₹{payload[0].value?.toLocaleString('en-IN')} ({payload[0].payload.pct}%)</div>
    </div>
  );
};

export default function SpendingBreakdown() {
  const { state } = useApp();
  const { pieData, total } = useMemo(() => {
    const map = {};
    state.transactions.filter(t => t.type === 'expense').forEach(t => { map[t.category] = (map[t.category] || 0) + t.amount; });
    const total = Object.values(map).reduce((s, v) => s + v, 0);
    const pieData = Object.entries(map).map(([name, value]) => ({
      name, value, pct: total > 0 ? Math.round(value / total * 100) : 0,
      color: categoryColors[name] || '#5306f9'
    })).sort((a, b) => b.value - a.value).slice(0, 5);
    return { pieData, total };
  }, [state.transactions]);

  if (!pieData.length) return (
    <div className="chart-card"><div className="empty-state"><span className="material-symbols-outlined">donut_large</span><h3>No expenses</h3><p>Add expenses to see breakdown.</p></div></div>
  );

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <span className="chart-card-title">Top Outflows</span>
      </div>
      <div className="chart-body" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value" animationDuration={600}>
              {pieData.map((e, i) => <Cell key={i} fill={e.color} stroke="transparent" />)}
            </Pie>
            <Tooltip content={<ChartTooltip />} />
            <text x="50%" y="46%" textAnchor="middle" fill="#8792A2" fontSize={12} fontWeight={600} style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>TOTAL</text>
            <text x="50%" y="56%" textAnchor="middle" fill="#0A0F1C" fontSize={20} fontWeight={700} fontFamily="Space Grotesk">{formatCurrencyShort(total)}</text>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="donut-legend">
        {pieData.map(item => (
          <div className="legend-item" key={item.name}>
            <div className="legend-left">
              <div className="legend-dot" style={{ background: item.color }} />
              <span className="legend-name">{item.name}</span>
            </div>
            <span className="legend-pct">{item.pct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
