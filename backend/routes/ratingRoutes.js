const express = require("express");
const router = express.Router();

const ratingController = require("../controllers/ratingController");
const auth = require("../middleware/authMiddleware");

// USER RATING
router.post("/", auth, ratingController.rateStore);

module.exports = router;