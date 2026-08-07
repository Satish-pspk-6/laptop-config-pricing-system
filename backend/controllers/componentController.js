import Component from "../models/Component.js";
import ComponentPriceHistory from "../models/ComponentPriceHistory.js";

export const getComponents = async (req, res, next) => {
  try {
    const { category, search, isActive } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (isActive !== undefined) filter.isActive = isActive === "true";
    if (search) filter.$text = { $search: search };

    const components = await Component.find(filter).sort({ category: 1, name: 1 });
    res.json(components);
  } catch (err) {
    next(err);
  }
};

export const getComponentById = async (req, res, next) => {
  try {
    const component = await Component.findById(req.params.id);
    if (!component) return res.status(404).json({ message: "Component not found" });
    res.json(component);
  } catch (err) {
    next(err);
  }
};

export const createComponent = async (req, res, next) => {
  try {
    const component = await Component.create(req.body);
    res.status(201).json(component);
  } catch (err) {
    next(err);
  }
};

export const updateComponent = async (req, res, next) => {
  try {
    const component = await Component.findById(req.params.id);
    if (!component) return res.status(404).json({ message: "Component not found" });

    const { currentPrice } = req.body;
    const priceChanged =
      currentPrice !== undefined && Number(currentPrice) !== component.currentPrice;

    if (priceChanged) {
      await ComponentPriceHistory.create({
        component: component._id,
        oldPrice: component.currentPrice,
        newPrice: Number(currentPrice),
        changedBy: req.user._id,
      });
    }

    Object.assign(component, req.body);
    await component.save();
    res.json(component);
  } catch (err) {
    next(err);
  }
};

// Soft delete only — old configurations reference this component and must keep resolving
export const deleteComponent = async (req, res, next) => {
  try {
    const component = await Component.findById(req.params.id);
    if (!component) return res.status(404).json({ message: "Component not found" });
    component.isActive = false;
    await component.save();
    res.json({ message: "Component deactivated", component });
  } catch (err) {
    next(err);
  }
};

export const getComponentPriceHistory = async (req, res, next) => {
  try {
    const history = await ComponentPriceHistory.find({ component: req.params.id })
      .populate("changedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    next(err);
  }
};
