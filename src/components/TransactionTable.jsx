import Icon from './Icon.jsx';

const categoryIcons = {
  Food: '🍽',
  Shopping: '◈',
  Travel: '↗',
  Education: '▤',
  Bills: '▥',
  Entertainment: '♫',
  Others: '•••',
  Income: '↙',
};

export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

export function formatDate(value) {
  if (!value) return '';
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function TransactionTable({ transactions, onEdit, onDelete, compact = false }) {
  if (transactions.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon"><Icon name="receipt" size={22} /></div>
        <strong>No transactions yet. Add your first transaction.</strong>
      </div>
    );
  }

  return (
    <div className={`table-wrap ${compact ? 'table-wrap--compact' : ''}`}>
      <table className="transactions-table">
        <thead><tr><th>TRANSACTION</th><th>CATEGORY</th><th>DATE</th><th className="align-right">AMOUNT</th><th className="actions-heading"><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>
                <div className="transaction-name">
                  <div className={`category-icon category-icon--${transaction.category.toLowerCase()}`}>{categoryIcons[transaction.category] || '•'}</div>
                  <div><strong>{transaction.name}</strong><span className="mobile-category">{transaction.category}</span></div>
                </div>
              </td>
              <td><span className="category-pill">{transaction.category}</span></td>
              <td className="date-cell">{formatDate(transaction.date)}</td>
              <td className={`amount-cell align-right ${transaction.type === 'income' ? 'amount-income' : ''}`}>{transaction.type === 'income' ? '+' : '−'}{formatCurrency(transaction.amount)}</td>
              <td className="row-actions">
                <button className="row-action" aria-label={`Edit ${transaction.name}`} onClick={() => onEdit(transaction)}><Icon name="edit" size={16} /></button>
                <button className="row-action row-action--delete" aria-label={`Delete ${transaction.name}`} onClick={() => onDelete(transaction.id)}><Icon name="trash" size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
