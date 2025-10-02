import { QueryTypes } from "sequelize";

export const { UPDATE } = QueryTypes;

export const EInvoiceError = {
  // INVOICE TYPE
  INVOICETYPEEXITS: "InvoiceType already exists",
  CRUDINVOICETYPE: "InvoiceType not found",
  ERROR: "Server error",
  UPDATEINVOICETYPE: "InvoiceType updated",
  DELETEINVOICETYPE: "InvoiceType deleted",

  // AUTH
  USERNAMEPASSWORD: "Username and password required",
  EMAIL: "Email is required",
  PHONE: "Phone number is required",
  ROLE: "Invalid role ID",
  USER: "User already exists",
  EMAILREGEX: "Invalid email format",
  USEREMAIL: "Email already in use",
  PHONEREGEX: "Invalid phone number format",
  USERPHONE: "Phone number already in use",
  CREATEDUSER: "User created",
  LOGINUP: "Invalid username or password",

  // CUSTOMER
  CRUDCUSTOMER: "Customer not found",
  CREATEDNAME: "Name is required",
  CUSTOMERUSER: "Customer already exists",
  UPDATECUSTOMER: "Customer updated",
  DELETECUSTOMER: "Customer deleted",

  // INVOICE
  CRUDINVOICE: "Invoice not found",
  TYPEIDINVOICE: "Invoice type is required",
  TYPEINVOICE: "Invalid invoice type ID",
  TOTALCASHINVOICE: "Insufficient cash provided",
  CASHINVOICE: "Cash should be negative for import invoices",
  UPDATEINVOICE: "Invoice updated",
  DELETEINVOICE: "Invoice deleted",

  // PRODUCT
  CRUDPRODUCT: "Product not found",
  UPDATEPRODUCT: "Product updated",
  DELETEPRODUCT: "Product deleted",
  CREATEDPRODUCTNAME: "Product name is required",

  // PRODUCT TYPE
  CRUDPRODUCTTYPE: "Product Type not found",
  UPDATEPRODUCTTYPE: "Product Type updated",
  DELETEPRODUCTTYPE: "Product Type deleted",
  PRODUCTTYPEEXITS: "Product Type already exists",

  // ROLE
  CRUDROLE: "Role not found",
  UPDATEROLE: "Role updated",
  DELETEROLE: "Role deleted",
  CREATEDROLENAME: "Role name is required",
  ROLEEXITS: "Role already exists",

  // WAREHOUSE
  CRUDWAREHOUSE: "Warehouse not found",
  UPDATEWAREHOUSE: "Warehouse updated",
  DELETEWAREHOUSE: "Warehouse deleted",
  CREATEDWAREHOUSENAME: "Warehouse name is required",
  WAREHOUSEEXITS: "Warehouse already exists",

  // WAREHOUSE PRODUCT
  CRUDWAREHOUSEPRODUCT: "WarehouseProduct not found",
  UPDATEWAREHOUSEPRODUCT: "WarehouseProduct updated",
  DELETEWAREHOUSEPRODUCT: "WarehouseProduct deleted",
  CREATEDWAREHOUSEPRODUCTNAME: "WarehouseProduct name is required",
  WAREHOUSEPRODUCTEXITS: "WarehouseProduct already exists",
};

export const DynamicInvoiceError = {
  PRODUCTINVOICE: (productId, warehouseId) =>
    `Product with ID ${productId} not found in warehouse ${warehouseId}`,

  WPINVOICE: (productId, warehouseId) =>
    `Insufficient stock for product ID ${productId} in warehouse ${warehouseId}`,
};
export default EInvoiceError;