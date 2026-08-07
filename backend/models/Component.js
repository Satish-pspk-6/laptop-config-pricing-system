import mongoose from "mongoose";

const componentSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "Processor",
        "RAM",
        "Storage",
        "GraphicsCard",
        "Display",
        "Battery",
        "Keyboard",
        "OS",
      ],
    },
    name: { type: String, required: true, trim: true },
    brand: { type: String, trim: true },
    specs: { type: mongoose.Schema.Types.Mixed, default: {} },
    currentPrice: { type: Number, required: true, min: 0 },
    isActive: { type: Boolean, default: true }, // soft delete - never hard delete,
    // old configurations reference this component and must keep resolving
  },
  { timestamps: true }
);

componentSchema.index({ name: "text", brand: "text" });
componentSchema.index({ category: 1, isActive: 1 });

export default mongoose.model("Component", componentSchema);
