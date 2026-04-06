import { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { categoryColors, formatCurrency } from '../data/mockData';

const PER_PAGE = 10;

export default function TransactionList({ onAdd, onEdit, compact }) {
  const { state, dispatch } = useApp();
  const { transactions, filters, role } = state;
  const [page, setPage] = useState(1);
  const [exportOpen, setExportOpen] = useState(false);

  const allCats = useMemo(() => [...new Set(transactions.map(t => t.category))].sort(), [transactions]);

  const filtered = useMemo(() => {
    let r = [...transactions];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      r = r.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    if (filters.type !== 'all') r = r.filter(t => t.type === filters.type);
    if (filters.category !== 'all') r = r.filter(t => t.category === filters.category);
    r.sort((a, b) => {
      let c = 0;
      if (filters.sortBy === 'date') c = new Date(a.date) - new Date(b.date);
      else if (filters.sortBy === 'amount') c = a.amount - b.amount;
      else if (filters.sortBy === 'category') c = a.category.localeCompare(b.category);
      return filters.sortOrder === 'desc' ? -c : c;
    });
    return r;
  }, [transactions, filters]);

  const displayed = compact ? filtered.slice(0, 5) : filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const totalPages = Math.ceil(filtered.length / PER_PAGE);

  const handleSort = (field) => {
    if (filters.sortBy === field) dispatch({ type: 'SET_FILTER', key: 'sortOrder', value: filters.sortOrder === 'asc' ? 'desc' : 'asc' });
    else { dispatch({ type: 'SET_FILTER', key: 'sortBy', value: field }); dispatch({ type: 'SET_FILTER', key: 'sortOrder', value: 'desc' }); }
  };

  const sortArrow = (f) => filters.sortBy === f ? (filters.sortOrder === 'asc' ? ' ↑' : ' ↓') : '';

  const fmtDate = (d) => new Date(d).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

  const handleExport = (fmt) => {
    const data = filtered.map(t => ({ Date: t.date, Description: t.description, Category: t.category, Type: t.type, Amount: t.amount, Status: t.status }));
    let content, filename, mime;
    if (fmt === 'csv') { const h = Object.keys(data[0]).join(','); const rows = data.map(r => Object.values(r).join(',')); content = [h, ...rows].join('\n'); filename = 'transactions.csv'; mime = 'text/csv'; }
    else { content = JSON.stringify(data, null, 2); filename = 'transactions.json'; mime = 'application/json'; }
    const blob = new Blob([content], { type: mime }); const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click(); URL.revokeObjectURL(url); setExportOpen(false);
  };

  return (
    <div className="table-card">
      <div className="table-card-header">
        <span className="table-card-title">{compact ? 'Recent Transactions' : 'All Transactions'}</span>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {!compact && (
            <div className="export-dropdown">
              <button className="btn-outline" style={{ height: 32, padding: '0 12px', fontSize: 13 }} onClick={() => setExportOpen(!exportOpen)}>
                <span className="material-symbols-outlined" style={{ fontSize: 16, verticalAlign: 'middle', marginRight: 4 }}>download</span>Export
              </button>
              {exportOpen && <div className="export-menu"><button onClick={() => handleExport('csv')}>CSV</button><button onClick={() => handleExport('json')}>JSON</button></div>}
            </div>
          )}
          {compact && <span className="view-link" onClick={() => dispatch({ type: 'SET_TAB', payload: 'transactions' })}>View Ledger</span>}
          {!compact && role === 'admin' && <button className="btn-primary" style={{ height: 32, padding: '0 16px', fontSize: 13 }} onClick={onAdd}>+ Add</button>}
        </div>
      </div>

      {!compact && (
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--platinum)' }}>
          <div className="filters-row">
            <input className="search-box" placeholder="Search transactions..." value={filters.search}
              onChange={e => { dispatch({ type: 'SET_FILTER', key: 'search', value: e.target.value }); setPage(1); }} />
            {['all', 'income', 'expense'].map(t => (
              <button key={t} className={`filter-pill ${filters.type === t ? 'active' : ''}`}
                onClick={() => { dispatch({ type: 'SET_FILTER', key: 'type', value: t }); setPage(1); }}>
                {t === 'all' ? 'All' : t === 'income' ? 'Inbound' : 'Outbound'}
              </button>
            ))}
            <select className="filter-select" value={filters.category}
              onChange={e => { dispatch({ type: 'SET_FILTER', key: 'category', value: e.target.value }); setPage(1); }}>
              <option value="all">All Categories</option>
              {allCats.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            {(filters.search || filters.type !== 'all' || filters.category !== 'all') && (
              <button className="filter-pill" onClick={() => { dispatch({ type: 'RESET_FILTERS' }); setPage(1); }}>✕ Clear</button>
            )}
          </div>
        </div>
      )}

      {displayed.length === 0 ? (
        <div className="empty-state"><span className="material-symbols-outlined">search_off</span><h3>No transactions found</h3><p>Try adjusting your filters.</p></div>
      ) : (
        <>
          <table>
            <thead>
              <tr>
                <th className={filters.sortBy === 'date' ? 'sorted' : ''} onClick={() => handleSort('date')}>Date{sortArrow('date')}</th>
                <th>Description</th>
                <th className={filters.sortBy === 'category' ? 'sorted' : ''} onClick={() => handleSort('category')}>Category{sortArrow('category')}</th>
                <th>Status</th>
                <th className={filters.sortBy === 'amount' ? 'sorted' : ''} onClick={() => handleSort('amount')} style={{ textAlign: 'right' }}>Amount{sortArrow('amount')}</th>
                {role === 'admin' && !compact && <th style={{ textAlign: 'right' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {displayed.map(tx => (
                <tr key={tx.id}>
                  <td style={{ color: 'var(--slate)', whiteSpace: 'nowrap' }}>{fmtDate(tx.date)}</td>
                  <td className="td-merchant">{tx.description}</td>
                  <td>
                    <span className="category-badge">
                      <span style={{ width: 8, height: 8, borderRadius: 2, background: categoryColors[tx.category] || '#5306f9', display: 'inline-block' }} />
                      {tx.category}
                    </span>
                  </td>
                  <td><span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}><span className={`status-dot ${tx.status}`} />{tx.status}</span></td>
                  <td className={`td-amount ${tx.type === 'income' ? 'inbound' : 'outbound'}`}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </td>
                  {role === 'admin' && !compact && (
                    <td style={{ textAlign: 'right' }}>
                      <button className="btn-outline" style={{ height: 28, padding: '0 8px', fontSize: 12, marginRight: 4 }} onClick={() => onEdit(tx)}>
                        <span className="material-symbols-outlined" style={{ fontSize: 14 }}>edit</span>
                      </button>
                      <button className="btn-outline" style={{ height: 28, padding: '0 8px', fontSize: 12, color: 'var(--crimson)' }}
                        onClick={() => dispatch({ type: 'DELETE_TRANSACTION', payload: tx.id })}>
                        <span className="material-symbols-outlined" style={{ fontSize: 14 }}>delete</span>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {!compact && totalPages > 1 && (
            <div className="pagination">
              <div className="pagination-info">Showing {(page-1)*PER_PAGE+1}–{Math.min(page*PER_PAGE, filtered.length)} of {filtered.length}</div>
              <div className="pagination-btns">
                <button className="page-btn" disabled={page===1} onClick={() => setPage(p=>p-1)}>‹</button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                  let p; if (totalPages<=5) p=i+1; else if (page<=3) p=i+1; else if (page>=totalPages-2) p=totalPages-4+i; else p=page-2+i;
                  return <button key={p} className={`page-btn ${page===p?'active':''}`} onClick={() => setPage(p)}>{p}</button>;
                })}
                <button className="page-btn" disabled={page===totalPages} onClick={() => setPage(p=>p+1)}>›</button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
