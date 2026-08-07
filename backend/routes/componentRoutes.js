import express from "express";
import {
  getComponents,
  getComponentById,
  createComponent,
  updateComponent,
  deleteComponent,
  getComponentPriceHistory,
} from "../controllers/componentController.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, getComponents);
router.get("/:id", protect, getComponentById);
router.get("/:id/price-history", protect, getComponentPriceHistory);
router.post("/", protect, adminOnly, createComponent);
router.put("/:id", protect, adminOnly, updateComponent);
router.delete("/:id", protect, adminOnly, deleteComponent);

export default router;
