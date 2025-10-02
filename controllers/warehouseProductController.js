import WarehouseProduct from "../models/WarehouseProduct.js";
import { EInvoiceError } from "../common/invoice-enum.js";

// Get all warehouse products
export const getAllWarehouseProduct = async (req, res) => {
  try {
    const wps = await WarehouseProduct.findAll();
    if (wps.length === 0) {
      return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSEPRODUCT });
    }
    res.json(wps);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Get warehouse product by ID
export const getWarehouseProductById = async (req, res) => {
  try {
    const wp = await WarehouseProduct.findByPk(req.params.id);
    if (!wp) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSEPRODUCT });
    res.json(wp);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Create new warehouse product (gắn sản phẩm vào kho)
export const createWarehouseProduct = async (req, res) => {
  const { warehouseId, productId, quantity } = req.body;
  if (!warehouseId || !productId) {
    return res.status(400).json({ statusCode: 400, message: "warehouseId and productId are required" });
  }

  try {
    // Kiểm tra xem đã tồn tại chưa
    const existingWP = await WarehouseProduct.findOne({ where: { warehouseId, productId } });
    if (existingWP) {
      // Nếu có thì update số lượng
      existingWP.quantity += quantity || 0;
      await existingWP.save();
      return res.json({ message: "Quantity updated", warehouseProduct: existingWP });
    }

    // Nếu chưa có thì tạo mới
    const newWP = await WarehouseProduct.create({ warehouseId, productId, quantity });
    res.status(201).json(newWP);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Update warehouse product
export const updateWarehouseProduct = async (req, res) => {
  const { quantity } = req.body;
  try {
    const wp = await WarehouseProduct.findByPk(req.params.id);
    if (!wp) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSEPRODUCT });

    await wp.update({ quantity });
    res.json({ message: EInvoiceError.UPDATEWAREHOUSEPRODUCT, warehouseProduct: wp });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Delete warehouse product
export const deleteWarehouseProduct = async (req, res) => {
  try {
    const wp = await WarehouseProduct.findByPk(req.params.id);
    if (!wp) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSEPRODUCT });

    await wp.destroy();
    res.json({ message: EInvoiceError.DELETEWAREHOUSEPRODUCT });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
