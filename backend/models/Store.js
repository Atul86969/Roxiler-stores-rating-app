const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Store = sequelize.define("Store", {

ownerId: {
 type: DataTypes.INTEGER
},

 name: {
  type: DataTypes.STRING,
  allowNull: false
 },

 email: {
  type: DataTypes.STRING,
  unique: true
 },

 address: {
  type: DataTypes.STRING(400)
 }
});

module.exports = Store;