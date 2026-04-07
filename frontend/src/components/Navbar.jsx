import { NavLink } from 'react-router-dom';

const links = [
  { to: '/',              label: 'Dashboard' },
  { to: '/users',         label: 'Users' },
  { to: '/products',      label: 'Products' },
  { to: '/orders',        label: 'Orders' },
  { to: '/payments',      label: 'Payments' },
  { to: '/notifications', label: 'Notifications' },
];

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <span style={styles.brand}>🛒 ECommerce</span>
      <div style={styles.links}>
        {links.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            style={({ isActive }) => ({ ...styles.link, ...(isActive ? styles.active : {}) })}
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex', alignItems: 'center', gap: '2rem',
    background: '#1e293b', color: '#fff', padding: '0 2rem', height: '56px',
    position: 'sticky', top: 0, zIndex: 100,
  },
  brand: { fontWeight: 700, fontSize: '1.2rem', whiteSpace: 'nowrap' },
  links: { display: 'flex', gap: '0.25rem' },
  link: {
    color: '#94a3b8', textDecoration: 'none', padding: '0.4rem 0.85rem',
    borderRadius: '6px', fontSize: '0.9rem', transition: 'all 0.15s',
  },
  active: { color: '#fff', background: '#3b82f6' },
};
