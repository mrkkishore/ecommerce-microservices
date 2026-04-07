/**
 * Generic table component.
 * @param {string[]} columns  - Header labels
 * @param {any[][]}  rows     - Each inner array maps to one row's cells
 */
export default function Table({ columns, rows }) {
  if (!rows.length) return <p style={{ color: '#64748b' }}>No records found.</p>;
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={styles.table}>
        <thead>
          <tr>
            {columns.map(col => <th key={col} style={styles.th}>{col}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, i) => (
            <tr key={i} style={i % 2 === 0 ? styles.rowEven : styles.rowOdd}>
              {cells.map((cell, j) => <td key={j} style={styles.td}>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' },
  th: {
    background: '#f1f5f9', padding: '10px 14px', textAlign: 'left',
    fontWeight: 600, color: '#475569', borderBottom: '2px solid #e2e8f0',
  },
  td: { padding: '10px 14px', borderBottom: '1px solid #e2e8f0', color: '#1e293b' },
  rowEven: { background: '#fff' },
  rowOdd:  { background: '#f8fafc' },
};
