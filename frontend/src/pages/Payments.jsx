import { useEffect, useState } from 'react';
import Table from '../components/Table';
import StatusBadge from '../components/StatusBadge';
import { getPayments, createPayment, processPayment, failPayment, deletePayment } from '../api/payments';

const EMPTY = { orderId: '', userId: '', amount: '', paymentMethod: '' };
const METHODS = ['credit_card', 'debit_card', 'paypal', 'bank_transfer', 'crypto'];

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [form, setForm]         = useState(EMPTY);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(true);

  const load = () => getPayments().then(r => { setPayments(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createPayment({ orderId: +form.orderId, userId: +form.userId, amount: parseFloat(form.amount), paymentMethod: form.paymentMethod });
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to create payment');
    }
  };

  const handle = async (fn, id) => {
    try { await fn(id); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Action failed'); }
  };

  const rows = payments.map(p => [
    p.id, p.orderId, p.userId,
    `$${parseFloat(p.amount).toFixed(2)}`,
    p.currency ?? 'USD',
    p.paymentMethod,
    <StatusBadge key={`s${p.id}`} status={p.status} />,
    new Date(p.createdAt).toLocaleDateString(),
    p.status === 'PENDING' && (
      <span key={`a${p.id}`} style={{ display: 'flex', gap: '0.4rem' }}>
        <button onClick={() => handle(processPayment, p.id)} style={styles.successBtn}>Complete</button>
        <button onClick={() => handle(failPayment, p.id)}    style={styles.failBtn}>Fail</button>
      </span>
    ),
    <button key={`del${p.id}`} onClick={() => handle(deletePayment, p.id)} style={styles.delBtn}>Delete</button>,
  ]);

  return (
    <div>
      <h1 style={styles.h1}>Payments</h1>

      <div style={styles.form}>
        <h2 style={styles.h2}>Create Payment</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.formRow}>
          <input style={styles.input} placeholder="Order ID" value={form.orderId} onChange={e => setForm({ ...form, orderId: e.target.value })} type="number" min="1" required />
          <input style={styles.input} placeholder="User ID"  value={form.userId}  onChange={e => setForm({ ...form, userId: e.target.value })}  type="number" min="1" required />
          <input style={styles.input} placeholder="Amount"   value={form.amount}  onChange={e => setForm({ ...form, amount: e.target.value })}   type="number" step="0.01" min="0.01" required />
          <select style={styles.input} value={form.paymentMethod} onChange={e => setForm({ ...form, paymentMethod: e.target.value })} required>
            <option value="">Select method…</option>
            {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
          <button style={styles.btn} type="submit">Create</button>
        </form>
      </div>

      <h2 style={styles.h2}>All Payments</h2>
      {loading ? <p>Loading…</p> : (
        <Table
          columns={['ID', 'Order', 'User', 'Amount', 'Currency', 'Method', 'Status', 'Created', 'Actions', '']}
          rows={rows}
        />
      )}
    </div>
  );
}

const styles = {
  h1: { margin: '0 0 1.5rem', fontSize: '1.6rem', color: '#1e293b' },
  h2: { margin: '0 0 1rem', fontSize: '1.1rem', color: '#334155' },
  form: { background: '#fff', borderRadius: '10px', padding: '1.5rem', marginBottom: '2rem', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' },
  formRow: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap' },
  input: { flex: 1, minWidth: '150px', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.9rem' },
  btn:        { padding: '0.5rem 1.25rem', background: '#8b5cf6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  successBtn: { padding: '0.3rem 0.75rem', background: '#dcfce7', color: '#166534', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  failBtn:    { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  delBtn:     { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  error: { background: '#fee2e2', color: '#991b1b', padding: '0.6rem 1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.875rem' },
};
