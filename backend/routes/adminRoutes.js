const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Admin only routes
router.post("/users", auth, role(["ADMIN"]), adminController.createUser);

router.post("/stores", auth, role(["ADMIN"]), adminController.createStore);

router.get("/users", auth, role(["ADMIN"]), adminController.getUsers);

router.get("/stores", auth, role(["ADMIN"]), adminController.getStores);

router.get("/dashboard", auth, role(["ADMIN"]), adminController.dashboard);

module.exports = router;