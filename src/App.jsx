import { useEffect, useMemo, useState } from 'react';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import TransactionForm from './components/TransactionForm.jsx';
import TransactionHistory from './components/TransactionHistory.jsx';
import About from './components/About.jsx';
import Icon from './components/Icon.jsx';

const STORAGE_KEY = 'ledger-transactions-v1';

function readTransactions() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return { transactions: [], error: '' };
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return { transactions: [], error: 'Saved transactions could not be read. Add a transaction to replace the invalid saved data.' };
    }
    return { transactions: parsed, error: '' };
  } catch {
    return { transactions: [], error: 'Saved transactions could not be read. Add a transaction to replace the invalid saved data.' };
  }
}

const pageTitles = {
  dashboard: 'Dashboard',
  add: 'Add transaction',
  history: 'Transaction history',
  about: 'About Ledger',
};

export default function App() {
  const [initialStorage] = useState(readTransactions);
  const [transactions, setTransactions] = useState(initialStorage.transactions);
  const [storageError, setStorageError] = useState(initialStorage.error);
  const [page, setPage] = useState('dashboard');
  const [editing, setEditing] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (storageError) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch {
      setStorageError('Your changes could not be saved in this browser. Check your storage settings and try again.');
    }
  }, [transactions, storageError]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const totals = useMemo(() => {
    const income = transactions.filter((transaction) => transaction.type === 'income').reduce((sum, transaction) => sum + Number(transaction.amount), 0);
    const expenses = transactions.filter((transaction) => transaction.type === 'expense').reduce((sum, transaction) => sum + Number(transaction.amount), 0);
    return { income, expenses, balance: income - expenses, count: transactions.length };
  }, [transactions]);

  function saveTransaction(transaction) {
    setTransactions((current) => {
      const exists = current.some((item) => item.id === transaction.id);
      return exists ? current.map((item) => item.id === transaction.id ? transaction : item) : [transaction, ...current];
    });
    setEditing(null);
    setPage((current) => current === 'add' ? 'history' : current);
    setStorageError('');
    setToast(editing ? 'Transaction updated' : 'Transaction added');
  }

  function deleteTransaction(id) {
    setTransactions((current) => current.filter((transaction) => transaction.id !== id));
    setToast('Transaction deleted');
  }

  function navigate(nextPage) {
    setEditing(null);
    setPage(nextPage);
  }

  return (
    <div className="app-shell">
      <Sidebar page={page} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main className="main-area">
        <header className="topbar">
          <button className="icon-button menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(true)}><Icon name="menu" /></button>
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{pageTitles[page]}</strong></div>
          <div className="topbar-right"><span className="date-chip"><Icon name="calendar" size={16} />{new Intl.DateTimeFormat('en-IN', { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())}</span></div>
        </header>
        <div className="content">
          {storageError && <div className="storage-warning" role="alert"><Icon name="info" size={17} /><span>{storageError}</span></div>}
          {page === 'dashboard' && <Dashboard transactions={transactions} totals={totals} onNavigate={navigate} onEdit={setEditing} onDelete={deleteTransaction} />}
          {page === 'add' && <div className="form-page"><div className="form-page-copy"><p className="eyebrow">A FRESH START</p><h1>Make it count.</h1><p className="page-subtitle">Capture the little things. They add up to a lot.</p><div className="form-quote"><span>“</span><p>It’s not about how much money you make, but how much money you keep.</p><small>— Robert Kiyosaki</small></div></div><TransactionForm onSubmit={saveTransaction} /></div>}
          {page === 'history' && <TransactionHistory transactions={transactions} onEdit={setEditing} onDelete={deleteTransaction} />}
          {page === 'about' && <About />}
          <footer className="page-footer"><span>© {new Date().getFullYear()} Ledger</span><span>Made for a clearer financial life <span className="footer-heart">♥</span></span></footer>
        </div>
      </main>
      {editing && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditing(null); }}><div className="edit-modal"><TransactionForm key={editing.id} initialTransaction={editing} onSubmit={saveTransaction} onCancel={() => setEditing(null)} /></div></div>}
      {toast && <div className="toast" role="status"><span className="toast-check"><Icon name="check" size={15} /></span>{toast}</div>}
    </div>
  );
}
