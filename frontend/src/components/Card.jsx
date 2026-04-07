/** Simple card wrapper used on the dashboard. */
export default function Card({ title, value, color = '#3b82f6' }) {
  return (
    <div style={{ ...styles.card, borderTop: `4px solid ${color}` }}>
      <div style={styles.value}>{value}</div>
      <div style={styles.title}>{title}</div>
    </div>
  );
}

const styles = {
  card: {
    background: '#fff', borderRadius: '10px', padding: '1.5rem',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)', minWidth: '140px', flex: 1,
  },
  value: { fontSize: '2rem', fontWeight: 700, color: '#1e293b' },
  title: { fontSize: '0.85rem', color: '#64748b', marginTop: '0.25rem' },
};
