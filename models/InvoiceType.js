import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const InvoiceType = sequelize.define("InvoiceTypes", {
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
  tableName: "InvoiceTypes"   // ✅ đổi từ "User" sang "Users"
});
// Roles.belongsTo(Roles, { foreignKey: "userid", as: "role" });

export default InvoiceType;
