import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Role from "./role.js";
const Users = sequelize.define("Users", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  username: {
    type: DataTypes.STRING(50),
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
  },
  phone: {
    type: DataTypes.STRING(20),
    allowNull: true,
  },
  roleId : {
    type : DataTypes.INTEGER,
    allowNull : false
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
  tableName: "Users"   // ✅ đổi từ "User" sang "Users"
});
Users.belongsTo(Role, { foreignKey: "roleId", as: "role" });
Role.hasMany(Users, { foreignKey: "roleId", as: "users" });

export default Users;
