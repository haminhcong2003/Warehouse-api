// app.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import customerRoutes from "./routes/customers.js";
import productRoutes from "./routes/products.js";
import authRoutes from "./routes/auth.js";
import invoiceRoutes from "./routes/invoice.js";
import warehouseRoutes from "./routes/warehouse.js";
import roleRoutes from "./routes/Role.js";
import invoiceTypeRoutes from "./routes/invoicetype.js";
import productTypeRoutes from "./routes/productType.js";
import warehouseProductRoute from "./routes/warehouseProduct.js";
dotenv.config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// auth routes (public)
app.use("/v1/api/auth", authRoutes);

// protected routes (đã check token trong route file rồi)
app.use("/v1/api/customers", customerRoutes);
app.use("/v1/api/products", productRoutes);
app.use("/v1/api/invoices", invoiceRoutes);
app.use("/v1/api/warehouses", warehouseRoutes);
app.use("/v1/api/warehouse-products", warehouseProductRoute);
app.use("/v1/api/roles", roleRoutes);
app.use("/v1/api/invoices/types", invoiceTypeRoutes);
app.use("/v1/api/products/types", productTypeRoutes);
// test endpoint
app.get("/", (req, res) => res.send("Warehouse API is running 🚀"));

export default app;
