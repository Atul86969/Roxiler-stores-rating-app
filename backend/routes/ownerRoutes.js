const express = require("express");
const router = express.Router();

const ownerController = require("../controllers/ownerController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// only STORE OWNER
router.get(
 "/dashboard",
 auth,
 role(["OWNER"]),
 ownerController.dashboard
);

module.exports = router;