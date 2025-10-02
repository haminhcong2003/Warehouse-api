import express from "express";
import {
  getAllWarehouseProduct,
  getWarehouseProductById,
  createWarehouseProduct,
  updateWarehouseProduct,
  deleteWarehouseProduct,
} from "../controllers/warehouseProductController.js";

const router = express.Router();

router.get("/", getAllWarehouseProduct);
router.get("/:id", getWarehouseProductById);
router.post("/", createWarehouseProduct);
router.put("/:id", updateWarehouseProduct);
router.delete("/:id", deleteWarehouseProduct);

export default router;
