// controllers/productController.js
import Product from "../models/Product.js";
import { EInvoiceError } from "../common/invoice-enum.js";

// Get all products
export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCT });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Create new product
export const createProduct = async (req, res) => {
  const { name, type, price, supplierId, stock } = req.body;
  if (!name) 
    return res.status(400).json({ statusCode: 400, message: EInvoiceError.CREATEDPRODUCTNAME });
  try {
    const existingProduct = await Product.findOne({ where: { name, type, supplierId } });
    if (existingProduct) {
      existingProduct.stock += stock;
    if(price) {
      existingProduct.price = price;
    }
      await existingProduct.save();
      return res.status(200).json(existingProduct);
  }
    const newProduct = await Product.create({ name, type, price, supplierId, stock });
    res.status(201).json(newProduct);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Update product
export const updateProduct = async (req, res) => {
  const { name, type, price, supplierId, stock } = req.body;
  try {
    const product = await Product.findByPk(req.params.id);
    console.log(product.name);
    
    if (!product) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCT });

    await product.update({ name, type, price, supplierId, stock });
    res.json({ message: EInvoiceError.UPDATEPRODUCT, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDPRODUCT });

    await product.destroy();
    res.json({ message: EInvoiceError.DELETEPRODUCT  });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR } );
  }
};
