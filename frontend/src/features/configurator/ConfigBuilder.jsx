import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchComponents } from "../components/componentSlice";
import {
  setConfigName,
  setCustomerName,
  selectComponent,
  saveConfiguration,
  resetConfigurator,
} from "./configuratorSlice";
import PriceBreakdown from "./PriceBreakdown";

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

export default function ConfigBuilder() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items: components } = useSelector((s) => s.components);
  const { configName, customerName, selections, status, error } = useSelector(
    (s) => s.configurator
  );

  useEffect(() => {
    dispatch(fetchComponents({ isActive: true }));
  }, [dispatch]);

  const handleSave = async () => {
    if (!configName.trim()) {
      alert("Please enter a configuration name");
      return;
    }
    const componentIds = Object.values(selections).map((c) => c._id);
    if (componentIds.length === 0) {
      alert("Select at least one component");
      return;
    }
    const result = await dispatch(
      saveConfiguration({ configName, customerName, componentIds })
    );
    if (saveConfiguration.fulfilled.match(result)) {
      dispatch(resetConfigurator());
      navigate("/configurations");
    }
  };

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-5">
        <h1 className="text-2xl font-semibold text-slate-800">Build a Configuration</h1>

        <div className="bg-white rounded-xl shadow-sm p-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Configuration Name</label>
            <input
              value={configName}
              onChange={(e) => dispatch(setConfigName(e.target.value))}
              placeholder="e.g. Business Laptop - Standard"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-500 mb-1">Customer Name (optional)</label>
            <input
              value={customerName}
              onChange={(e) => dispatch(setCustomerName(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        {CATEGORIES.map((category) => {
          const options = components.filter((c) => c.category === category);
          const selected = selections[category];
          return (
            <div key={category} className="bg-white rounded-xl shadow-sm p-5">
              <h3 className="font-medium text-slate-700 mb-3">{category}</h3>
              {options.length === 0 ? (
                <p className="text-sm text-slate-400">No {category} components available yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {options.map((c) => (
                    <button
                      key={c._id}
                      onClick={() => dispatch(selectComponent(c))}
                      className={`text-left border rounded-lg px-3 py-2 text-sm transition ${
                        selected?._id === c._id
                          ? "border-indigo-600 bg-indigo-50"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="font-medium text-slate-800">{c.name}</div>
                      <div className="text-slate-500">{c.brand}</div>
                      <div className="text-indigo-600 font-medium">
                        ₹{c.currentPrice.toLocaleString("en-IN")}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {error && (
          <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded p-2">
            {error}
          </div>
        )}

        <button
          onClick={handleSave}
          disabled={status === "loading"}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg transition disabled:opacity-60"
        >
          {status === "loading" ? "Saving..." : "Save Configuration"}
        </button>
      </div>

      <div>
        <PriceBreakdown selections={selections} />
      </div>
    </div>
  );
}
