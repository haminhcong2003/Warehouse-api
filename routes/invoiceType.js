import express from "express";
import {
  getAllInvoiceType,
  getInvoiceTypeById,
  createInvoiceType,
  updateInvoiceType,
  deleteInvoiceType,
} from "../controllers/invoiceTypeController.js";

const router = express.Router();

router.get("/", getAllInvoiceType);
router.get("/:id", getInvoiceTypeById);
router.post("/", createInvoiceType);
router.put("/:id", updateInvoiceType);
router.delete("/:id", deleteInvoiceType);

export default router;
