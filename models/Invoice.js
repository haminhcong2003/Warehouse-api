import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Warehouse from "./Warehouse.js";
import User from "./User.js";
import InvoiceType from "./InvoiceType.js";
const Invoice = sequelize.define("Invoices", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  typeId : {
    type : DataTypes.INTEGER,
    allowNull : false,
    references: {
    model: "InvoiceTypes",
    key: "id",
  },
  },
  warehouseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  total: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },
  date: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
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
  tableName: "Invoices",
  timestamps: false   // ✅ nên đặt rõ ràng
});

// Quan hệ
Warehouse.hasMany(Invoice, { foreignKey: "warehouseId" });
Invoice.belongsTo(Warehouse, { foreignKey: "warehouseId" });

User.hasMany(Invoice, { foreignKey: "userId" });
Invoice.belongsTo(User, { foreignKey: "userId" });

Invoice.belongsTo(InvoiceType, { foreignKey: "typeId", as: "invoiceType" });
InvoiceType.hasMany(Invoice, { foreignKey: "typeId", as: "invoices" });

export default Invoice;
