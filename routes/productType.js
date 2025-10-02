import express from "express";
import {
  getAllProductType,
  getProductTypeById,
  createProductType,
  updateProductType,
  deleteProductType,
} from "../controllers/productTypeController.js";

const router = express.Router();

router.get("/", getAllProductType);
router.get("/:id", getProductTypeById);
router.post("/", createProductType);
router.put("/:id", updateProductType);
router.delete("/:id", deleteProductType);

export default router;
