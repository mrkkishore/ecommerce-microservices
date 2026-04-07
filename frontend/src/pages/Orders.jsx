import { useEffect, useState } from 'react';
import Table from '../components/Table';
import StatusBadge from '../components/StatusBadge';
import { getOrders, createOrder, updateOrderStatus, deleteOrder } from '../api/orders';

const EMPTY = { userId: '', productId: '', quantity: '', shippingAddress: '', notes: '' };
const STATUSES = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [form, setForm]     = useState(EMPTY);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => getOrders().then(r => { setOrders(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createOrder({
        userId: +form.userId,
        productId: +form.productId,
        quantity: +form.quantity,
        shippingAddress: form.shippingAddress || undefined,
        notes: form.notes || undefined,
      });
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to create order');
    }
  };

  const handleStatus = async (id, status) => {
    try { await updateOrderStatus(id, status); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Failed to update status'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this order?')) return;
    try { await deleteOrder(id); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Failed to delete'); }
  };

  const rows = orders.map(o => {
    const firstItem = o.items?.[0];
    return [
      o.id, o.userId,
      firstItem ? `${firstItem.productName} ×${firstItem.quantity}` : '—',
      `$${parseFloat(o.totalPrice).toFixed(2)}`,
      <StatusBadge key={`s${o.id}`} status={o.status} />,
      new Date(o.createdAt).toLocaleDateString(),
      <select key={`sel${o.id}`} defaultValue="" onChange={e => handleStatus(o.id, e.target.value)} style={styles.select}>
        <option value="" disabled>Change…</option>
        {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
      </select>,
      <button key={`del${o.id}`} onClick={() => handleDelete(o.id)} style={styles.delBtn}>Delete</button>,
    ];
  });

  return (
    <div>
      <h1 style={styles.h1}>Orders</h1>

      <div style={styles.form}>
        <h2 style={styles.h2}>Place Order</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.formRow}>
          <input style={styles.input} placeholder="User ID"         value={form.userId}          onChange={e => setForm({ ...form, userId: e.target.value })}          type="number" min="1" required />
          <input style={styles.input} placeholder="Product ID"      value={form.productId}       onChange={e => setForm({ ...form, productId: e.target.value })}       type="number" min="1" required />
          <input style={styles.input} placeholder="Quantity"        value={form.quantity}        onChange={e => setForm({ ...form, quantity: e.target.value })}        type="number" min="1" required />
          <input style={styles.input} placeholder="Shipping address (optional)" value={form.shippingAddress} onChange={e => setForm({ ...form, shippingAddress: e.target.value })} />
          <input style={styles.input} placeholder="Notes (optional)" value={form.notes}          onChange={e => setForm({ ...form, notes: e.target.value })} />
          <button style={styles.btn} type="submit">Place Order</button>
        </form>
      </div>

      <h2 style={styles.h2}>All Orders</h2>
      {loading ? <p>Loading…</p> : (
        <Table
          columns={['ID', 'User', 'Item', 'Total', 'Status', 'Created', 'Update', '']}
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
  input: { flex: 1, minWidth: '130px', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.9rem' },
  btn: { padding: '0.5rem 1.25rem', background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  delBtn: { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  select: { padding: '0.3rem 0.5rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.85rem' },
  error: { background: '#fee2e2', color: '#991b1b', padding: '0.6rem 1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.875rem' },
};
