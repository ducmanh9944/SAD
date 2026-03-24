import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { AuthProvider } from './context/AuthContext';
import AdminDashboard from './pages/AdminDashboard';
import Cart from './pages/Cart';
import Home from './pages/Home';
import Login from './pages/Login';
import ManageItems from './pages/ManageItems';
import ProductDetail from './pages/ProductDetail';
import Register from './pages/Register';

function AdminLayout({ children }) {
  return (
    <section className="grid gap-4 lg:grid-cols-[240px_1fr]">
      <Sidebar />
      <div>{children}</div>
    </section>
  );
}

export default function App() {
  const [globalSearch, setGlobalSearch] = useState('');

  return (
    <AuthProvider>
      <div className="app-shell min-h-screen">
        <Navbar searchValue={globalSearch} onSearchChange={setGlobalSearch} />
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          <Routes>
            <Route path="/" element={<Home globalSearch={globalSearch} />} />
            <Route path="/products/:type/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/admin"
              element={
                <AdminLayout>
                  <AdminDashboard />
                </AdminLayout>
              }
            />
            <Route
              path="/admin/items"
              element={
                <AdminLayout>
                  <ManageItems />
                </AdminLayout>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </AuthProvider>
  );
}
