const { Rating, Store } = require("../models");

// SUBMIT OR UPDATE RATING
exports.rateStore = async (req, res) => {
 try {
  const { storeId, rating } = req.body;
  const userId = req.user.id;

  let existing = await Rating.findOne({
   where: { userId, StoreId: storeId }
  });

  if (existing) {
   existing.rating = rating;
   await existing.save();
   return res.json({ message: "Rating updated" });
  }

  await Rating.create({
   userId,
   StoreId: storeId,
   rating
  });

  res.json({ message: "Rating submitted" });

 } catch (err) {
  res.status(500).json({ error: err.message });
 }
};