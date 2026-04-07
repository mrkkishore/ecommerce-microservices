import { useEffect, useState } from 'react';
import Table from '../components/Table';
import { getProducts, createProduct, deleteProduct } from '../api/products';

const EMPTY = { name: '', description: '', price: '', stock: '' };

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm]         = useState(EMPTY);
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(true);

  const load = () => getProducts().then(r => { setProducts(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createProduct({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock) });
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to create product');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try { await deleteProduct(id); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Failed to delete'); }
  };

  const rows = products.map(p => [
    p.id, p.name, p.description ?? '—',
    `$${parseFloat(p.price).toFixed(2)}`, p.stock,
    new Date(p.createdAt).toLocaleDateString(),
    <button key={p.id} onClick={() => handleDelete(p.id)} style={styles.delBtn}>Delete</button>,
  ]);

  return (
    <div>
      <h1 style={styles.h1}>Products</h1>

      <div style={styles.form}>
        <h2 style={styles.h2}>Add Product</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.formRow}>
          <input style={styles.input} placeholder="Name"        value={form.name}        onChange={e => setForm({ ...form, name: e.target.value })}        required />
          <input style={styles.input} placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
          <input style={styles.input} placeholder="Price"       value={form.price}       onChange={e => setForm({ ...form, price: e.target.value })}       type="number" step="0.01" min="0.01" required />
          <input style={styles.input} placeholder="Stock"       value={form.stock}       onChange={e => setForm({ ...form, stock: e.target.value })}       type="number" min="0" required />
          <button style={styles.btn} type="submit">Add</button>
        </form>
      </div>

      <h2 style={styles.h2}>All Products</h2>
      {loading ? <p>Loading…</p> : (
        <Table
          columns={['ID', 'Name', 'Description', 'Price', 'Stock', 'Created', '']}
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
  input: { flex: 1, minWidth: '140px', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.9rem' },
  btn: { padding: '0.5rem 1.25rem', background: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  delBtn: { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  error: { background: '#fee2e2', color: '#991b1b', padding: '0.6rem 1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.875rem' },
};
