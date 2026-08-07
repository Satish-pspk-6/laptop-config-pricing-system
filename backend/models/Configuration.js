import mongoose from "mongoose";

// Each selected component is SNAPSHOTTED (name/category/price copied in) rather than
// only referenced. This is what preserves historical pricing: if Component.currentPrice
// changes later, priceAtSelection here stays untouched.
const selectedComponentSchema = new mongoose.Schema(
  {
    component: { type: mongoose.Schema.Types.ObjectId, ref: "Component", required: true },
    category: { type: String, required: true },
    name: { type: String, required: true },
    specs: { type: mongoose.Schema.Types.Mixed, default: {} },
    priceAtSelection: { type: Number, required: true },
  },
  { _id: false }
);

const configurationSchema = new mongoose.Schema(
  {
    configName: { type: String, required: true, trim: true },
    customerName: { type: String, trim: true, default: "" },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["draft", "finalized"], default: "draft" },

    components: { type: [selectedComponentSchema], default: [] },

    pricingSnapshot: {
      subtotal: { type: Number, default: 0 },
      taxPercent: { type: Number, default: 18 },
      taxAmount: { type: Number, default: 0 },
      discountPercent: { type: Number, default: 0 },
      discountAmount: { type: Number, default: 0 },
      grandTotal: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

configurationSchema.index({ configName: "text", customerName: "text" });
configurationSchema.index({ createdBy: 1, createdAt: -1 });

export default mongoose.model("Configuration", configurationSchema);
