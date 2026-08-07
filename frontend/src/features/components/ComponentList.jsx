import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchComponents,
  createComponent,
  updateComponent,
  deleteComponent,
} from "./componentSlice";

const CATEGORIES = [
  "Processor",
  "RAM",
  "Storage",
  "GraphicsCard",
  "Display",
  "Battery",
  "Keyboard",
  "OS",
];

const emptyForm = { category: "Processor", name: "", brand: "", currentPrice: "" };

export default function ComponentList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.components);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [categoryFilter, setCategoryFilter] = useState("");

  useEffect(() => {
    dispatch(fetchComponents({ isActive: true }));
  }, [dispatch]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, currentPrice: Number(form.currentPrice) };
    if (editingId) {
      await dispatch(updateComponent({ id: editingId, payload }));
    } else {
      await dispatch(createComponent(payload));
    }
    setForm(emptyForm);
    setEditingId(null);
  };

  const startEdit = (c) => {
    setEditingId(c._id);
    setForm({ category: c.category, name: c.name, brand: c.brand || "", currentPrice: c.currentPrice });
  };

  const handleDeactivate = (id) => {
    if (confirm("Deactivate this component? Existing quotations won't be affected.")) {
      dispatch(deleteComponent(id));
    }
  };

  const filtered = categoryFilter ? items.filter((c) => c.category === categoryFilter) : items;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold text-slate-800">Component Management</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm p-5 grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
          <select name="category" value={form.category} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm">
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Name</label>
          <input name="name" required value={form.name} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Brand</label>
          <input name="brand" value={form.brand} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 mb-1">Price (₹)</label>
          <input name="currentPrice" type="number" min="0" required value={form.currentPrice} onChange={handleChange} className="w-full border border-slate-300 rounded-lg px-2 py-2 text-sm" />
        </div>
        <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-lg transition">
          {editingId ? "Update Component" : "Add Component"}
        </button>
      </form>

      <div className="flex items-center gap-2">
        <label className="text-sm text-slate-500">Filter:</label>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="border border-slate-300 rounded-lg px-2 py-1 text-sm">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-2">Category</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Brand</th>
              <th className="px-4 py-2">Price</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {status === "loading" && (
              <tr><td colSpan={5} className="px-4 py-4 text-center text-slate-400">Loading...</td></tr>
            )}
            {filtered.map((c) => (
              <tr key={c._id} className="border-t border-slate-100">
                <td className="px-4 py-2">{c.category}</td>
                <td className="px-4 py-2">{c.name}</td>
                <td className="px-4 py-2">{c.brand}</td>
                <td className="px-4 py-2">₹{c.currentPrice.toLocaleString("en-IN")}</td>
                <td className="px-4 py-2 text-right space-x-2">
                  <button onClick={() => startEdit(c)} className="text-indigo-600 hover:underline text-xs font-medium">Edit</button>
                  <button onClick={() => handleDeactivate(c._id)} className="text-red-600 hover:underline text-xs font-medium">Deactivate</button>
                </td>
              </tr>
            ))}
            {status === "succeeded" && filtered.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-4 text-center text-slate-400">No components found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
