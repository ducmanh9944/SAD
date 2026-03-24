export default function CartItem({ item, onQuantityChange, onRemove }) {
  return (
    <div className="grid items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 md:grid-cols-[1fr_140px_100px_auto]">
      <div>
        <p className="font-semibold text-slate-800">Product #{item.product_id}</p>
        <p className="text-sm capitalize text-slate-500">Type: {item.product_type}</p>
      </div>

      <input
        type="number"
        min="1"
        value={item.quantity}
        onChange={(event) => onQuantityChange(item.id, Number(event.target.value))}
        className="rounded-lg border border-slate-300 px-3 py-2"
      />

      <p className="text-sm font-semibold text-slate-600">x{item.quantity}</p>

      <button onClick={() => onRemove(item.id)} className="rounded-lg bg-rose-600 px-3 py-2 text-sm font-semibold text-white">
        Remove
      </button>
    </div>
  );
}
