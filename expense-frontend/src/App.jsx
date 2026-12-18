import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import {
  BarChart,
  Bar,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import './App.css';

// SPRING BOOT BACKEND URL
const API_BASE_URL = 'http://localhost:9999/expense';

const CATEGORIES = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Other',
];

const PAYMENT_MODES = [
  'Cash',
  'Card',
  'UPI',
  'Bank Transfer',
];

const CHART_COLORS = [
  '#2563eb',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#06b6d4',
  '#64748b',
];

const emptyForm = {
  title: '',
  amount: '',
  category: '',
  expenseDate: '',
  paymentMode: '',
  description: '',
  location: '',
  merchantName: '',
};

function formatExpenseList(data) {
  if (!Array.isArray(data)) return [];
  return data.map((item) => ({
    ...item,
    // Backend primary key is expenseId.
    id: item.expenseId ?? item.id,
    amount: Number(item.amount || 0),
  }));
}

function getErrorMessage(err, fallback) {
  if (err.response?.data?.message) {
    return err.response.data.message;
  }
  if (typeof err.response?.data === 'string' && err.response.data.trim()) {
    return err.response.data;
  }
  return fallback;
}

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({ ...emptyForm });

  const [editingId, setEditingId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');
  const [activeNav, setActiveNav] = useState('dashboard');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  // =====================================
  // GET ALL EXPENSES FROM SPRING BOOT
  // =====================================

  async function fetchExpenses() {
    try {
      setLoading(true);
      setError('');

      const response = await axios.get(`${API_BASE_URL}/getexpenses`);
      setExpenses(formatExpenseList(response.data));
    } catch (err) {
      console.error('Fetching expenses failed:', err);
      setError(
        getErrorMessage(
          err,
          'Unable to connect to Spring Boot. Check whether the backend is running on port 9999.'
        )
      );
    } finally {
      setLoading(false);
    }
  }

  // LOAD DATABASE RECORDS WHEN APP STARTS
  useEffect(() => {
    let isMounted = true;

    async function loadInitialExpenses() {
      try {
        const response = await axios.get(`${API_BASE_URL}/getexpenses`);
        if (!isMounted) return;
        setExpenses(formatExpenseList(response.data));
        setError('');
      } catch (err) {
        console.error('Fetching expenses failed:', err);
        if (!isMounted) return;
        setError(
          getErrorMessage(
            err,
            'Unable to connect to Spring Boot. Check whether the backend is running on port 9999.'
          )
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadInitialExpenses();

    return () => {
      isMounted = false;
    };
  }, []);

  // =====================================
  // DASHBOARD TOTALS
  // =====================================

  const totalExpense = useMemo(() => {
    return expenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );
  }, [expenses]);

  const categoryTotals = useMemo(() => {
    return CATEGORIES.map((category) => ({
      name: category,
      value: expenses
        .filter((item) => item.category === category)
        .reduce(
          (sum, item) => sum + Number(item.amount || 0),
          0
        ),
    })).filter((item) => item.value > 0);
  }, [expenses]);

  const monthlyTotals = useMemo(() => {
    const totals = {};

    expenses.forEach((item) => {
      if (!item.expenseDate) return;
      const month = String(item.expenseDate).slice(0, 7);
      totals[month] = (totals[month] || 0) + Number(item.amount || 0);
    });

    return Object.entries(totals)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({
        month,
        amount: Number(amount.toFixed(2)),
      }));
  }, [expenses]);

  // =====================================
  // FILTER AND SORT
  // =====================================

  const filteredExpenses = useMemo(() => {
    const result =
      categoryFilter === 'All'
        ? [...expenses]
        : expenses.filter((item) => item.category === categoryFilter);

    return result.sort((a, b) => {
      const dateA = a.expenseDate || '';
      const dateB = b.expenseDate || '';

      return sortOrder === 'oldest'
        ? dateA.localeCompare(dateB)
        : dateB.localeCompare(dateA);
    });
  }, [expenses, categoryFilter, sortOrder]);

  const filteredTotal = useMemo(() => {
    return filteredExpenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );
  }, [filteredExpenses]);

  // =====================================
  // FORM CHANGE
  // =====================================

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // =====================================
  // ADD OR UPDATE EXPENSE
  // =====================================

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setStatusMessage('');

    const amount = Number(form.amount);

    if (
      !form.title.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !form.category ||
      !form.expenseDate ||
      !form.paymentMode
    ) {
      setError('Please enter valid expense details (title, positive amount, category, date, and payment mode).');
      return;
    }

    const expenseData = {
      title: form.title.trim(),
      amount,
      category: form.category,
      expenseDate: form.expenseDate,
      paymentMode: form.paymentMode,
      description: form.description.trim(),
      location: form.location.trim(),
      merchantName: form.merchantName.trim(),
    };

    try {
      setSaving(true);

      if (editingId !== null) {
        await axios.put(
          `${API_BASE_URL}/update/${editingId}`,
          expenseData
        );
        setStatusMessage('Expense updated successfully!');
      } else {
        await axios.post(
          `${API_BASE_URL}/create`,
          expenseData
        );
        setStatusMessage('Expense added successfully!');
      }

      setForm({ ...emptyForm });
      setEditingId(null);
      await fetchExpenses();
    } catch (err) {
      console.error('Saving expense failed:', err);
      setError(
        getErrorMessage(
          err,
          'Unable to save expense. Check your backend API.'
        )
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // EDIT EXPENSE
  // =====================================

  function handleEdit(id) {
    const selectedExpense = expenses.find(
      (item) => String(item.id) === String(id)
    );

    if (!selectedExpense) return;

    setError('');
    setStatusMessage('');
    setForm({
      title: selectedExpense.title || '',
      amount: String(selectedExpense.amount ?? ''),
      category: selectedExpense.category || '',
      expenseDate: selectedExpense.expenseDate || '',
      paymentMode: selectedExpense.paymentMode || '',
      description: selectedExpense.description || '',
      location: selectedExpense.location || '',
      merchantName: selectedExpense.merchantName || '',
    });

    setEditingId(selectedExpense.id);
    setActiveNav('expenses');

    document.getElementById('expenses')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }

  // =====================================
  // DELETE EXPENSE
  // =====================================

  async function handleDelete(id) {
    if (!window.confirm('Delete this expense?')) return;

    try {
      setError('');
      setStatusMessage('');
      await axios.delete(`${API_BASE_URL}/del/${id}`);

      if (String(editingId) === String(id)) {
        handleCancelEdit();
      }

      await fetchExpenses();
      setStatusMessage('Expense deleted successfully!');
    } catch (err) {
      console.error('Deleting expense failed:', err);
      setError(getErrorMessage(err, 'Unable to delete expense.'));
    }
  }

  // =====================================
  // CANCEL EDIT
  // =====================================

  function handleCancelEdit() {
    setEditingId(null);
    setForm({ ...emptyForm });
  }

  // =====================================
  // CLEAR ALL EXPENSES
  // =====================================

  async function handleClearAll() {
    if (!window.confirm('Delete all expenses?')) return;

    try {
      setSaving(true);
      setError('');
      setStatusMessage('');

      await Promise.all(
        expenses.map((item) =>
          axios.delete(`${API_BASE_URL}/del/${item.id}`)
        )
      );

      setExpenses([]);
      handleCancelEdit();
      setStatusMessage('All expenses deleted successfully!');
    } catch (err) {
      console.error('Clear all failed:', err);
      setError(getErrorMessage(err, 'Unable to delete all expenses.'));
      await fetchExpenses();
    } finally {
      setSaving(false);
    }
  }

  // =====================================
  // RESET FILTERS
  // =====================================

  function handleResetFilters() {
    setCategoryFilter('All');
    setSortOrder('newest');
  }

  // =====================================
  // EXPORT CSV
  // =====================================

  function handleExport() {
    if (filteredExpenses.length === 0) {
      setError('No expenses available to export.');
      return;
    }

    setError('');
    const headers = [
      'Title',
      'Amount',
      'Category',
      'Date',
      'Payment Mode',
      'Merchant Name',
      'Location',
      'Description',
    ];

    const rows = filteredExpenses.map((item) => [
      item.title,
      item.amount,
      item.category,
      item.expenseDate,
      item.paymentMode,
      item.merchantName,
      item.location,
      item.description,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map(
            (value) =>
              `"${String(value ?? '').replace(/"/g, '""')}"`
          )
          .join(',')
      )
      .join('\n');

    const url = URL.createObjectURL(
      new Blob([csv], {
        type: 'text/csv;charset=utf-8;',
      })
    );

    const link = document.createElement('a');
    link.href = url;
    link.download = 'expenseflow-report.csv';
    link.click();
    URL.revokeObjectURL(url);
    setStatusMessage('CSV report exported successfully!');
  }

  // =====================================
  // DASHBOARD UI
  // =====================================

  return (
    <div className="app-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <span>₹</span> ExpenseFlow
        </div>

        <p className="menu-heading">MAIN MENU</p>

        <nav>
          <a
            className={`nav-link ${activeNav === 'dashboard' ? 'active' : ''}`}
            href="#dashboard"
            onClick={() => setActiveNav('dashboard')}
          >
            <span>▦</span> Dashboard
          </a>

          <a
            className={`nav-link ${activeNav === 'expenses' ? 'active' : ''}`}
            href="#expenses"
            onClick={() => setActiveNav('expenses')}
          >
            <span>＋</span> Add Expense
          </a>

          <a
            className={`nav-link ${activeNav === 'history' ? 'active' : ''}`}
            href="#history"
            onClick={() => setActiveNav('history')}
          >
            <span>☷</span> History
          </a>

          <a
            className={`nav-link ${activeNav === 'settings' ? 'active' : ''}`}
            href="#settings"
            onClick={() => setActiveNav('settings')}
          >
            <span>⚙</span> Settings
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>Personal Finance</p>
          <small>
            {error ? 'Backend Disconnected' : 'MySQL Database Connected'}
          </small>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <div className="container">
          <h1>Expense Dashboard</h1>
          <p>Track and manage your expenses</p>

          {error && (
            <div className="error-message" role="alert">
              <span>{error}</span>
              <button
                type="button"
                className="retry-btn"
                onClick={fetchExpenses}
                disabled={loading}
              >
                Retry
              </button>
            </div>
          )}

          {statusMessage && (
            <div className="status-message" role="status">
              <span>{statusMessage}</span>
              <button
                type="button"
                className="dismiss-btn"
                onClick={() => setStatusMessage('')}
                aria-label="Dismiss message"
              >
                ×
              </button>
            </div>
          )}

          {/* DASHBOARD */}
          <section className="dashboard" id="dashboard">
            <div className="card">
              <h3>Total Expenses</h3>
              <h2>₹ {totalExpense.toFixed(2)}</h2>
            </div>

            <div className="card">
              <h3>Transactions</h3>
              <h2>{expenses.length}</h2>
            </div>

            <div className="card">
              <h3>Categories Used</h3>
              <h2>{categoryTotals.length}</h2>
            </div>
          </section>

          {/* ADD EXPENSE FORM */}
          <section className="form-section" id="expenses">
            <h2>
              {editingId !== null ? 'Edit Expense' : 'Add New Expense'}
            </h2>

            <form onSubmit={handleSubmit}>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Expense title"
                required
              />

              <input
                name="amount"
                type="number"
                min="0.01"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                placeholder="Amount"
                required
              />

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <input
                name="expenseDate"
                type="date"
                value={form.expenseDate}
                onChange={handleChange}
                required
              />

              <select
                name="paymentMode"
                value={form.paymentMode}
                onChange={handleChange}
                required
              >
                <option value="">Payment mode</option>
                {PAYMENT_MODES.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>

              <input
                name="merchantName"
                value={form.merchantName}
                onChange={handleChange}
                placeholder="Merchant Name"
              />

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Location"
              />

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description (optional)"
              />

              <div className="form-actions">
                <button type="submit" className="submit-btn" disabled={saving}>
                  {saving
                    ? 'Please wait...'
                    : editingId !== null
                      ? 'Update Expense'
                      : 'Add Expense'}
                </button>

                {editingId !== null && (
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={handleCancelEdit}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* CATEGORY CHART */}
          <section className="chart-section">
            <h2>Category Breakdown</h2>

            {categoryTotals.length > 0 ? (
              <div style={{ width: '100%', height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryTotals}
                      dataKey="value"
                      nameKey="name"
                      outerRadius={110}
                      label
                    >
                      {categoryTotals.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={CHART_COLORS[index % CHART_COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [
                        `₹ ${Number(value).toFixed(2)}`,
                        'Amount',
                      ]}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="empty-message">
                Add expenses to view category breakdown.
              </p>
            )}
          </section>

          {/* MONTHLY CHART */}
          <section className="chart-section">
            <h2>Monthly Trend</h2>

            {monthlyTotals.length > 0 ? (
              <div style={{ width: '100%', height: 320 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTotals}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip
                      formatter={(value) => [
                        `₹ ${Number(value).toFixed(2)}`,
                        'Monthly Expenses',
                      ]}
                    />
                    <Legend />
                    <Bar
                      dataKey="amount"
                      name="Monthly Expenses"
                      fill="#2563eb"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="empty-message">
                Add expenses to view monthly trends.
              </p>
            )}
          </section>

          {/* EXPENSE HISTORY */}
          <section className="history-section" id="history">
            <h2>Expense History</h2>

            <p className="history-total">
              Filtered total: ₹ {filteredTotal.toFixed(2)}
            </p>

            <div className="history-controls">
              <select
                className="category-filter"
                value={categoryFilter}
                onChange={(event) => setCategoryFilter(event.target.value)}
              >
                <option value="All">All categories</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>

              <select
                className="sort-filter"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </select>

              <button
                type="button"
                className="reset-btn"
                onClick={handleResetFilters}
              >
                Reset Filters
              </button>

              <button
                type="button"
                className="export-btn"
                onClick={handleExport}
              >
                Export CSV
              </button>

              {expenses.length > 0 && (
                <button
                  type="button"
                  className="clear-all-btn"
                  onClick={handleClearAll}
                  disabled={saving}
                >
                  Clear All
                </button>
              )}
            </div>

            {loading ? (
              <p className="empty-message">
                Loading expenses from MySQL...
              </p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Amount</th>
                      <th>Category</th>
                      <th>Date</th>
                      <th>Payment Mode</th>
                      <th>Merchant Name</th>
                      <th>Location</th>
                      <th>Description</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredExpenses.map((item) => (
                      <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>₹ {Number(item.amount || 0).toFixed(2)}</td>
                        <td>{item.category}</td>
                        <td>{item.expenseDate}</td>
                        <td>{item.paymentMode}</td>
                        <td>{item.merchantName || '-'}</td>
                        <td>{item.location || '-'}</td>
                        <td>{item.description || '-'}</td>
                        <td className="action-cell">
                          <button
                            type="button"
                            className="edit-btn"
                            onClick={() => handleEdit(item.id)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="delete-btn"
                            onClick={() => handleDelete(item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {!loading && filteredExpenses.length === 0 && (
              <p className="empty-message">No expenses found.</p>
            )}
          </section>

          {/* SETTINGS */}
          <section className="settings-section" id="settings">
            <h2>Settings</h2>

            <div className="settings-card">
              <h3>Application Information</h3>
              <p>
                <strong>Application:</strong> ExpenseFlow
              </p>
              <p>
                <strong>Version:</strong> 1.0
              </p>
              <p>
                <strong>Storage:</strong> MySQL Database
              </p>
              <p>
                <strong>Database Table:</strong> expensetracker81
              </p>
              <p>
                <strong>Currency:</strong> Indian Rupee (₹)
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
