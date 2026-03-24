import { useEffect, useState } from 'react';
import { createStaffItem, deleteStaffItem, getStaffItems, updateStaffItem } from '../services/api';

const initialForm = {
  name: '',
  description: '',
  price: '',
  quantity: '',
};

export default function ManageItems() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');

  async function loadItems() {
    const data = await getStaffItems();
    setItems(data);
  }

  useEffect(() => {
    loadItems();
  }, []);

  function setEdit(item) {
    setEditingId(item.id);
    setForm({
      name: item.name,
      description: item.description,
      price: String(item.price),
      quantity: String(item.quantity),
    });
  }

  async function onSubmit(event) {
    event.preventDefault();
    const payload = {
      ...form,
      price: Number(form.price),
      quantity: Number(form.quantity),
    };

    try {
      if (editingId) {
        await updateStaffItem(editingId, payload);
        setMessage('Item updated successfully.');
      } else {
        await createStaffItem(payload);
        setMessage('Item created successfully.');
      }
      setForm(initialForm);
      setEditingId(null);
      await loadItems();
    } catch {
      setMessage('Action failed. Check input data.');
    }
  }

  async function onDelete(id) {
    try {
      await deleteStaffItem(id);
      setMessage('Item deleted successfully.');
      await loadItems();
    } catch {
      setMessage('Delete failed.');
    }
  }

  return (
    <section className="space-y-4">
      <form onSubmit={onSubmit} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
        <h1 className="font-display text-2xl font-bold">Item Management</h1>
        <p className="mb-4 text-sm text-slate-500">Create, edit, and delete staff-service items.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Name"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Price"
            type="number"
            step="0.01"
            value={form.price}
            onChange={(event) => setForm((prev) => ({ ...prev, price: event.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Quantity"
            type="number"
            value={form.quantity}
            onChange={(event) => setForm((prev) => ({ ...prev, quantity: event.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-slate-300 px-3 py-2"
            placeholder="Description"
            value={form.description}
            onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
            required
          />
        </div>
        <div className="mt-3 flex gap-2">
          <button className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white" type="submit">
            {editingId ? 'Update Item' : 'Create Item'}
          </button>
          {editingId ? (
            <button
              type="button"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
            >
              Cancel Edit
            </button>
          ) : null}
        </div>
        {message ? <p className="mt-2 text-sm font-semibold text-brand-700">{message}</p> : null}
      </form>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Quantity</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-slate-100">
                <td className="px-4 py-3">{item.name}</td>
                <td className="px-4 py-3">${item.price}</td>
                <td className="px-4 py-3">{item.quantity}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button className="rounded bg-amber-500 px-2 py-1 text-xs font-semibold text-white" onClick={() => setEdit(item)}>
                      Edit
                    </button>
                    <button className="rounded bg-rose-600 px-2 py-1 text-xs font-semibold text-white" onClick={() => onDelete(item.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
