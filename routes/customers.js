import express from "express";
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";
import { verifyToken } from "../middlewares/verifyToken.js"; // đổi đường dẫn nếu cần
import { authorizeRole } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Các route sử dụng verifyToken
router.get("/", verifyToken, getAllCustomers);
router.get("/:id", verifyToken, getCustomerById);
router.post("/", verifyToken, authorizeRole(["admin"]), createCustomer);
router.put("/:id", verifyToken, authorizeRole(["admin"]), updateCustomer);
router.delete("/:id", verifyToken, authorizeRole(["admin"]), deleteCustomer);

export default router;
1