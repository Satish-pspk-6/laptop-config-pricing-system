import express from "express";
import {
  getConfigurations,
  getConfigurationById,
  createConfiguration,
  updateConfiguration,
  finalizeConfiguration,
  deleteConfiguration,
} from "../controllers/configurationController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/", protect, getConfigurations);
router.get("/:id", protect, getConfigurationById);
router.post("/", protect, createConfiguration);
router.put("/:id", protect, updateConfiguration);
router.patch("/:id/finalize", protect, finalizeConfiguration);
router.delete("/:id", protect, deleteConfiguration);

export default router;
