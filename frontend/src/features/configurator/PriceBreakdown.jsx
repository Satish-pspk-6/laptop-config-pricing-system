const TAX_PERCENT = 18;

export default function PriceBreakdown({ selections }) {
  const items = Object.values(selections);
  const subtotal = items.reduce((sum, c) => sum + c.currentPrice, 0);
  const taxAmount = +(subtotal * (TAX_PERCENT / 100)).toFixed(2);
  const grandTotal = +(subtotal + taxAmount).toFixed(2);

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 sticky top-6">
      <h2 className="font-semibold text-slate-800 mb-3">Price Breakdown</h2>
      {items.length === 0 ? (
        <p className="text-sm text-slate-400">Select components to see pricing.</p>
      ) : (
        <div className="space-y-2 text-sm">
          {items.map((c) => (
            <div key={c.category} className="flex justify-between text-slate-600">
              <span>{c.category}: {c.name}</span>
              <span>₹{c.currentPrice.toLocaleString("en-IN")}</span>
            </div>
          ))}
          <hr className="my-2" />
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Tax ({TAX_PERCENT}%)</span>
            <span>₹{taxAmount.toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between font-semibold text-slate-800 text-base pt-1">
            <span>Grand Total</span>
            <span>₹{grandTotal.toLocaleString("en-IN")}</span>
          </div>
          <p className="text-xs text-slate-400 pt-2">
            Note: this is a live preview. The server recalculates and freezes the final total on save.
          </p>
        </div>
      )}
    </div>
  );
}
