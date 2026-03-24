import { Link } from 'react-router-dom';

export default function ProductCard({ product, type, onAdd }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft transition hover:-translate-y-1">
      <div className="mb-2 inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-700">
        {type}
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900">{product.name}</h3>
      <p className="mt-2 text-sm text-slate-500">Brand: {product.brand}</p>
      <p className="text-sm text-slate-500">Price: ${product.price}</p>
      <div className="mt-4 flex gap-2">
        <Link
          to={`/products/${type.toLowerCase()}/${product.id}`}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
        >
          View Details
        </Link>
        <button
          onClick={() => onAdd(product.id, type.toLowerCase())}
          className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
