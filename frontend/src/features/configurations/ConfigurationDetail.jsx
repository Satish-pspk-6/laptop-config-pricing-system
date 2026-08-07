import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { fetchConfigurationById } from "./configurationSlice";
import api from "../../api/axiosInstance";

export default function ConfigurationDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current } = useSelector((s) => s.configurations);

  useEffect(() => {
    dispatch(fetchConfigurationById(id));
  }, [dispatch, id]);

  if (!current) return <p className="text-slate-400">Loading...</p>;

  const handleFinalize = async () => {
    await api.patch(`/configurations/${id}/finalize`);
    dispatch(fetchConfigurationById(id));
  };

  const { pricingSnapshot } = current;

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <Link to="/configurations" className="text-sm text-indigo-600 hover:underline">
        ← Back to Saved Quotations
      </Link>

      <div className="bg-white rounded-xl shadow-sm p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-xl font-semibold text-slate-800">{current.configName}</h1>
            <p className="text-sm text-slate-500">
              {current.customerName || "No customer name"} · Created{" "}
              {new Date(current.createdAt).toLocaleDateString()} by {current.createdBy?.name}
            </p>
          </div>
          <span
            className={`text-xs px-2 py-1 rounded-full h-fit ${
              current.status === "finalized"
                ? "bg-green-100 text-green-700"
                : "bg-amber-100 text-amber-700"
            }`}
          >
            {current.status}
          </span>
        </div>

        <div className="border rounded-lg divide-y">
          {current.components.map((c) => (
            <div key={c.category} className="flex justify-between px-4 py-2 text-sm">
              <div>
                <span className="font-medium text-slate-700">{c.category}:</span>{" "}
                <span className="text-slate-600">{c.name}</span>
              </div>
              <span className="text-slate-700">₹{c.priceAtSelection.toLocaleString("en-IN")}</span>
            </div>
          ))}
        </div>

        <div className="space-y-1 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>₹{pricingSnapshot.subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Tax ({pricingSnapshot.taxPercent}%)</span>
            <span>₹{pricingSnapshot.taxAmount.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between font-semibold text-slate-800 text-base pt-1 border-t">
            <span>Grand Total</span>
            <span>₹{pricingSnapshot.grandTotal.toLocaleString("en-IN")}</span>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          These prices are frozen at the time this configuration was saved. Later changes to
          component prices in the catalog will not affect this quotation.
        </p>

        {current.status === "draft" && (
          <button
            onClick={handleFinalize}
            className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
          >
            Finalize Quotation
          </button>
        )}
      </div>
    </div>
  );
}
