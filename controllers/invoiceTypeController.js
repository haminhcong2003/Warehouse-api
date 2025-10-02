import InvoiceType from "../models/InvoiceType.js";
import { EInvoiceError } from "../common/invoice-enum.js";
// Get all types
export const getAllInvoiceType = async (req, res) => {
  try {
    const type = await InvoiceType.findAll();
    if (type.length === 0) {
      return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICETYPE } );
    }
    res.json(type);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Get type by ID
export const getInvoiceTypeById = async (req, res) => {
  try {
    const type = await InvoiceType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICETYPE });
    res.json(type);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Create new type
export const createInvoiceType = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ statusCode: 400, message: EInvoiceError.CREATETYPENAME });
  try {
    const existingInvoiceType = await InvoiceType.findOne({ where: { name } });
    if (existingInvoiceType) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.INVOICETYPEEXITS });
    }

    const newInvoiceType = await InvoiceType.create({ name});
    res.status(201).json(newInvoiceType);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Update type
export const updateInvoiceType = async (req, res) => {
  const { name} = req.body;
  try {
    const type = await InvoiceType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICETYPE });
    await type.update({ name});
    res.json({ message: EInvoiceError.UPDATEINVOICETYPE , type });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};
  
// Delete type
export const deleteInvoiceType = async (req, res) => {
  try {
    const type = await InvoiceType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICETYPE });
    await type.destroy();
    res.json({ message: EInvoiceError.DELETEINVOICETYPE });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};
