import { useEffect, useMemo, useState } from 'react';
import CartItem from '../components/CartItem';
import { fetchLaptopDetail, fetchMobileDetail, getCart, removeCartItem, updateCartItem } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [priceMap, setPriceMap] = useState({});

  async function loadCart() {
    if (!isAuthenticated) {
      setItems([]);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const data = await getCart();
      setItems(data.items || []);
    } catch {
      setError('Cannot load cart.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCart();
  }, [isAuthenticated]);

  useEffect(() => {
    async function hydratePrices() {
      if (!items.length) {
        setPriceMap({});
        return;
      }

      const entries = await Promise.all(
        items.map(async (item) => {
          try {
            const data =
              item.product_type === 'laptop'
                ? await fetchLaptopDetail(item.product_id)
                : await fetchMobileDetail(item.product_id);
            return [item.id, Number(data.price || 0)];
          } catch {
            return [item.id, 0];
          }
        })
      );

      setPriceMap(Object.fromEntries(entries));
    }

    hydratePrices();
  }, [items]);

  async function onQuantityChange(id, quantity) {
    if (quantity < 1) {
      return;
    }
    try {
      await updateCartItem(id, quantity);
      await loadCart();
    } catch {
      setError('Update quantity failed.');
    }
  }

  async function onRemove(id) {
    try {
      await removeCartItem(id);
      await loadCart();
    } catch {
      setError('Remove item failed.');
    }
  }

  const totalQuantity = useMemo(() => items.reduce((acc, item) => acc + Number(item.quantity || 0), 0), [items]);
  const totalPrice = useMemo(
    () =>
      items.reduce((acc, item) => {
        const price = priceMap[item.id] || 0;
        return acc + price * Number(item.quantity || 0);
      }, 0),
    [items, priceMap]
  );

  return (
    <section className="space-y-4">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <h1 className="font-display text-2xl font-bold">Your Cart</h1>
        <p className="text-sm text-slate-500">Manage quantities and remove products.</p>
      </div>

      {!isAuthenticated ? <p className="rounded-xl bg-amber-50 p-4 text-amber-700">Please login to view your cart.</p> : null}
      {loading ? <p className="rounded-xl bg-white p-4">Loading cart...</p> : null}
      {error ? <p className="rounded-xl bg-rose-50 p-4 text-rose-700">{error}</p> : null}

      <div className="space-y-3">
        {items.map((item) => (
          <CartItem key={item.id} item={item} onQuantityChange={onQuantityChange} onRemove={onRemove} />
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold shadow-soft">
        Total Items: {totalQuantity}
        <br />
        Total Price: ${totalPrice.toFixed(2)}
      </div>
    </section>
  );
}
