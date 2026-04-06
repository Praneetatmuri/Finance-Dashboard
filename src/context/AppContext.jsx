import { createContext, useContext, useReducer, useEffect } from 'react';
import { initialTransactions } from '../data/mockData';

const AppContext = createContext();
const STORAGE_KEY = 'neobank_state';

const loadState = () => {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    if (s) return JSON.parse(s);
  } catch (e) { /* ignore */ }
  return null;
};

const defaultState = {
  transactions: initialTransactions,
  role: 'viewer',
  activeTab: 'dashboard',
  filters: { search: '', type: 'all', category: 'all', sortBy: 'date', sortOrder: 'desc' },
  editingTransaction: null
};

const init = loadState() || defaultState;

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ROLE': return { ...state, role: action.payload };
    case 'SET_TAB': return { ...state, activeTab: action.payload };
    case 'SET_FILTER': return { ...state, filters: { ...state.filters, [action.key]: action.value } };
    case 'RESET_FILTERS': return { ...state, filters: defaultState.filters };
    case 'ADD_TRANSACTION': return { ...state, transactions: [{ ...action.payload, id: Date.now() }, ...state.transactions] };
    case 'EDIT_TRANSACTION': return { ...state, transactions: state.transactions.map(t => t.id === action.payload.id ? action.payload : t), editingTransaction: null };
    case 'DELETE_TRANSACTION': return { ...state, transactions: state.transactions.filter(t => t.id !== action.payload) };
    default: return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, init);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch(e) {}
  }, [state]);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
};
