import { useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../data/mockData';

export default function SummaryCards() {
  const { state } = useApp();
  const stats = useMemo(() => {
    const txs = state.transactions;
    const totalIncome = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const totalExpense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const balance = totalIncome - totalExpense;
    // 30-day calc
    const now = new Date();
    const d30 = new Date(now - 30 * 86400000);
    const recent = txs.filter(t => new Date(t.date) >= d30);
    const inc30 = recent.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const exp30 = recent.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    // prior 30 days
    const d60 = new Date(now - 60 * 86400000);
    const prior = txs.filter(t => { const d = new Date(t.date); return d >= d60 && d < d30; });
    const pInc = prior.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const pExp = prior.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const pBal = pInc - pExp;
    const balChange = pBal !== 0 ? ((balance - pBal) / Math.abs(pBal) * 100).toFixed(1) : 0;
    const incChange = pInc !== 0 ? ((inc30 - pInc) / pInc * 100).toFixed(1) : 0;
    const expChange = pExp !== 0 ? ((exp30 - pExp) / pExp * 100).toFixed(1) : 0;
    return { balance, inc30, exp30, balChange, incChange, expChange };
  }, [state.transactions]);

  return (
    <div className="metric-grid">
      <div className="metric-card">
        <span className="metric-label">Total Balance</span>
        <div className="metric-row">
          <span className="metric-value lg">{formatCurrency(stats.balance)}</span>
          <span className={`trend-badge ${Number(stats.balChange) >= 0 ? 'positive' : 'negative'}`}>
            {Number(stats.balChange) >= 0 ? '+' : ''}{stats.balChange}%
          </span>
        </div>
      </div>
      <div className="metric-card">
        <span className="metric-label">Inbound (30D)</span>
        <div className="metric-row">
          <span className="metric-value md">{formatCurrency(stats.inc30)}</span>
          <span className={`trend-text ${Number(stats.incChange) >= 0 ? 'positive' : 'negative'}`}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, marginRight: 2 }}>
              {Number(stats.incChange) >= 0 ? 'arrow_upward' : 'arrow_downward'}
            </span>
            {Math.abs(Number(stats.incChange))}%
          </span>
        </div>
      </div>
      <div className="metric-card">
        <span className="metric-label">Outbound (30D)</span>
        <div className="metric-row">
          <span className="metric-value md">{formatCurrency(stats.exp30)}</span>
          <span className={`trend-text ${Number(stats.expChange) <= 0 ? 'positive' : 'negative'}`}>
            <span className="material-symbols-outlined" style={{ fontSize: 16, marginRight: 2 }}>
              {Number(stats.expChange) >= 0 ? 'arrow_upward' : 'arrow_downward'}
            </span>
            {Math.abs(Number(stats.expChange))}%
          </span>
        </div>
      </div>
    </div>
  );
}
