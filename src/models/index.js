const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const User = require("./user")(sequelize, DataTypes);
const Store = require("./store")(sequelize, DataTypes);
const Rating = require("./rating")(sequelize, DataTypes);

// Associations
User.belongsToMany(Store, { through: Rating, foreignKey: "userId" });
Store.belongsToMany(User, { through: Rating, foreignKey: "storeId" });

module.exports = { sequelize, User, Store, Rating };
