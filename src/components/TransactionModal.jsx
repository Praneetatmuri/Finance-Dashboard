import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { expenseCategories, incomeCategories } from '../data/mockData';

const empty = { date: new Date().toISOString().split('T')[0], description: '', amount: '', type: 'expense', category: 'Food & Dining', status: 'completed' };

export default function TransactionModal({ onClose, editData }) {
  const { dispatch } = useApp();
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editData) setForm({ date: editData.date, description: editData.description, amount: String(editData.amount), type: editData.type, category: editData.category, status: editData.status });
  }, [editData]);

  const cats = form.type === 'income' ? incomeCategories : expenseCategories;
  const handleChange = (f, v) => {
    setForm(prev => {
      const next = { ...prev, [f]: v };
      if (f === 'type') next.category = (v === 'income' ? incomeCategories : expenseCategories)[0];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.description || !form.amount || !form.date) return;
    dispatch({ type: editData ? 'EDIT_TRANSACTION' : 'ADD_TRANSACTION', payload: { ...form, amount: parseFloat(form.amount), id: editData?.id } });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2 className="modal-title">{editData ? 'Edit Transaction' : 'New Transaction'}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group"><label>Type</label><select value={form.type} onChange={e => handleChange('type', e.target.value)}><option value="expense">Outbound</option><option value="income">Inbound</option></select></div>
            <div className="form-group"><label>Date</label><input type="date" value={form.date} onChange={e => handleChange('date', e.target.value)} required /></div>
          </div>
          <div className="form-group"><label>Description</label><input type="text" value={form.description} placeholder="e.g. Swiggy Order" onChange={e => handleChange('description', e.target.value)} required /></div>
          <div className="form-row">
            <div className="form-group"><label>Amount (₹)</label><input type="number" min="0" step="1" value={form.amount} placeholder="0" onChange={e => handleChange('amount', e.target.value)} required /></div>
            <div className="form-group"><label>Category</label><select value={form.category} onChange={e => handleChange('category', e.target.value)}>{cats.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
          </div>
          <div className="form-group"><label>Status</label><select value={form.status} onChange={e => handleChange('status', e.target.value)}><option value="completed">Completed</option><option value="pending">Pending</option></select></div>
          <div className="form-actions">
            <button type="button" className="btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary">{editData ? 'Save Changes' : 'Add Transaction'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
