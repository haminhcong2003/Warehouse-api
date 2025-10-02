// models/WarehouseProduct.js
import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Warehouse from "./Warehouse.js";
import Product from "./Product.js";

const WarehouseProduct = sequelize.define("WarehouseProducts", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  warehouseId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  productId: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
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
  timestamps: false,
  tableName: "WarehouseProducts",
  indexes: [
    {
      unique: true,
      fields: ["warehouseId", "productId"], // ✅ mỗi kho chỉ có 1 record cho mỗi sản phẩm
    },
  ],
});

// Quan hệ Many-to-Many
Warehouse.belongsToMany(Product, { through: WarehouseProduct, foreignKey: "warehouseId" });
Product.belongsToMany(Warehouse, { through: WarehouseProduct, foreignKey: "productId" });

export default WarehouseProduct;
