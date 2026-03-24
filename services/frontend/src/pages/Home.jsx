import { useEffect, useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { addToCart, fetchLaptops, fetchMobiles, searchProducts } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Home({ globalSearch }) {
  const { isAuthenticated } = useAuth();
  const [typeFilter, setTypeFilter] = useState('all');
  const [laptops, setLaptops] = useState([]);
  const [mobiles, setMobiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError('');
      try {
        if (globalSearch) {
          const result = await searchProducts(globalSearch);
          setLaptops(result.laptops);
          setMobiles(result.mobiles);
        } else {
          const [laptopData, mobileData] = await Promise.all([fetchLaptops(), fetchMobiles()]);
          setLaptops(laptopData);
          setMobiles(mobileData);
        }
      } catch (err) {
        setError('Cannot load products right now.');
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [globalSearch]);

  async function onAdd(productId, productType) {
    if (!isAuthenticated) {
      setNotice('Please login first to add products to cart.');
      return;
    }
    try {
      await addToCart({ product_id: productId, product_type: productType, quantity: 1 });
      setNotice('Added to cart successfully.');
    } catch {
      setNotice('Add to cart failed.');
    }
  }

  const products = useMemo(() => {
    if (typeFilter === 'laptop') {
      return laptops.map((item) => ({ ...item, type: 'laptop' }));
    }
    if (typeFilter === 'mobile') {
      return mobiles.map((item) => ({ ...item, type: 'mobile' }));
    }
    return [
      ...laptops.map((item) => ({ ...item, type: 'laptop' })),
      ...mobiles.map((item) => ({ ...item, type: 'mobile' })),
    ];
  }, [laptops, mobiles, typeFilter]);

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <div>
          <h1 className="font-display text-2xl font-bold">Shop Products</h1>
          <p className="text-sm text-slate-500">Discover laptops and mobiles from microservices APIs.</p>
        </div>
        <div className="flex gap-2">
          {['all', 'laptop', 'mobile'].map((type) => (
            <button
              key={type}
              onClick={() => setTypeFilter(type)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                typeFilter === type ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {notice ? <p className="text-sm font-semibold text-brand-700">{notice}</p> : null}
      {loading ? <p className="rounded-xl bg-white p-4">Loading products...</p> : null}
      {error ? <p className="rounded-xl bg-rose-50 p-4 text-rose-600">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {!loading && !error
          ? products.map((product) => (
              <ProductCard key={`${product.type}-${product.id}`} product={product} type={product.type} onAdd={onAdd} />
            ))
          : null}
      </div>
    </section>
  );
}
