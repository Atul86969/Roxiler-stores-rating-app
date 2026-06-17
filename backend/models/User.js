const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
 name: {
  type: DataTypes.STRING,
  allowNull: false
 },

 email: {
  type: DataTypes.STRING,
  unique: true
 },

 password: {
  type: DataTypes.STRING,
  allowNull: false
 },

 address: {
  type: DataTypes.STRING(400)
 },

 role: {
  type: DataTypes.ENUM(
   "ADMIN",
   "USER",
   "OWNER"
  ),
  defaultValue: "USER"
 }
});

module.exports = User;