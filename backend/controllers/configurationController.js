import Configuration from "../models/Configuration.js";
import Component from "../models/Component.js";

// Server is the single source of truth for totals — never trust a client-sent total.
const calculateTotals = (components, taxPercent = 18, discountPercent = 0) => {
  const subtotal = components.reduce((sum, c) => sum + c.priceAtSelection, 0);
  const discountAmount = +(subtotal * (discountPercent / 100)).toFixed(2);
  const taxableAmount = subtotal - discountAmount;
  const taxAmount = +(taxableAmount * (taxPercent / 100)).toFixed(2);
  const grandTotal = +(taxableAmount + taxAmount).toFixed(2);
  return { subtotal, discountAmount, taxAmount, grandTotal, taxPercent, discountPercent };
};

// Given an array of component IDs, fetch CURRENT prices and build the snapshot array.
// This is only ever called at create-time or when editing a draft — never for a
// finalized configuration, which must stay frozen.
const buildComponentSnapshot = async (componentIds) => {
  const components = await Component.find({ _id: { $in: componentIds } });
  if (components.length !== componentIds.length) {
    throw new Error("One or more selected components could not be found");
  }
  return components.map((c) => ({
    component: c._id,
    category: c.category,
    name: c.name,
    specs: c.specs,
    priceAtSelection: c.currentPrice,
  }));
};

export const createConfiguration = async (req, res, next) => {
  try {
    const { configName, customerName, componentIds, taxPercent, discountPercent } = req.body;
    if (!configName || !Array.isArray(componentIds) || componentIds.length === 0) {
      return res.status(400).json({ message: "configName and componentIds are required" });
    }

    const snapshot = await buildComponentSnapshot(componentIds);
    const pricingSnapshot = calculateTotals(snapshot, taxPercent, discountPercent);

    const config = await Configuration.create({
      configName,
      customerName,
      createdBy: req.user._id,
      components: snapshot,
      pricingSnapshot,
    });

    res.status(201).json(config);
  } catch (err) {
    next(err);
  }
};

export const updateConfiguration = async (req, res, next) => {
  try {
    const config = await Configuration.findById(req.params.id);
    if (!config) return res.status(404).json({ message: "Configuration not found" });
    if (config.status === "finalized") {
      return res.status(400).json({ message: "Finalized configurations cannot be edited" });
    }

    const { configName, customerName, componentIds, taxPercent, discountPercent } = req.body;

    if (configName !== undefined) config.configName = configName;
    if (customerName !== undefined) config.customerName = customerName;

    if (Array.isArray(componentIds)) {
      // Re-fetch CURRENT prices — a draft's pricing is meant to track live prices
      // until it's finalized.
      config.components = await buildComponentSnapshot(componentIds);
    }

    config.pricingSnapshot = calculateTotals(
      config.components,
      taxPercent ?? config.pricingSnapshot.taxPercent,
      discountPercent ?? config.pricingSnapshot.discountPercent
    );

    await config.save();
    res.json(config);
  } catch (err) {
    next(err);
  }
};

export const finalizeConfiguration = async (req, res, next) => {
  try {
    const config = await Configuration.findById(req.params.id);
    if (!config) return res.status(404).json({ message: "Configuration not found" });
    config.status = "finalized";
    await config.save();
    res.json(config);
  } catch (err) {
    next(err);
  }
};

export const getConfigurations = async (req, res, next) => {
  try {
    const { search, status, createdBy, dateFrom, dateTo } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (createdBy) filter.createdBy = createdBy;
    if (search) filter.$text = { $search: search };
    if (dateFrom || dateTo) {
      filter.createdAt = {};
      if (dateFrom) filter.createdAt.$gte = new Date(dateFrom);
      if (dateTo) filter.createdAt.$lte = new Date(dateTo);
    }

    const configs = await Configuration.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });
    res.json(configs);
  } catch (err) {
    next(err);
  }
};

export const getConfigurationById = async (req, res, next) => {
  try {
    const config = await Configuration.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );
    if (!config) return res.status(404).json({ message: "Configuration not found" });
    res.json(config);
  } catch (err) {
    next(err);
  }
};

export const deleteConfiguration = async (req, res, next) => {
  try {
    const config = await Configuration.findByIdAndDelete(req.params.id);
    if (!config) return res.status(404).json({ message: "Configuration not found" });
    res.json({ message: "Configuration deleted" });
  } catch (err) {
    next(err);
  }
};
