// controllers/customerController.js
import Customer from "../models/Customer.js";
import { EInvoiceError } from "../common/invoice-enum.js";

// Get all customers
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll();
    res.json(customers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500,  error: EInvoiceError.ERROR });
  }
};


// Get customer by ID
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDCUSTOMER });
    res.json(customer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Create new customer
export const createCustomer = async (req, res) => {
  const { name, address, email, phone } = req.body;
  if (!name) return res.status(400).json({ statusCode: 400,  message: EInvoiceError.CREATEDNAME });
  try {
    const user = await Customer.findOne({ where: { name } });
    if (user) return res.status(400).json({ statusCode: 400, message: EInvoiceError.CUSTOMERUSER });
    const newCustomer = await Customer.create({ name, address, phone, email });
    res.status(201).json(newCustomer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Update customer
export const updateCustomer = async (req, res) => {
  const { name, address, phone } = req.body;
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDCUSTOMER });

    await customer.update({ name, address, phone });
    res.json({ message: EInvoiceError.UPDATECUSTOMER , customer });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};

// Delete customer
export const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);
    if (!customer) return res.status(404).json({ statusCode: 404, message: EInvoiceError.CRUDCUSTOMER });

    await customer.destroy();
    res.json({ message: EInvoiceError.DELETECUSTOMER });
  } catch (err) {
    console.error(err);
    res.status(500).json({ statusCode: 500, error: EInvoiceError.ERROR });
  }
};
