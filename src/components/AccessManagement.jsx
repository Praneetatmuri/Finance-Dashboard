import { useApp } from '../context/AppContext';

const mockUsers = [
  { id: 1, initials: 'SA', name: 'Praneet Atmuri', email: 'praneetatmuri@gmail.com', role: 'admin' },
  { id: 2, initials: 'RK', name: 'Rahul Kumar', email: 'rahul.k@company.io', role: 'viewer' },
  { id: 3, initials: 'PS', name: 'Priya Sharma', email: 'priya.s@company.io', role: 'viewer' },
  { id: 4, initials: 'AV', name: 'Ankit Verma', email: 'ankit.v@company.io', role: 'accountant' },
];

export default function AccessManagement() {
  const { state } = useApp();
  const isAdmin = state.role === 'admin';

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700 }}>Team Access</h3>
          <p style={{ fontSize: 14, color: 'var(--slate)', marginTop: 4 }}>Manage who can view and edit financial data.</p>
        </div>
        {isAdmin && (
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 18 }}>person_add</span>
            Invite
          </button>
        )}
      </div>

      {!isAdmin && (
        <div style={{
          textAlign: 'center', padding: '64px 24px',
          background: 'rgba(255,255,255,0.9)', borderRadius: 4,
          border: '1px solid var(--platinum)', position: 'relative'
        }}>
          <span className="material-symbols-outlined" style={{ fontSize: 48, color: 'var(--slate)', opacity: 0.4 }}>lock</span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 600, marginTop: 16, color: 'var(--obsidian)' }}>
            Viewer Access
          </h3>
          <p style={{ fontSize: 14, color: 'var(--slate)', marginTop: 8 }}>
            Enable Admin Mode in the sidebar to manage team access.
          </p>
        </div>
      )}

      {isAdmin && (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map(user => (
                <tr key={user.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div className="user-avatar">{user.initials}</div>
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--obsidian)', fontSize: 14 }}>{user.name}</div>
                        <div style={{ fontSize: 13, color: 'var(--slate)' }}>{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <select className="filter-select" defaultValue={user.role} style={{ width: 120 }}>
                      <option value="admin">Admin</option>
                      <option value="viewer">Viewer</option>
                      <option value="accountant">Accountant</option>
                    </select>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    {user.role !== 'admin' && (
                      <button className="btn-outline" style={{ height: 28, padding: '0 12px', fontSize: 12, color: 'var(--crimson)', borderColor: 'var(--crimson)' }}>
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
