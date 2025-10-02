import express from "express";
import {
  getAllWarehouse,
  getWarehouseById,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse
} from "../controllers/warehouseController.js";

const router = express.Router();

router.get("/", getAllWarehouse);
router.get("/:id", getWarehouseById);
router.post("/", createWarehouse);
router.put("/:id", updateWarehouse);
router.delete("/:id", deleteWarehouse);

export default router;
