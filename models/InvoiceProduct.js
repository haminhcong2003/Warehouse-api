import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Invoice from "./Invoice.js";
import Product from "./Product.js";

const InvoiceProduct = sequelize.define("InvoiceProducts", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  invoiceId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  createdAt: {
    allowNull: false,
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  updatedAt: {
    allowNull: false,
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
}, {
  tableName: "InvoiceProducts",
  timestamps: false, // có createdAt, updatedAt
});

// Quan hệ N-N giữa Invoice và Product qua InvoiceProduct
Invoice.belongsToMany(Product, { through: InvoiceProduct, foreignKey: "invoiceId", as: "products" });
Product.belongsToMany(Invoice, { through: InvoiceProduct, foreignKey: "productId", as: "invoices" });

export default InvoiceProduct;
