const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("store_rating", "root", "root123", {
  host: "localhost",
  dialect: "mysql",
  logging: false
});

module.exports = sequelize;


