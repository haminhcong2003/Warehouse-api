import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const ProductType = sequelize.define("ProductTypes", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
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
  tableName: "ProductTypes"   // ✅ đổi từ "User" sang "Users"
});
// Roles.belongsTo(Roles, { foreignKey: "userid", as: "role" });

export default ProductType;
