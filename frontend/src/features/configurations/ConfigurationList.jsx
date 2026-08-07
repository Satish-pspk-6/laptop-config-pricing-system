import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchConfigurations, deleteConfiguration } from "./configurationSlice";

export default function ConfigurationList() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.configurations);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    const timer = setTimeout(() => dispatch(fetchConfigurations(params)), 300);
    return () => clearTimeout(timer);
  }, [dispatch, search, statusFilter]);

  const handleDelete = (id) => {
    if (confirm("Delete this configuration? This cannot be undone.")) {
      dispatch(deleteConfiguration(id));
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-slate-800">Saved Quotations</h1>
        <Link
          to="/"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          + New Configuration
        </Link>
      </div>

      <div className="flex gap-3">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by config name or customer..."
          className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
        >
          <option value="">All statuses</option>
          <option value="draft">Draft</option>
          <option value="finalized">Finalized</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-slate-600 text-left">
            <tr>
              <th className="px-4 py-2">Config Name</th>
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Total</th>
              <th className="px-4 py-2">Created</th>
              <th className="px-4 py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {status === "loading" && (
              <tr><td colSpan={6} className="px-4 py-4 text-center text-slate-400">Loading...</td></tr>
            )}
            {items.map((c) => (
              <tr key={c._id} className="border-t border-slate-100">
                <td className="px-4 py-2 font-medium text-slate-800">{c.configName}</td>
                <td className="px-4 py-2">{c.customerName || "-"}</td>
                <td className="px-4 py-2">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      c.status === "finalized"
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="px-4 py-2">₹{c.pricingSnapshot?.grandTotal?.toLocaleString("en-IN")}</td>
                <td className="px-4 py-2 text-slate-500">
                  {new Date(c.createdAt).toLocaleDateString()}
                </td>
                <td className="px-4 py-2 text-right space-x-2">
                  <Link to={`/configurations/${c._id}`} className="text-indigo-600 hover:underline text-xs font-medium">
                    View
                  </Link>
                  <button onClick={() => handleDelete(c._id)} className="text-red-600 hover:underline text-xs font-medium">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {status === "succeeded" && items.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-4 text-center text-slate-400">No configurations found</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
