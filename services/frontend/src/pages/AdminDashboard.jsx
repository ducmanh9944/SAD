import { useEffect, useState } from 'react';
import { fetchLaptops, fetchMobiles, getCustomerStats, getStaffItems } from '../services/api';

function StatCard({ label, value, tone }) {
  return (
    <article className={`rounded-2xl border p-4 shadow-soft ${tone}`}>
      <p className="text-sm font-semibold uppercase tracking-wide">{label}</p>
      <p className="mt-1 font-display text-3xl font-bold">{value}</p>
    </article>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, users: 0, items: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      setLoading(true);
      try {
        const [laptops, mobiles, customerStats, staffItems] = await Promise.all([
          fetchLaptops(),
          fetchMobiles(),
          getCustomerStats(),
          getStaffItems(),
        ]);
        setStats({
          products: laptops.length + mobiles.length,
          users: customerStats.total_users,
          items: staffItems.length,
        });
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  if (loading) {
    return <p className="rounded-xl bg-white p-4">Loading dashboard stats...</p>;
  }

  return (
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatCard label="Total Products" value={stats.products} tone="border-brand-100 bg-brand-50 text-brand-700" />
      <StatCard label="Total Users" value={stats.users} tone="border-sky-100 bg-sky-50 text-sky-700" />
      <StatCard label="Staff Items" value={stats.items} tone="border-orange-100 bg-orange-50 text-orange-700" />
    </section>
  );
}
