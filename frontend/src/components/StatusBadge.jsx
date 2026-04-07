const colors = {
  PENDING:   { bg: '#fef9c3', text: '#854d0e' },
  CONFIRMED: { bg: '#dbeafe', text: '#1d4ed8' },
  SHIPPED:   { bg: '#ede9fe', text: '#6d28d9' },
  DELIVERED: { bg: '#dcfce7', text: '#166534' },
  CANCELLED: { bg: '#fee2e2', text: '#991b1b' },
  COMPLETED: { bg: '#dcfce7', text: '#166534' },
  FAILED:    { bg: '#fee2e2', text: '#991b1b' },
  SENT:      { bg: '#dcfce7', text: '#166534' },
};

/** Coloured pill badge for status values. */
export default function StatusBadge({ status }) {
  const { bg, text } = colors[status] ?? { bg: '#f1f5f9', text: '#475569' };
  return (
    <span style={{
      background: bg, color: text,
      padding: '2px 10px', borderRadius: '999px',
      fontSize: '0.78rem', fontWeight: 600,
    }}>
      {status}
    </span>
  );
}
