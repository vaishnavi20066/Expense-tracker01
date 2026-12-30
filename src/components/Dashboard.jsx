import Icon from './Icon.jsx';
import TransactionTable, { formatCurrency } from './TransactionTable.jsx';

function WeeklySpending({ transactions }) {
  const now = new Date();
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const key = date.toLocaleDateString('en-CA');
    const total = transactions
      .filter((transaction) => transaction.type === 'expense' && transaction.date === key)
      .reduce((sum, transaction) => sum + transaction.amount, 0);
    return { label: date.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1), total, active: index === 6 };
  });
  const max = Math.max(...days.map((day) => day.total), 100);
  const total = days.reduce((sum, day) => sum + day.total, 0);

  return (
    <section className="panel spending-panel">
      <div className="panel-heading">
        <div><h2>Weekly spending</h2><p>Your last 7 days at a glance</p></div>
        <span className="panel-period">This week <Icon name="chevron" size={15} /></span>
      </div>
      <div className="spending-total">{formatCurrency(total)}<span> in the last 7 days</span></div>
      <div className="chart" aria-label={`Weekly spending total ${formatCurrency(total)}`}>
        {days.map((day, index) => (
          <div className="chart-column" key={`${day.label}-${index}`}>
            <div className="chart-bar-area"><div className={`chart-bar ${day.active ? 'chart-bar--active' : ''}`} style={{ height: `${day.total ? Math.max((day.total / max) * 100, 5) : 4}%` }} title={formatCurrency(day.total)} /></div>
            <span className={day.active ? 'chart-label chart-label--active' : 'chart-label'}>{day.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Dashboard({ transactions, totals, onNavigate, onEdit, onDelete }) {
  const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  const cards = [
    { label: 'Total income', value: totals.income, icon: 'arrowDown', color: 'green', note: 'Money coming in' },
    { label: 'Total expenses', value: totals.expenses, icon: 'arrowUp', color: 'red', note: 'Money going out' },
    { label: 'Remaining balance', value: totals.balance, icon: 'wallet', color: 'navy', note: 'Available to you' },
  ];

  return (
    <>
      <div className="welcome-row">
        <div><p className="eyebrow">YOUR FINANCES, AT A GLANCE</p><h1>Good things start with clarity.</h1><p className="page-subtitle">Here’s a current view of your saved transactions.</p></div>
        <button className="button button--primary" onClick={() => onNavigate('add')}><Icon name="plus" size={17} /> Add transaction</button>
      </div>
      <div className="summary-grid">
        {cards.map((card) => (
          <article className="summary-card" key={card.label}>
            <div className="summary-card-top"><span>{card.label}</span><span className={`summary-icon summary-icon--${card.color}`}><Icon name={card.icon} size={18} /></span></div>
            <div className="summary-value">{formatCurrency(card.value)}</div>
            <div className="summary-note"><span className={`note-dot note-dot--${card.color}`} />{card.note}</div>
          </article>
        ))}
      </div>
      {transactions.length > 0 ? (
        <>
          <div className="dashboard-grid">
            <WeeklySpending transactions={transactions} />
            <section className="panel activity-panel">
              <div className="panel-heading">
                <div><h2>At a glance</h2><p>Based on your saved transactions</p></div>
                <span className="glance-icon"><Icon name="trend" size={19} /></span>
              </div>
              <div className="glance-stat"><span>Transactions recorded</span><strong>{totals.count}</strong></div>
              <div className="glance-stat"><span>Total income</span><strong className="text-green">{formatCurrency(totals.income)}</strong></div>
              <div className="glance-stat"><span>Total expenses</span><strong className="text-red">{formatCurrency(totals.expenses)}</strong></div>
            </section>
          </div>
          <section className="panel recent-panel">
            <div className="panel-heading">
              <div><h2>Recent transactions</h2><p>Your latest activity</p></div>
              <button className="text-button" onClick={() => onNavigate('history')}>View all <Icon name="chevron" size={15} /></button>
            </div>
            <TransactionTable transactions={recent} onEdit={onEdit} onDelete={onDelete} compact />
          </section>
        </>
      ) : (
        <section className="panel dashboard-empty">
          <div className="empty-state">
            <div className="empty-icon"><Icon name="receipt" size={22} /></div>
            <strong>No transactions yet. Add your first transaction.</strong>
            <p>Your income, expenses, and spending summaries will appear here.</p>
          </div>
        </section>
      )}
    </>
  );
}
