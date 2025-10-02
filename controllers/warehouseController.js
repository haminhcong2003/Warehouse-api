import Warehouse from "../models/Warehouse.js";
import { EInvoiceError } from "../common/invoice-enum.js";

// Get all warehouses
export const getAllWarehouse = async (req, res) => {
  try {
    const warehouses = await Warehouse.findAll();
    if (warehouses.length === 0) {
      return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSE });
    }
    res.json(warehouses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Get warehouse by ID
export const getWarehouseById = async (req, res) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSE });
    res.json(warehouse);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Create new warehouse
export const createWarehouse = async (req, res) => {
  const { name, location } = req.body;
  if (!name) return res.status(400).json({ statusCode: 400, message: EInvoiceError.CREATEDWAREHOUSENAME });

  try {
    const existingWarehouse = await Warehouse.findOne({ where: { name } });
    if (existingWarehouse) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.WAREHOUSEEXITS });
    }

    const newWarehouse = await Warehouse.create({ name, location });
    res.status(201).json(newWarehouse);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Update warehouse
export const updateWarehouse = async (req, res) => {
  const { name, location } = req.body;
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSE });

    await warehouse.update({ name, location });
    res.json({ message: EInvoiceError.UPDATEWAREHOUSE, warehouse });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Delete warehouse
export const deleteWarehouse = async (req, res) => {
  try {
    const warehouse = await Warehouse.findByPk(req.params.id);
    if (!warehouse) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDWAREHOUSE });

    await warehouse.destroy();
    res.json({ message: EInvoiceError.DELETEWAREHOUSE });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
