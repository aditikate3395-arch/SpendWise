
import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/transactions';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetch(API_URL)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch transactions');
        return res.json();
      })
      .then(data => setTransactions(data))
      .catch(error => alert(error.message));
  }, []);

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expenses;

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setAmount('');
    setType('expense');
    setCategory('Food');
  }

  async function addTransaction(e) {
    e.preventDefault();

    if (!title.trim() || !amount || Number(amount) <= 0) {
      alert('Please enter a valid title and amount.');
      return;
    }

    const transactionData = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category
    };

    try {
      const response = await fetch(
        editingId ? `${API_URL}/${editingId}` : API_URL,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(transactionData)
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Operation failed');
      }

      if (editingId) {
        setTransactions(prev =>
          prev.map(t => t._id === editingId ? data : t)
        );
      } else {
        setTransactions(prev => [data, ...prev]);
      }

      resetForm();
      alert(editingId ? 'Transaction updated!' : 'Transaction added!');
    } catch (error) {
      alert(error.message);
    }
  }

  function editTransaction(t) {
    setEditingId(t._id);
    setTitle(t.title);
    setAmount(t.amount);
    setType(t.type);
    setCategory(t.category);
  }

  async function deleteTransaction(id) {
    if (!window.confirm('Delete this transaction?')) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete transaction');
      }

      setTransactions(prev => prev.filter(t => t._id !== id));

      if (editingId === id) resetForm();
    } catch (error) {
      alert(error.message);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>SpendWise</h1>
          <p>Personal Income & Expense Tracker</p>
        </div>
        <h3>My Dashboard</h3>
      </header>

      <section className="dashboard">
        <div className="card">
          <h3>Total Balance</h3>
          <h2 className="balance">₹{balance.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Total Income</h3>
          <h2 className="income">₹{income.toFixed(2)}</h2>
        </div>

        <div className="card">
          <h3>Total Expenses</h3>
          <h2 className="expense">₹{expenses.toFixed(2)}</h2>
        </div>
      </section>

      <section className="content">
        <div className="card">
          <h2>{editingId ? 'Edit Transaction' : 'Add Transaction'}</h2>

          <form onSubmit={addTransaction}>
            <input
              type="text"
              placeholder="Transaction title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />

            <input
              type="number"
              placeholder="Amount (₹)"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              min="0.01"
              step="0.01"
              required
            />

            <select value={type} onChange={e => setType(e.target.value)}>
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>

            <select value={category} onChange={e => setCategory(e.target.value)}>
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Salary</option>
              <option>Other</option>
            </select>

            <button type="submit">
              {editingId ? 'Update Transaction' : 'Add Transaction'}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Cancel
              </button>
            )}
          </form>
        </div>

        <div className="card">
          <h2>Recent Transactions</h2>

          {transactions.length === 0 ? (
            <p style={{ marginTop: 20, color: '#777' }}>
              No transactions yet. Add your first transaction!
            </p>
          ) : (
            transactions.map(t => (
              <div className="transaction" key={t._id}>
                <div>
                  <strong>{t.title}</strong>
                  <p>
                    {t.category} · {new Date(t.date).toLocaleDateString()}
                  </p>
                </div>

                <div>
                  <strong className={t.type}>
                    {t.type === 'income' ? '+' : '-'}₹
                    {Number(t.amount).toFixed(2)}
                  </strong>

                  <button
                    onClick={() => editTransaction(t)}
                    style={{ marginLeft: 10, padding: '6px 10px' }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteTransaction(t._id)}
                    style={{ marginLeft: 10, padding: '6px 10px' }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
