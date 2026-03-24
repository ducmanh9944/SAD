import { NavLink } from 'react-router-dom';

export default function Sidebar() {
  const baseClass = 'block rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-slate-100';

  return (
    <aside className="w-full rounded-2xl border border-slate-200 bg-white p-4 shadow-soft lg:w-60">
      <h2 className="mb-3 font-display text-lg font-bold text-slate-800">Admin Menu</h2>
      <nav className="space-y-1">
        <NavLink to="/admin" className={baseClass}>
          Dashboard
        </NavLink>
        <NavLink to="/admin/items" className={baseClass}>
          Manage Items
        </NavLink>
      </nav>
    </aside>
  );
}
