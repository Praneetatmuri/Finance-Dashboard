import { useApp } from '../context/AppContext';

const navItems = [
  { id: 'dashboard', icon: 'dashboard', label: 'Dashboard', fill: true },
  { id: 'transactions', icon: 'receipt_long', label: 'Ledger' },
  { id: 'insights', icon: 'insights', label: 'Insights' },
  { id: 'access', icon: 'settings', label: 'Settings' },
];

export default function Sidebar() {
  const { state, dispatch } = useApp();
  const isAdmin = state.role === 'admin';

  return (
    <aside className="sidebar">
      <div>
        <div className="sidebar-brand">NeoBank.</div>
        <nav className="sidebar-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`nav-item ${state.activeTab === item.id ? 'active' : ''}`}
              onClick={() => dispatch({ type: 'SET_TAB', payload: item.id })}
            >
              <span
                className="material-symbols-outlined"
                style={state.activeTab === item.id && item.fill ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="sidebar-footer">
        <div className="admin-toggle-row">
          <div className="admin-toggle-label">
            <span className="material-symbols-outlined">admin_panel_settings</span>
            <span>Admin Mode</span>
          </div>
          <button
            id="admin-toggle"
            className={`toggle-switch ${isAdmin ? 'on' : ''}`}
            onClick={() => dispatch({ type: 'SET_ROLE', payload: isAdmin ? 'viewer' : 'admin' })}
          >
            <span className="toggle-knob" />
          </button>
        </div>
        <div className="sidebar-user">
          <div className="user-avatar">SA</div>
          <div className="user-info">
            <div className="user-name">Praneet A.</div>
            <div className="user-role">{state.role}</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
