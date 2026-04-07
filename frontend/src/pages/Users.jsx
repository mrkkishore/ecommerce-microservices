import { useEffect, useState } from 'react';
import Table from '../components/Table';
import { getUsers, createUser, deleteUser } from '../api/users';

const EMPTY = { username: '', email: '', password: '' };

export default function Users() {
  const [users, setUsers]   = useState([]);
  const [form, setForm]     = useState(EMPTY);
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => getUsers().then(r => { setUsers(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createUser(form);
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to create user');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try { await deleteUser(id); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Failed to delete'); }
  };

  const rows = users.map(u => [
    u.id, u.username, u.email,
    new Date(u.createdAt).toLocaleDateString(),
    <button key={u.id} onClick={() => handleDelete(u.id)} style={styles.delBtn}>Delete</button>,
  ]);

  return (
    <div>
      <h1 style={styles.h1}>Users</h1>

      <div style={styles.form}>
        <h2 style={styles.h2}>Create User</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.formRow}>
          <input style={styles.input} placeholder="Username" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
          <input style={styles.input} placeholder="Email"    value={form.email}    onChange={e => setForm({ ...form, email: e.target.value })}    type="email" required />
          <input style={styles.input} placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} type="password" required />
          <button style={styles.btn} type="submit">Create</button>
        </form>
      </div>

      <h2 style={styles.h2}>All Users</h2>
      {loading ? <p>Loading…</p> : (
        <Table
          columns={['ID', 'Username', 'Email', 'Created', '']}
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
  input: { flex: 1, minWidth: '160px', padding: '0.5rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.9rem' },
  btn: { padding: '0.5rem 1.25rem', background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  delBtn: { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  error: { background: '#fee2e2', color: '#991b1b', padding: '0.6rem 1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.875rem' },
};
