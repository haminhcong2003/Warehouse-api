import ProductType from "../models/ProductType.js";
import { EInvoiceError } from "../common/invoice-enum.js";
// Get all types
export const getAllProductType = async (req, res) => {
  try {
    const type = await ProductType.findAll();
    if (type.length === 0) {
      return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCTTYPE } );
    }
    res.json(type);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Get type by ID
export const getProductTypeById = async (req, res) => {
  try { 
    const type = await ProductType.params.id;
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCTTYPE } );
    res.json(type);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Create new type
export const createProductType = async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ statusCode: 400, message: EInvoiceError.CREATEDPRODUCTNAME });

  try {
    const existingProductType = await ProductType.findOne({ where: { name } });
    if (existingProductType) {
      return res.status(400).json({ statusCode: 400, message: EInvoiceError.PRODUCTTYPEEXITS } );
    }

    const newProductType = await ProductType.create({ name});
    res.status(201).json(newProductType);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Update type
export const updateProductType = async (req, res) => {
  const { name} = req.body;
  try {
    const type = await ProductType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCTTYPE } );

    await type.update({ name});
    res.json({ message: EInvoiceError.UPDATEPRODUCTTYPE, ProductType });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Delete type
export const deleteProductType = async (req, res) => {
  try {
    const type = await ProductType.findByPk(req.params.id);
    if (!type) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCTTYPE } );

    await type.destroy();
    res.json({ message: EInvoiceError.DELETEPRODUCTTYPE  });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};
