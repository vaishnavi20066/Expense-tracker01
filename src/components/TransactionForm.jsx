import { useState } from 'react';
import Icon from './Icon.jsx';

export const CATEGORIES = ['Food', 'Shopping', 'Travel', 'Education', 'Bills', 'Entertainment', 'Others'];

export default function TransactionForm({ onSubmit, initialTransaction, onCancel }) {
  const [name, setName] = useState(initialTransaction?.name || '');
  const [amount, setAmount] = useState(initialTransaction?.amount || '');
  const [category, setCategory] = useState(initialTransaction?.category || '');
  const [date, setDate] = useState(initialTransaction?.date || '');
  const [type, setType] = useState(initialTransaction?.type || '');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const parsedAmount = Number(amount);
    if (!name.trim()) {
      setError('Give this transaction a name.');
      return;
    }
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }
    if (!category) {
      setError('Choose a category.');
      return;
    }
    if (!type) {
      setError('Choose income or expense.');
      return;
    }
    if (!date) {
      setError('Choose a date.');
      return;
    }
    onSubmit({
      ...(initialTransaction || {}),
      id: initialTransaction?.id || crypto.randomUUID(),
      name: name.trim(),
      amount: parsedAmount,
      category,
      date,
      type,
    });
  }

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <div>
          <p className="eyebrow">TRANSACTION DETAILS</p>
          <h2>{initialTransaction ? 'Edit transaction' : 'The details'}</h2>
          <p className="form-subtitle">A few details are all it takes to keep things in order.</p>
        </div>
        {initialTransaction && <button className="icon-button" type="button" aria-label="Close edit form" onClick={onCancel}><Icon name="close" /></button>}
      </div>
      <div className="type-toggle" role="group" aria-label="Transaction type">
        <button type="button" className={`type-option ${type === 'expense' ? 'type-option--selected expense-selected' : ''}`} onClick={() => setType('expense')}><Icon name="arrowDown" size={17} /> Expense</button>
        <button type="button" className={`type-option ${type === 'income' ? 'type-option--selected income-selected' : ''}`} onClick={() => setType('income')}><Icon name="arrowUp" size={17} /> Income</button>
      </div>
      <label className="field-label" htmlFor="transaction-name">Transaction name</label>
      <input id="transaction-name" className="form-control" value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter a transaction name" autoFocus={!initialTransaction} required />
      <div className="form-grid">
        <div>
          <label className="field-label" htmlFor="transaction-amount">Amount</label>
          <div className="input-with-prefix"><span>₹</span><input id="transaction-amount" className="form-control" type="number" min="0.01" step="0.01" value={amount} onChange={(event) => setAmount(event.target.value)} placeholder="0.00" required /></div>
        </div>
        <div>
          <label className="field-label" htmlFor="transaction-category">Category</label>
          <select id="transaction-category" className="form-control" value={category} onChange={(event) => setCategory(event.target.value)} required>
            <option value="" disabled>Select category</option>
            {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <label className="field-label" htmlFor="transaction-date">Date</label>
      <div className="input-with-icon"><input id="transaction-date" className="form-control" type="date" value={date} onChange={(event) => setDate(event.target.value)} required /><Icon name="calendar" size={17} /></div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        {initialTransaction && <button className="button button--quiet" type="button" onClick={onCancel}>Cancel</button>}
        <button className="button button--primary" type="submit"><Icon name={initialTransaction ? 'check' : 'plus'} size={17} />{initialTransaction ? 'Save changes' : 'Add transaction'}</button>
      </div>
    </form>
  );
}
