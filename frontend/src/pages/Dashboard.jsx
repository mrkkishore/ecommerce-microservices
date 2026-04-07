import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { getUsers } from '../api/users';
import { getProducts } from '../api/products';
import { getOrders } from '../api/orders';
import { getPayments } from '../api/payments';
import { getNotifications } from '../api/notifications';

export default function Dashboard() {
  const [counts, setCounts] = useState({ users: '-', products: '-', orders: '-', payments: '-', notifications: '-' });

  useEffect(() => {
    const safe = (p) => p.then(r => r.data.length).catch(() => 'err');
    Promise.all([
      safe(getUsers()),
      safe(getProducts()),
      safe(getOrders()),
      safe(getPayments()),
      safe(getNotifications()),
    ]).then(([users, products, orders, payments, notifications]) => {
      setCounts({ users, products, orders, payments, notifications });
    });
  }, []);

  const cards = [
    { title: 'Users',         value: counts.users,         color: '#3b82f6' },
    { title: 'Products',      value: counts.products,      color: '#10b981' },
    { title: 'Orders',        value: counts.orders,        color: '#f59e0b' },
    { title: 'Payments',      value: counts.payments,      color: '#8b5cf6' },
    { title: 'Notifications', value: counts.notifications, color: '#ef4444' },
  ];

  return (
    <div>
      <h1 style={styles.h1}>Dashboard</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>Overview of all microservices</p>
      <div style={styles.grid}>
        {cards.map(c => <Card key={c.title} {...c} />)}
      </div>
    </div>
  );
}

const styles = {
  h1: { margin: '0 0 0.25rem', fontSize: '1.6rem', color: '#1e293b' },
  grid: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
};
