import { useEffect, useState } from 'react';
import Table from '../components/Table';
import StatusBadge from '../components/StatusBadge';
import { getNotifications, sendNotification, deleteNotification } from '../api/notifications';

const EMPTY = { userId: '', message: '', type: 'EMAIL', subject: '' };

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [form, setForm]   = useState(EMPTY);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () => getNotifications().then(r => { setNotifications(r.data); setLoading(false); }).catch(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await sendNotification({ ...form, userId: +form.userId });
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(err.response?.data?.message ?? 'Failed to send notification');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this notification?')) return;
    try { await deleteNotification(id); load(); }
    catch (err) { setError(err.response?.data?.message ?? 'Failed to delete'); }
  };

  const rows = notifications.map(n => [
    n.id, n.userId,
    n.subject ? <span key={`sub${n.id}`} title={n.subject} style={{ fontStyle: 'italic', color: '#64748b' }}>{n.subject}</span> : '—',
    n.message, n.type,
    <StatusBadge key={`s${n.id}`} status={n.status} />,
    new Date(n.createdAt).toLocaleDateString(),
    <button key={n.id} onClick={() => handleDelete(n.id)} style={styles.delBtn}>Delete</button>,
  ]);

  return (
    <div>
      <h1 style={styles.h1}>Notifications</h1>

      <div style={styles.form}>
        <h2 style={styles.h2}>Send Notification</h2>
        {error && <div style={styles.error}>{error}</div>}
        <form onSubmit={handleSubmit} style={styles.formRow}>
          <input style={styles.input} placeholder="User ID" value={form.userId}  onChange={e => setForm({ ...form, userId: e.target.value })}  type="number" min="1" required />
          <input style={styles.input} placeholder="Subject (optional)" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
          <input style={styles.input} placeholder="Message" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} required />
          <select style={styles.input} value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
            <option value="EMAIL">EMAIL</option>
            <option value="SMS">SMS</option>
            <option value="PUSH">PUSH</option>
            <option value="IN_APP">IN_APP</option>
          </select>
          <button style={styles.btn} type="submit">Send</button>
        </form>
      </div>

      <h2 style={styles.h2}>All Notifications</h2>
      {loading ? <p>Loading…</p> : (
        <Table
          columns={['ID', 'User', 'Subject', 'Message', 'Type', 'Status', 'Created', '']}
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
  btn: { padding: '0.5rem 1.25rem', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  delBtn: { padding: '0.3rem 0.75rem', background: '#fee2e2', color: '#991b1b', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  error: { background: '#fee2e2', color: '#991b1b', padding: '0.6rem 1rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.875rem' },
};
