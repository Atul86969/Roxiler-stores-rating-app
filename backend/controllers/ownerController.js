const { Store, Rating, User } = require("../models");

// OWNER DASHBOARD
exports.dashboard = async (req, res) => {
 try {
  const ownerId = req.user.id;

  // find store of this owner
  const store = await Store.findOne({
   where: { ownerId }
  });

  if (!store) {
   return res.status(404).json({ message: "Store not found" });
  }

  // get ratings with users
  const ratings = await Rating.findAll({
   where: { StoreId: store.id },
   include: [User]
  });

  const users = ratings.map(r => ({
   name: r.User.name,
   email: r.User.email,
   rating: r.rating
  }));

  // calculate average
  const avg =
   ratings.length > 0
    ? ratings.reduce((a, b) => a + b.rating, 0) /
      ratings.length
    : 0;

  res.json({
   store: store.name,
   averageRating: avg.toFixed(1),
   totalRatings: ratings.length,
   users
  });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};