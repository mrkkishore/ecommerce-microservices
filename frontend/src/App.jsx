import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard     from './pages/Dashboard';
import Users         from './pages/Users';
import Products      from './pages/Products';
import Orders        from './pages/Orders';
import Payments      from './pages/Payments';
import Notifications from './pages/Notifications';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <Routes>
          <Route path="/"              element={<Dashboard />} />
          <Route path="/users"         element={<Users />} />
          <Route path="/products"      element={<Products />} />
          <Route path="/orders"        element={<Orders />} />
          <Route path="/payments"      element={<Payments />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
