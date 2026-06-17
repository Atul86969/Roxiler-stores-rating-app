const { Store, Rating, User } = require("../models");

// GET ALL STORES + SEARCH + RATING
exports.getStores = async (req, res) => {
 try {
  const { search } = req.query;

  let where = {};

  if (search) {
   where = {
    name: search
   };
  }

  const stores = await Store.findAll({
   where,
   include: [Rating]
  });

  const result = stores.map(store => {
   const ratings = store.Ratings.map(r => r.rating);

   const avg =
    ratings.length > 0
     ? ratings.reduce((a, b) => a + b, 0) / ratings.length
     : 0;

   return {
    id: store.id,
    name: store.name,
    address: store.address,
    averageRating: avg.toFixed(1),
    totalRatings: ratings.length
   };
  });

  res.json(result);

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};