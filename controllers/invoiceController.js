// controllers/invoiceController.js
import Invoice from "../models/Invoice.js";
import InvoiceType from "../models/InvoiceType.js";
import WarehouseProduct from "../models/WarehouseProduct.js";
import sequelize from "../db.js";
import Product from "../models/Product.js";
import logger from "../utils/logger.js";
import { EInvoiceError } from "../common/invoice-enum.js";
// Get all invoices
export const getAllInvoice = async (req, res) => {
  try {
    const invoices = await Invoice.findAll();
    res.json(invoices);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
const ETypeInvoice = {
  IMPORT: 1,
  EXPORT: 2,
};
// Get invoice by ID
export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICE });
    res.json(invoice);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
// Create new invoice
export const createInvoice = async (req, res) => {
  const { typeId, warehouseId, userId, date, productlist, cash } = req.body;

  const transaction = await sequelize.transaction();
  try {
    if (!typeId) {
      logger.warn("Invoice typeId missing", { body: req.body });
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.TYPEIDINVOICE });
    }
    const type = await InvoiceType.findByPk(typeId, { transaction });
    if (!type) {
      logger.warn("Invoice creation failed: invalid typeId", { typeId });
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.TYPEINVOICE });
    }
    const productIds = productlist.map (p => p.productId);
  let total = 0;
    if(typeId === ETypeInvoice.EXPORT) {
   for(let i = 0; i < productIds.length; i++) {
    const product = await Product.findOne({ where: { id: productIds[i] }, transaction });
    if(!product) {
      await transaction.rollback();
      logger.warn("Invoice creation failed: product not found", { productId: productIds[i], warehouseId });
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.PRODUCTINVOICE } );
    }
    total += product.price * productlist[i].quantity;
    const warehouseProducts = await WarehouseProduct.findAll({where: { warehouseId, productId: productIds },transaction});
      const wp = warehouseProducts[i];
      const orderedProduct = productlist.find(p => p.productId === wp.productId);
      if(wp.quantity < orderedProduct.quantity) {
        await transaction.rollback();
        logger.warn("Invoice creation failed: insufficient stock", { productId: wp.productId, warehouseId, available: wp.quantity, requested: orderedProduct.quantity });
        return res.status(400).json({ statusCode: 400, message: EInvoiceError.WPINVOICE } );
      }
      wp.quantity -= orderedProduct.quantity;
      await wp.save({ transaction });
    if(total > cash) {
      await transaction.rollback();
      logger.warn("Invoice creation failed: insufficient cash", { total, cash });
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.TOTALCASHINVOICE } );
    }
  }}
  if(typeId === ETypeInvoice.IMPORT) {
    if (cash !== 0){
      logger.warn("Invoice creation failed: invalid cash for import", { cash });
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.CASHINVOICE } );
    }
  for(let i = 0; i < productIds.length; i++) {
    const product = await Product.findOne({ where: { id: productIds[i] }, transaction });
    if(!product) {
      logger.warn("Invoice creation failed: product not found", { productId: productIds[i], warehouseId });
      await transaction.rollback();
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.PRODUCTINVOICE } );
    }
    const warehouseProducts = await WarehouseProduct.findAll({where: { warehouseId, productId: productIds },transaction});
      const wp = warehouseProducts[i];
      const orderedProduct = productlist.find(p => p.productId === wp.productId);
      wp.quantity += orderedProduct.quantity;

      await wp.save({ transaction });}
  }
  const newInvoice = await Invoice.create({ typeId, warehouseId, userId, total, date },{raw: false}, { transaction });
  
  await transaction.commit();
  logger.info("Invoice created successfully", { invoiceId: newInvoice.id, typeId, warehouseId, userId, total, date });
  const change = cash - total;  
  const responseInvoice = newInvoice.toJSON();
  responseInvoice.change = change;
    res.status(201).json(responseInvoice);
  } catch (err) {
    await transaction.rollback();
    logger.error("Invoice creation failed: server error", { error: err.message , stack: err.stack });
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Update invoice
export const updateInvoice = async (req, res) => {
  const { typeId, warehouseId, userId, total, date } = req.body;
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICE });

    await invoice.update({ typeId, warehouseId, userId, total, date });
    res.json({ message: EInvoiceError.UPDATEINVOICE, invoice });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Delete invoice
export const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findByPk(req.params.id);
    if (!invoice) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDINVOICE });

    await invoice.destroy();
    res.json({ message: EInvoiceError.DELETEINVOICE });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
