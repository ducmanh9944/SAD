import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { addToCart, fetchLaptopDetail, fetchMobileDetail } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { type, id } = useParams();
  const { isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = type === 'laptop' ? await fetchLaptopDetail(id) : await fetchMobileDetail(id);
        setProduct(data);
      } catch {
        setError('Product not found.');
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [type, id]);

  async function handleAdd() {
    if (!isAuthenticated) {
      setNotice('Login required to add cart items.');
      return;
    }
    try {
      await addToCart({ product_id: Number(id), product_type: type, quantity: 1 });
      setNotice('Added to cart.');
    } catch {
      setNotice('Cannot add this product to cart right now.');
    }
  }

  if (loading) {
    return <p className="rounded-xl bg-white p-4">Loading product detail...</p>;
  }

  if (error || !product) {
    return <p className="rounded-xl bg-rose-50 p-4 text-rose-600">{error}</p>;
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-soft">
      <p className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase text-brand-700">{type}</p>
      <h1 className="mt-3 font-display text-3xl font-bold">{product.name}</h1>
      <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <p>Brand: {product.brand}</p>
        <p>Price: ${product.price}</p>
        {type === 'laptop' ? (
          <>
            <p>CPU: {product.cpu}</p>
            <p>RAM: {product.ram}</p>
          </>
        ) : (
          <>
            <p>Storage: {product.storage}</p>
            <p>Battery: {product.battery}</p>
          </>
        )}
      </div>
      <button onClick={handleAdd} className="mt-6 rounded-xl bg-brand-600 px-4 py-2 font-semibold text-white">
        Add to Cart
      </button>
      {notice ? <p className="mt-3 text-sm font-semibold text-brand-700">{notice}</p> : null}
    </section>
  );
}
