import { useMemo, useState } from 'react';
import Icon from './Icon.jsx';
import TransactionTable from './TransactionTable.jsx';
import { CATEGORIES } from './TransactionForm.jsx';

export default function TransactionHistory({ transactions, onEdit, onDelete }) {
  const [category, setCategory] = useState('All categories');
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => [...transactions]
    .filter((transaction) => category === 'All categories' || transaction.category === category)
    .filter((transaction) => type === 'all' || transaction.type === type)
    .filter((transaction) => transaction.name.toLowerCase().includes(query.toLowerCase().trim()))
    .sort((a, b) => b.date.localeCompare(a.date)), [transactions, category, type, query]);

  return (
    <>
      <div className="welcome-row page-title-row">
        <div><p className="eyebrow">YOUR MONEY STORY</p><h1>Transaction history</h1><p className="page-subtitle">Every little detail, all in one place.</p></div>
        <span className="history-count">{transactions.length} {transactions.length === 1 ? 'transaction' : 'transactions'}</span>
      </div>
      <section className="panel history-panel">
        <div className="filter-bar">
          <div className="search-control"><Icon name="search" size={18} /><input aria-label="Search transactions" placeholder="Search transactions..." value={query} onChange={(event) => setQuery(event.target.value)} /></div>
          <select className="filter-select" aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
            <option>All categories</option>{CATEGORIES.map((item) => <option key={item}>{item}</option>)}<option>Income</option>
          </select>
          <select className="filter-select" aria-label="Filter by type" value={type} onChange={(event) => setType(event.target.value)}>
            <option value="all">All types</option><option value="income">Income</option><option value="expense">Expenses</option>
          </select>
        </div>
        <TransactionTable transactions={filtered} onEdit={onEdit} onDelete={onDelete} />
        {filtered.length > 0 && <div className="table-footer">Showing {filtered.length} of {transactions.length} transactions</div>}
      </section>
    </>
  );
}
