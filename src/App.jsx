import { useState } from 'react';
import { useApp } from './context/AppContext';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import BalanceTrend from './components/BalanceTrend';
import SpendingBreakdown from './components/SpendingBreakdown';
import TransactionList from './components/TransactionList';
import Insights from './components/Insights';
import AccessManagement from './components/AccessManagement';
import TransactionModal from './components/TransactionModal';

const pageTitles = {
  dashboard: 'Overview',
  transactions: 'Ledger',
  insights: 'Insights',
  access: 'Settings'
};

export default function App() {
  const { state } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const handleAdd = () => { setEditData(null); setShowModal(true); };
  const handleEdit = (tx) => { setEditData(tx); setShowModal(true); };
  const handleClose = () => { setShowModal(false); setEditData(null); };

  return (
    <div className="app-shell">
      <Sidebar />
      <main className="main-content">
        <header className="page-header">
          <h2 className="page-title">{pageTitles[state.activeTab]}</h2>
          {state.activeTab === 'dashboard' && state.role === 'admin' && (
            <button className="btn-dark" onClick={handleAdd}>+ New Transaction</button>
          )}
        </header>
        <div className="page-body">
          {state.activeTab === 'dashboard' && (
            <>
              <SummaryCards />
              <div className="charts-row">
                <div className="chart-main"><BalanceTrend /></div>
                <div className="chart-side"><SpendingBreakdown /></div>
              </div>
              <TransactionList onAdd={handleAdd} onEdit={handleEdit} compact />
            </>
          )}
          {state.activeTab === 'transactions' && (
            <TransactionList onAdd={handleAdd} onEdit={handleEdit} />
          )}
          {state.activeTab === 'insights' && <Insights />}
          {state.activeTab === 'access' && <AccessManagement />}
        </div>
      </main>
      {showModal && <TransactionModal onClose={handleClose} editData={editData} />}
    </div>
  );
}
