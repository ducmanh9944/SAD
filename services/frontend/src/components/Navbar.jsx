import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ searchValue, onSearchChange }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link to="/" className="font-display text-xl font-bold text-brand-700">
          NovaCart
        </Link>

        <div className="hidden flex-1 md:block">
          <input
            value={searchValue}
            onChange={(event) => onSearchChange?.(event.target.value)}
            placeholder="Search laptops and mobiles..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm outline-none ring-brand-100 transition focus:ring"
          />
        </div>

        <nav className="ml-auto flex items-center gap-2 text-sm font-semibold">
          <NavLink to="/" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Home
          </NavLink>
          <NavLink to="/cart" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Cart
          </NavLink>
          <NavLink to="/admin" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Admin
          </NavLink>
          {isAuthenticated ? (
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="rounded-lg bg-slate-900 px-3 py-2 text-white"
            >
              {user} / Logout
            </button>
          ) : (
            <Link to="/login" className="rounded-lg bg-brand-600 px-3 py-2 text-white">
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
