const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

User.hasMany(Rating);
Rating.belongsTo(User);

Store.hasMany(Rating);
Rating.belongsTo(Store);

User.hasOne(Store, {
 foreignKey: "ownerId"
});

Store.belongsTo(User, {
 foreignKey: "ownerId"
});

module.exports = {
 User,
 Store,
 Rating
};